import { NextRequest, NextResponse } from "next/server";
import { MICROCOPY } from "@/data/zenerixData";

interface ContactPayload {
  fullName?: string;
  email?: string;
  company?: string;
  service?: string;
  details?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as ContactPayload;
    const fullName = (body.fullName || "").trim();
    const email = (body.email || "").trim();
    const company = (body.company || "").trim();
    const service = (body.service || "").trim();
    const details = (body.details || "").trim();

    if (!fullName || !email || !EMAIL_PATTERN.test(email) || !details) {
      return NextResponse.json(
        { ok: false, message: MICROCOPY.formError },
        { status: 400 }
      );
    }

    const inquiry = {
      fullName,
      email,
      company: company || null,
      service: service || "General Inquiry",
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
