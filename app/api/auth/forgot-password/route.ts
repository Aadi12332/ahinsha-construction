import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { email } = await req.json();
  if (email !== "adityaj698@gmail.com") return NextResponse.json({ message: "No admin account found for this email." }, { status: 404 });
  const otp = "482917"; // Demo-only OTP. Replace with email/SMS provider in production.
  return NextResponse.json({ message: "OTP generated successfully.", otp, expiresIn: 600 });
}