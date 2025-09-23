import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getEventById, getAllEvents } from "../../../services/events";
import type { EventItem } from "../../../types/events";
import { ArrowRight } from "lucide-react";
import PinIcon from "../../../assets/png/build-cities.png";
import CalendarIcon from "../../../assets/png/build-cities.png";

export const EventPage = () => {
  const { id } = useParams();
  const [event, setEvent] = useState<EventItem | null>(null);
  const [otherEvents, setOtherEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setOtherEvents([]);
    Promise.all([getEventById(id), getAllEvents()])
      .then(([one, all]) => {
        setEvent(one);
        setOtherEvents(all.filter((e) => e.id !== id).slice(0, 4));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-10">Loading…</div>;
  if (!event) return <div className="text-center py-10">Event not found</div>;

  return (
    <article className="max-w-[1440px] mx-auto">
      <section className="bg-[#e9f1ea] dark:bg-gray-700 text-black dark:text-white pt-[9vh] pb-[9vh] px-[6%]">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl font-bold mb-6">{event.header}</h1>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="flex items-center gap-2">
              <img src={PinIcon} alt="" className="w-5 h-5" />
              <p>{event.address}</p>
            </div>
            <div className="flex items-center gap-2">
              <img src={CalendarIcon} alt="" className="w-5 h-5" />
              <p>
                {event.data.month} {event.data.date}, {event.data.year}{" "}
                {event.data.time}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white dark:bg-gray-800 text-black dark:text-white py-16 px-[6%]">
        <h2 className="text-3xl md:text-4xl font-bold mb-10 text-center">About</h2>
        <div className="max-w-3xl mx-auto space-y-6 leading-relaxed">
          {Object.values(event.about || {})
            .filter((p) => p.trim() !== "")
            .map((p, i) => {
              if (i === 1 && event.img) {
                return (
                  <div key={i}>
                    <p className="mb-6">{p}</p>
                    <img
                      src={event.img}
                      alt={event.header}
                      className="w-full rounded-xl my-10 object-cover"
                    />
                  </div>
                );
              }
              return <p key={i}>{p}</p>;
            })}
        </div>

        {otherEvents.length > 0 && (
          <div className="mt-20 max-w-5xl mx-auto">
            <h3 className="text-2xl font-semibold mb-6 text-center">Other events</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {otherEvents.map((ev) => (
               <Link
               key={ev.id}
               to={`/events/${ev.id}`}
               className="group bg-green-200 dark:bg-gray-700 rounded-xl p-6 flex flex-col
                          md:flex-row md:justify-between md:items-center
                          hover:shadow-xl transition"
             >
               <div className="flex justify-between items-center md:hidden w-full">
                 <div className="text-center">
                   <p className="text-3xl font-bold">{ev.data.date}</p>
                   <p className="uppercase text-sm">{ev.data.month.slice(0, 3)}</p>
                 </div>
                 <span className="bg-white w-8 h-8 dark:text-white flex items-center justify-center rounded-full shrink-0 transform transition group-hover:translate-x-1 dark:bg-gray-800">
                   <ArrowRight className="w-5 h-5" />
                 </span>
               </div>
             
               <div className="hidden md:flex items-center gap-6">
                 <div className="text-center md:text-left">
                   <p className="text-3xl font-bold">{ev.data.date}</p>
                   <p className="uppercase text-sm">{ev.data.month.slice(0, 3)}</p>
                 </div>
                 <div>
                   <p className="uppercase text-xs tracking-wide">Next Events</p>
                   <h4 className="font-semibold text-lg">{ev.header}</h4>
                 </div>
               </div>
             
               <div className="mt-4 text-center md:hidden">
                 <p className="uppercase text-xs tracking-wide">Next Events</p>
                 <h4 className="font-semibold text-lg">{ev.header}</h4>
               </div>
             
               <span className="hidden md:flex bg-white dark:bg-gray-800 w-8 h-8 items-center justify-center rounded-full shrink-0 transform transition group-hover:translate-x-1">
                 <ArrowRight className="w-5 h-5" />
               </span>
             </Link>             
              ))}
            </div>
          </div>
        )}
      </section>
    </article>
  );
};
