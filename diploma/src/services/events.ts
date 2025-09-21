import { EVENT_BASE_URL } from './../api/events';
import type { EventItem } from '../types/events';

export async function getAllEvents(): Promise<EventItem[]> {
  const res = await fetch(EVENT_BASE_URL);
  if (!res.ok) throw new Error("Failed to fetch events");
  return res.json();
}

export async function getEventById(id: string): Promise<EventItem> {
  const res = await fetch(`${EVENT_BASE_URL}/${id}`);
  if (!res.ok) throw new Error("Failed to fetch event");
  return res.json();
}
