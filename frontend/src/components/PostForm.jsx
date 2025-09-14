import { useState, useEffect } from "react";

const PostForm = ({ onSubmit, initialData }) => {
  const [title, setTitle] = useState(initialData?.title || "");
  const [content, setContent] = useState(initialData?.content || "");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !content) return alert("Title & Content required");
    onSubmit({ title, content });
    setTitle("");
    setContent("");
  };

  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title);
      setContent(initialData.content);
    }
  }, [initialData]);

  return (
    <form onSubmit={handleSubmit} className="max-w-xl mx-auto p-4 border rounded">
      <input
        type="text"
        placeholder="Post Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded mb-2"
      />
      <textarea
        placeholder="Write your post..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
        rows={6}
        className="w-full border p-2 rounded mb-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        {initialData ? "Update Post" : "Create Post"}
      </button>
    </form>
  );
};

export default PostForm;

