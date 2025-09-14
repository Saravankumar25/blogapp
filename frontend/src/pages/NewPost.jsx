import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PostContext } from "../context/PostContext";
import PostForm from "../components/PostForm";

const NewPost = () => {
  const { createPost } = useContext(PostContext);
  const navigate = useNavigate();

  const handleSubmit = async (data) => {
    try {
      const newPost = await createPost(data.title, data.content);
      navigate(`/posts/${newPost._id}`);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-4">Create New Post</h1>
      <PostForm onSubmit={handleSubmit} />
    </div>
  );
};

export default NewPost;
