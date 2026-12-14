import { ObjectId, type Document } from "mongodb";
import { getCmsAuthConfig, hasValidCmsSession } from "@/lib/cms-auth";
import { getMongoDatabase } from "@/lib/mongodb";
import {
  inquiryStatuses,
  type InquiryRecord,
  type InquiryStatus,
} from "@/types/inquiry";

export const runtime = "nodejs";

interface InquiryDocument extends Document {
  fullName: string;
  email: string;
  phone: string | null;
  propertyType: string;
  monthlyBill: string | null;
  source: InquiryRecord["source"];
  status: InquiryStatus;
  createdAt: Date;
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

  if (!process.env.MONGODB_URI) {
    return Response.json(
      { error: "MongoDB is not configured on this server." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    const database = await getMongoDatabase();
    const documents = await database
      .collection<InquiryDocument>("inquiries")
      .find({})
      .sort({ createdAt: -1 })
      .limit(250)
      .toArray();
    const inquiries: InquiryRecord[] = documents.map((document) => ({
      id: document._id.toString(),
      fullName: document.fullName,
      email: document.email,
      phone: document.phone,
      propertyType: document.propertyType,
      monthlyBill: document.monthlyBill,
      source: document.source,
      status: document.status,
      createdAt: document.createdAt.toISOString(),
    }));

    return Response.json(
      { inquiries },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not load CMS enquiries from MongoDB.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return Response.json(
      { error: "Enquiries could not be loaded. Check the MongoDB connection." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function PATCH(request: Request) {
  const authorizationError = authorize(request);
  if (authorizationError) return authorizationError;

  if (!process.env.MONGODB_URI) {
    return Response.json(
      { error: "MongoDB is not configured on this server." },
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
    typeof body.id !== "string" ||
    !/^[\da-f]{24}$/i.test(body.id) ||
    !isInquiryStatus(body.status)
  ) {
    return Response.json(
      { error: "Choose a valid enquiry and status." },
      { status: 400 }
    );
  }

  try {
    const database = await getMongoDatabase();
    const result = await database
      .collection<InquiryDocument>("inquiries")
      .updateOne(
        { _id: new ObjectId(body.id) },
        { $set: { status: body.status, updatedAt: new Date() } }
      );

    if (result.matchedCount === 0) {
      return Response.json({ error: "Enquiry not found." }, { status: 404 });
    }

    return Response.json(
      { id: body.id, status: body.status },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not update CMS enquiry in MongoDB.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return Response.json(
      { error: "The enquiry status could not be updated." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
