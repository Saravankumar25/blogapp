import { useEffect, useContext } from "react";
import { PostContext } from "../context/PostContext";
import PostCard from "../components/PostCard";

const Home = () => {
  const { posts, fetchPosts } = useContext(PostContext);

  useEffect(() => {
    fetchPosts().catch(err => {
      console.error('Failed to fetch posts:', err);
    });
  }, []);

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-4">Latest Posts</h1>
      {!posts || posts.length === 0 ? (
        <p>No posts available.</p>
      ) : (
        Array.isArray(posts) && posts.map((post) => <PostCard key={post._id} post={post} />)
      )}
    </div>
  );
};

export default Home;
