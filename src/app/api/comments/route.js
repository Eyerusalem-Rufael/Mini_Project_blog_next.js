import { NextResponse } from "next/server";

let comments = [];

export async function GET() {
  return NextResponse.json(comments);
}

export async function POST(req) {
  const data = await req.json();
  comments.push(data);
  return NextResponse.json({ success: true, comments });
}
