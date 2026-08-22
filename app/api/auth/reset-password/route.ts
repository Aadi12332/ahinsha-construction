import { NextResponse } from "next/server";
export async function POST(req: Request) {
  const { email, otp, password } = await req.json();
  if (email !== "adityaj698@gmail.com" || otp !== "482917") return NextResponse.json({ message: "Invalid OTP." }, { status: 400 });
  if (!password || password.length < 6) return NextResponse.json({ message: "Password must be at least 6 characters." }, { status: 400 });
  return NextResponse.json({ message: "Password reset successfully. Demo mode: connect this endpoint to your database." });
}