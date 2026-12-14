import type { ResultSetHeader, RowDataPacket } from "mysql2";
import { getCmsAuthConfig, hasValidCmsSession } from "@/lib/cms-auth";
import {
  getMysqlErrorCode,
  getMysqlPool,
  hasMysqlConfig,
} from "@/lib/mysql";
import {
  inquiryStatuses,
  type InquiryRecord,
  type InquiryStatus,
} from "@/types/inquiry";

export const runtime = "nodejs";

interface InquiryRow extends RowDataPacket {
  id: string;
  fullName: string;
  email: string;
  phone: string | null;
  propertyType: string;
  monthlyBill: string | null;
  source: InquiryRecord["source"];
  status: InquiryStatus;
  createdAt: Date | string;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isInquiryStatus(value: unknown): value is InquiryStatus {
  return (
    typeof value === "string" &&
    inquiryStatuses.some((status) => status === value)
  );
}

function isMysqlId(value: unknown): value is string {
  if (typeof value !== "string" || !/^[1-9]\d{0,19}$/.test(value)) {
    return false;
  }

  return (
    value.length < 20 ||
    value <= "18446744073709551615"
  );
}

function authorize(request: Request): Response | null {
  const config = getCmsAuthConfig();
  if (!config) {
    return Response.json(
      { error: "CMS sign-in is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  if (!hasValidCmsSession(request, config.sessionSecret)) {
    return Response.json(
      { error: "Sign in to access enquiries." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  return null;
}

export async function GET(request: Request) {
  const authorizationError = authorize(request);
  if (authorizationError) return authorizationError;

  if (!hasMysqlConfig()) {
    return Response.json(
      { error: "MySQL is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const [rows] = await getMysqlPool().query<InquiryRow[]>(
      `SELECT
        id,
        full_name AS fullName,
        email,
        phone,
        property_type AS propertyType,
        monthly_bill AS monthlyBill,
        source,
        status,
        created_at AS createdAt
       FROM inquiries
       ORDER BY created_at DESC, id DESC
       LIMIT 250`
    );
    const inquiries: InquiryRecord[] = rows.map((row) => ({
      id: row.id.toString(),
      fullName: row.fullName,
      email: row.email,
      phone: row.phone,
      propertyType: row.propertyType,
      monthlyBill: row.monthlyBill,
      source: row.source,
      status: row.status,
      createdAt: new Date(row.createdAt).toISOString(),
    }));

    return Response.json(
      { inquiries },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not load CMS enquiries from MySQL.",
      getMysqlErrorCode(error)
    );
    return Response.json(
      { error: "Enquiries could not be loaded. Check the MySQL connection." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function PATCH(request: Request) {
  const authorizationError = authorize(request);
  if (authorizationError) return authorizationError;

  if (!hasMysqlConfig()) {
    return Response.json(
      { error: "MySQL is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid update request." }, { status: 400 });
  }

  if (
    !isRecord(body) ||
    !isMysqlId(body.id) ||
    !isInquiryStatus(body.status)
  ) {
    return Response.json(
      { error: "Choose a valid enquiry and status." },
      { status: 400 }
    );
  }

  try {
    const pool = getMysqlPool();
    const [result] = await pool.execute<ResultSetHeader>(
      `UPDATE inquiries
       SET status = ?, updated_at = CURRENT_TIMESTAMP(3)
       WHERE id = ?`,
      [body.status, body.id]
    );

    if (result.affectedRows === 0) {
      const [rows] = await pool.execute<InquiryRow[]>(
        "SELECT id FROM inquiries WHERE id = ? LIMIT 1",
        [body.id]
      );
      if (rows.length === 0) {
        return Response.json({ error: "Enquiry not found." }, { status: 404 });
      }
    }

    return Response.json(
      { id: body.id, status: body.status },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not update CMS enquiry in MySQL.",
      getMysqlErrorCode(error)
    );
    return Response.json(
      { error: "The enquiry status could not be updated." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
