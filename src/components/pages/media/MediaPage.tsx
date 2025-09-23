import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllNews } from "../../../services/news";
import type { NewsItem } from "../../../types/news";
 

export const MediaPage = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllNews()
      .then((data) => {
        const sorted = [...data].sort(
          (a, b) => Number(b.id) - Number(a.id)
        );
        setNews(sorted.slice(0, 3));
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
<section className="w-full bg-[#f5fbf7] dark:bg-gray-800 max-w-[1440px]  mx-auto">
  <div className="w-full px-[6.2%] pt-[4vh] pb-[8vh]">
    <div className="flex flex-row max-[820px]:flex-col items-start gap-[4.9%]">
      <div className="flex-1 max-w-[600px] w-full">
        <div className="flex items-center">
          <span className="hidden max-[820px]:hidden inline-block w-[4.9rem] h-[2px] bg-gray-700 dark:bg-white/20 mr-3" />
          <span className="inline-block">
            <span className="uppercase text-sm font-semibold tracking-wide text-gray-700 dark:text-white">
              Top News
            </span>
            <span className="block max-[820px]:block hidden h-[2px] bg-gray-700 dark:bg-white/20 mt-2 w-full" />
          </span>
        </div>

        <div className="ml-[calc(4.9rem+0.75rem)] max-[820px]:ml-0 mt-6">
          <h2 className="text-3xl max-[820px]:text-3xl text-5xl font-bold text-gray-900 dark:text-white leading-tight mb-6">
            Our goal is to make water available for everyone
          </h2>
          <p className="text-[#1D2130] dark:text-white text-base max-[820px]:text-base text-lg mb-8 max-w-xl">
            Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet.
            Nunc ut sem vitae risus tristique posuere.
          </p>
          <button className="bg-green-500 hover:bg-green-600 dark:bg-green-700 dark:hover:bg-green-800 transition text-white px-6 py-3 rounded-md font-medium w-full max-w-[148px]">
            Donate now
          </button>
        </div>
      </div>

      <div className="flex-1 w-full mt-10 max-[820px]:mt-10">
        {loading && <p className="text-gray-500 dark:text-white">Loading...</p>}
        {!loading && (
          <div className="bg-white dark:bg-gray-700 rounded-2xl shadow-sm p-4 sm:p-6 flex flex-col gap-6">
            {news.map((item) => (
              <Link
                key={item.id}
                to={`/news/${item.id}`}
                className="group flex gap-4 hover:bg-gray-50 dark:hover:bg-gray-600 rounded-lg transition-colors"
              >
                <img
                  src={item.img}
                  alt={item.header}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover flex-shrink-0"
                />
                <div className="flex flex-col justify-center">
                  <h3 className="font-semibold text-gray-900 dark:text-white mb-1 group-hover:text-green-500">
                    {item.header}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-200 text-sm line-clamp-2">
                    {item.underHeader}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  </div>
</section>
  );
};

