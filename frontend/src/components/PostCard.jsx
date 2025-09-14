import { Link } from "react-router-dom";

const PostCard = ({ post }) => {
  return (
    <div className="border p-4 rounded shadow mb-4 hover:shadow-md transition">
      <Link to={`/posts/${post._id}`}>
        <h2 className="font-bold text-lg">{post.title}</h2>
      </Link>
      <p className="text-gray-600 text-sm">
        By {post.author.username} on {new Date(post.createdAt).toLocaleDateString()}
      </p>
      <p className="mt-2 line-clamp-3">{post.content}</p>
    </div>
  );
};

export default PostCard;
