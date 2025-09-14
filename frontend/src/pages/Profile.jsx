import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import PostCard from "../components/PostCard";

const Profile = () => {
  const { id } = useParams();
  const { fetchProfile, fetchUserPosts } = useContext(UserContext);
  const [profile, setProfile] = useState(null);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      const userData = await fetchProfile(id);
      setProfile(userData);
      const userPosts = await fetchUserPosts(id);
      setPosts(userPosts);
    };
    loadData();
  }, [id]);

  if (!profile) return <p>Loading profile...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-6">
      <h1 className="text-2xl font-bold mb-2">{profile.username}</h1>
      <p className="text-gray-600 mb-4">{profile.email}</p>
      <h2 className="text-xl font-semibold mb-2">Posts by {profile.username}</h2>
      {posts.length === 0 ? <p>No posts yet.</p> : posts.map((post) => <PostCard key={post._id} post={post} />)}
    </div>
  );
};

export default Profile;
