import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../utils/api";

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    const fetchPost = async () => {
      const { data } = await api.get(`/posts/${id}`);
      setPost(data);
    };
    fetchPost();
  }, [id]);

  if (!post) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-6 p-4 border rounded">
      <h1 className="text-2xl font-bold mb-2">{post.title}</h1>
      <p className="text-gray-600 mb-4">
        By {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p>{post.content}</p>
    </div>
  );
};

export default PostDetail;
