import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllNews } from "../../../services/news";
import type { NewsItem } from "../../../types/news";

export const NewsSection = () => {
  const [posts, setPosts] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllNews()
      .then((data) => setPosts(data.slice(0, 4)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="text-center py-10">Loading...</div>;

  return (
    <section className="max-w-[1440px] mx-auto dark:bg-gray-800 text-white">
      <div className="mx-auto px-[6.2%] py-[4vh]">
        <h2 className="text-3xl text-black dark:text-white font-bold mb-8 text-left">
          Read Our News
        </h2>
        <div
          className="grid gap-8"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}
        >
          {posts.map((post) => (
            <Link
              to={`/news/${post.id}`}
              key={post.id}
              className="group block rounded-xl overflow-hidden bg-white dark:bg-gray-700 hover:shadow-lg transition p-6 border border-gray-200 dark:border-gray-600"
            >
              <div className="w-full h-[220px] overflow-hidden rounded-lg">
                <img
                  src={post.img}
                  alt={post.header}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-black dark:text-white group-hover:text-green-600 dark:group-hover:text-green-400">
                {post.header.trim()}
              </h3>
              <p className="text-gray-500 dark:text-gray-300 text-sm mt-2">{post.underHeader}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
