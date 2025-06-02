import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';
import axios from 'axios';

const Feed = () => {
  const [posts, setPosts] = useState<any[]>([]);

  const handleCreatePost = (createdPost: any) => {
    setPosts((prev) => [createdPost, ...prev]);
  };

  useEffect(() => {
    const getPosts = async() => {
      try{
        const response = await axios.get('http://localhost:3001/feed',{
          withCredentials: true,
        });
        setPosts(response.data.reverse()); 
      }catch(e){
        console.log(e);
      }
    }
    getPosts();
    
  },[]);
  
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          <CreatePost onCreatePost={handleCreatePost} />
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feed;
