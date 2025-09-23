import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getNewsById } from "../../../services/news";
import type { NewsItem } from "../../../types/news";

export const NewsPage = () => {
  const { id } = useParams();
  const [post, setPost] = useState<NewsItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    getNewsById(id)
      .then(setPost)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="text-center py-10">Loading...</div>;
  if (!post) return <div className="text-center py-10">Post not found</div>;

  return (
    <article className="dark:text-white dark:bg-gray-800 max-w-[1440px] mx-auto px-[6.2%] py-[4%]">
      <p className="text-gray-500 text-center mb-4 dark:text-white">{post.data}</p>
      <h1 className="text-4xl font-bold text-center mb-3">{post.header.trim()}</h1>
      <p className="text-gray-600 text-center mb-6 dark:text-white">{post.underHeader}</p>

      <img
        src={post.img}
        alt={post.header}
        className="w-full h-auto rounded-xl mb-10 object-cover object-center"
      />

      {post.secondHeader && (
        <h2 className="text-2xl font-semibold mb-4">{post.secondHeader}</h2>
      )}

      {post.content?.map((block, i) => (
        <div key={i} className="mb-6 space-y-4">
          {block.par1 && <p>{block.par1}</p>}
          {block.par2 && <p>{block.par2}</p>}
        </div>
      ))}

      {post.header2 && (
        <h3 className="text-xl font-semibold mt-8 mb-4">{post.header2}</h3>
      )}

      {post.list?.map((lst, i) => (
        <ul key={i} className="list-disc list-inside space-y-2 mb-6">
          {Object.values(lst)
            .filter(Boolean)
            .map((li, j) => (
              <li key={j}>{li}</li>
            ))}
        </ul>
      ))}

      {post.header3 && (
        <h3 className="text-xl font-semibold mt-8 mb-4">{post.header3}</h3>
      )}

      {post.content2?.map((block, i) => (
        <div key={i} className="mb-6 space-y-4">
          {block.par21 && <p>{block.par21}</p>}
          {block.par22 && <p>{block.par22}</p>}
        </div>
      ))}
    </article>
  );
};
