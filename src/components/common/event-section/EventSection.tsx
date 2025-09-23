import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllEvents } from "../../../services/events";
import type { EventItem } from "../../../types/events";
import { ArrowRight } from "lucide-react";

export const EventSection = () => {
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllEvents()
      .then((data) => setEvents(data.slice(0, 2)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-10">Loading…</div>;

  return (
    <section className="max-w-[1440px] mx-auto dark:bg-gray-800 dark:text-white">
      <div className="px-[6.2%] py-[4%]">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Events</h2>

      <div className="grid gap-6 md:grid-cols-2">
        {events.map((ev) => (
          <Link
          key={ev.id}
          to={`/events/${ev.id}`}
          className="group bg-green-200 dark:bg-gray-700 rounded-xl p-6 flex flex-col md:flex-row md:justify-between md:items-center hover:shadow-xl transition"
        >
          <div className="flex justify-between items-center md:hidden w-full">
            <div className="text-center">
              <p className="text-3xl font-bold">{ev.data.date}</p>
              <p className="uppercase text-sm">{ev.data.month.slice(0, 3)}</p>
            </div>
            <span className="bg-gray-800 w-8 h-8 flex items-center justify-center rounded-full shrink-0 transform transition group-hover:translate-x-1">
              <ArrowRight className="w-5 h-5 text-white" />
            </span>
          </div>
        
          <div className="hidden md:flex items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-3xl font-bold">{ev.data.date}</p>
              <p className="uppercase text-sm">{ev.data.month.slice(0, 3)}</p>
            </div>
            <div>
              <p className="uppercase text-xs tracking-wide">Next Events</p>
              <h3 className="font-semibold text-lg">{ev.header}</h3>
            </div>
          </div>
        
          <div className="mt-4 text-center md:hidden">
            <p className="uppercase text-xs tracking-wide">Next Events</p>
            <h3 className="font-semibold text-lg">{ev.header}</h3>
          </div>
        
          <span className="hidden md:flex bg-white dark:bg-gray-800 w-8 h-8 items-center justify-center rounded-full shrink-0 transform transition group-hover:translate-x-1">
            <ArrowRight className="w-5 h-5 text-black dark:text-white" />
          </span>
        </Link>
        
        ))}
      </div>
      </div>
    </section>
  );
};
