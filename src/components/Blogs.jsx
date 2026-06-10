import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import BlogDetails from "./BlogDetails";


export default function Blogs() {
  const { posts, loading } = useContext(AppContext);

  return (
    <div className="flex flex-col gap-y-10 my-4">
      {loading ? (
        <div className="py-20 text-center text-gray-400 text-sm">
          Loading
        </div>
      ) : posts.length === 0 ? (
        <div className="py-20 text-center text-gray-400 text-sm">
          No Blogs Found !
        </div>
      ) : (
        posts.map((post) => (
          <BlogDetails key={post.id} post={post} />
        ))
      )}
    </div>
  );
}
