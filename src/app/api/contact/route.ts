import { NextRequest, NextResponse } from "next/server";
import { MICROCOPY } from "@/data/zenerixData";

interface ContactPayload {
  fullName?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  budget?: string;
  details?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_CHAR_PATTERN = /^[+\d\s().-]+$/;

function isValidPhone(phone: string): boolean {
  if (!PHONE_CHAR_PATTERN.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim();
    const phone = (body.phone || "").trim();
    const company = (body.company || "").trim();
    const service = (body.service || "").trim();
    const budget = (body.budget || "").trim();
    const details = (body.details || "").trim();

    if (!fullName || !email || !EMAIL_PATTERN.test(email) || !details) {
      return NextResponse.json(
        { ok: false, message: MICROCOPY.formError },
        { status: 400 }
      );
    }

    if (!phone || !isValidPhone(phone)) {
      return NextResponse.json(
        { ok: false, message: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (!budget) {
      return NextResponse.json(
        { ok: false, message: "Please select an estimated budget range." },
        { status: 400 }
      );
    }

    const inquiry = {
      fullName,
      email,
      phone,
      company: company || null,
      service: service || "General Inquiry",
      budget,
      details,
      receivedAt: new Date().toISOString(),
    };

    // Structured server-side log for Vercel / Node log drains without blocking stateless execution.
    console.info("[Zenerix Inquiry]", JSON.stringify(inquiry));

    return NextResponse.json(
      { ok: true, message: MICROCOPY.formSuccess },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: MICROCOPY.formError },
      { status: 400 }
    );
  }
}
