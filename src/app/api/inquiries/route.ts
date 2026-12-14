import type { Collection, Document } from "mongodb";
import { getMongoDatabase } from "@/lib/mongodb";
import {
  inquirySources,
  type InquirySource,
  type InquiryStatus,
} from "@/types/inquiry";

export const runtime = "nodejs";

const SOLAR_SOLUTIONS = [
  "Residential Solar Installation",
  "Commercial Solar Solutions",
  "Industrial Solar Systems",
  "Solar Maintenance and Support",
] as const;

const MONTHLY_BILL_RANGES = [
  "Under ₹5,000 / month",
  "₹5,000 – ₹10,000 / month",
  "₹10,000 – ₹25,000 / month",
  "₹25,000 – ₹1,00,000 / month",
  "Over ₹1,00,000 / month",
] as const;

type SolarSolution = (typeof SOLAR_SOLUTIONS)[number];
type MonthlyBillRange = (typeof MONTHLY_BILL_RANGES)[number];

interface InquiryDocument extends Document {
  fullName: string;
  email: string;
  phone: string | null;
  propertyType: SolarSolution;
  monthlyBill: MonthlyBillRange | null;
  source: InquirySource;
  status: InquiryStatus;
  createdAt: Date;
  updatedAt?: Date;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isSolarSolution(value: string): value is SolarSolution {
  return SOLAR_SOLUTIONS.some((solution) => solution === value);
}

function isMonthlyBillRange(value: string): value is MonthlyBillRange {
  return MONTHLY_BILL_RANGES.some((range) => range === value);
}

function isInquirySource(value: unknown): value is InquirySource {
  return (
    typeof value === "string" &&
    inquirySources.some((source) => source === value)
  );
}

async function getInquiryCollection(): Promise<Collection<InquiryDocument>> {
  const database = await getMongoDatabase();
  return database.collection<InquiryDocument>("inquiries");
}

export async function POST(request: Request) {
  if (!process.env.MONGODB_URI) {
    return Response.json(
      { error: "Enquiry storage is not configured. Please contact us by email." },
      { status: 503 }
    );
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 12_000) {
    return Response.json({ error: "The enquiry is too large." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid enquiry data." }, { status: 400 });
  }

  if (!isRecord(body)) {
    return Response.json({ error: "Invalid enquiry data." }, { status: 400 });
  }

  const fullName = typeof body.fullName === "string" ? body.fullName.trim() : "";
  const email =
    typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const propertyType =
    typeof body.propertyType === "string" ? body.propertyType : "";
  const monthlyBill =
    typeof body.monthlyBill === "string" ? body.monthlyBill : "";
  const source = body.source;
  let selectedMonthlyBill: MonthlyBillRange | null = null;

  if (fullName.length < 2 || fullName.length > 120) {
    return Response.json(
      { error: "Enter a name between 2 and 120 characters." },
      { status: 400 }
    );
  }

  if (
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  ) {
    return Response.json({ error: "Enter a valid email address." }, { status: 400 });
  }

  if (
    phone.length > 40 ||
    (phone.length > 0 && phone.replace(/\D/g, "").length < 7)
  ) {
    return Response.json(
      { error: "Enter a valid phone number or leave it blank." },
      { status: 400 }
    );
  }

  if (!isSolarSolution(propertyType)) {
    return Response.json(
      { error: "Choose one of the listed solar solutions." },
      { status: 400 }
    );
  }

  if (monthlyBill) {
    if (!isMonthlyBillRange(monthlyBill)) {
      return Response.json(
        { error: "Choose one of the listed monthly bill ranges." },
        { status: 400 }
      );
    }
    selectedMonthlyBill = monthlyBill;
  }

  if (
    !isInquirySource(source)
  ) {
    return Response.json(
      { error: "The enquiry source is invalid." },
      { status: 400 }
    );
  }

  try {
    const collection = await getInquiryCollection();
    const result = await collection.insertOne({
      fullName,
      email,
      phone: phone || null,
      propertyType,
      monthlyBill: selectedMonthlyBill,
      source,
      status: "new",
      createdAt: new Date(),
    });

    return Response.json(
      { id: result.insertedId.toString() },
      { status: 201, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error(
      "Could not save solar enquiry to MongoDB.",
      error instanceof Error ? error.name : "Unknown error"
    );
    return Response.json(
      { error: "We couldn't save your enquiry. Please try again or email us." },
      { status: 503 }
    );
  }
}
