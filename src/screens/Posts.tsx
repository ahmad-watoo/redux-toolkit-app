import { useEffect, useState } from "react";
import { fetchPosts } from "../slices/postSlice";
import { useAppSelector, useAppDispatch } from "../hooks";
function Posts() {
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((state) => state.posts);

const [expandedPosts, setExpandedPosts] = useState<{
  [key: number]: boolean;
}>({});

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  const togglePost = (id:any) => {
    setExpandedPosts((prev:any) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };
  console.log(data);
  if (loading) {
    return (
      <div className="py-10 text-center text-lg font-medium text-slate-600">
        Loading Posts...{" "}
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-xl bg-red-100 p-4 text-center text-red-600">
        Error: {error}{" "}
      </div>
    );
  }

  return (
    <div className="w-full">
      {" "}
      <h1 className="mb-6 text-center text-2xl font-bold text-slate-800 sm:text-3xl">
        Posts{" "}
      </h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {data.map((post:any) => {
          const isExpanded = expandedPosts[post.id];
          const shouldShowButton = post.body.length > 120;

          return (
            <div
              key={post.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md transition hover:shadow-xl"
            >
              {/* Header */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600">
                  User #{post.id}
                </span>

                <span className="text-sm text-slate-500">Post #{post.id}</span>
              </div>

              {/* Title */}
              <h2 className="mb-3 text-lg font-bold capitalize text-slate-800">
                {post.title}
              </h2>

              {/* Body */}
              <p className="text-sm leading-relaxed text-slate-600">
                {isExpanded
                  ? post.body
                  : `${post.body.slice(0, 120)}${
                      post.body.length > 120 ? "..." : ""
                    }`}
              </p>

              {/* Read More Button */}
              {shouldShowButton && (
                <button
                  onClick={() => togglePost(post.id)}
                  className="font-medium text-indigo-600 hover:text-indigo-800 cursor-pointer text-sm"
                >
                  {isExpanded ? "Show Less" : "Read More"}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Posts;
