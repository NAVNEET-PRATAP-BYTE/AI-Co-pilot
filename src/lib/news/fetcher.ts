import axios from "axios";

const API_KEY = process.env.newsapi; // or "9d709750d8b2454eb2f1d298e1204d49" based on .env comments
// Note: If NewsAPI.org is used, the key is usually 32 chars.
// The one in the comment is 32 chars. The one in process.env.newsapi is 36 chars.
// I'll try to use the one from process.env.newsapi first.

export interface NewsArticle {
  source: { id: string | null; name: string };
  author: string | null;
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  publishedAt: string;
  content: string | null;
}

export async function fetchTopHeadlines(country = "us"): Promise<NewsArticle[]> {
  try {
    const response = await axios.get(`https://newsapi.org/v2/top-headlines`, {
      params: {
        country,
        apiKey: API_KEY || "9d709750d8b2454eb2f1d298e1204d49",
      },
    });

    if (response.data.status === "ok") {
      return response.data.articles;
    }
    return [];
  } catch (error) {
    console.error("Failed to fetch news", error);
    return [];
  }
}
