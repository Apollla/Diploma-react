import type { NewsItem } from "../types/news";
import { NEWS_BASE_URL } from "../api/news";

export async function getAllNews(): Promise<NewsItem[]> {
  const res = await fetch(NEWS_BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch news");
  return res.json();
}

export async function getNewsById(id: string): Promise<NewsItem> {
  const res = await fetch(`${NEWS_BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch single news");
  return res.json();
}