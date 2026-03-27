import { NextResponse } from "next/server";
import { fetchTopHeadlines } from "@/lib/news/fetcher";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const country = searchParams.get("country") || "us";

  try {
    const articles = await fetchTopHeadlines(country);
    return NextResponse.json({ articles });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch news" }, { status: 500 });
  }
}
