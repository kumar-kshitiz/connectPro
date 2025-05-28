
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import PostCard from '../components/PostCard';
import CreatePost from '../components/CreatePost';

const Feed = () => {
  const [posts] = useState([
    {
      id: 1,
      author: "Sarah Chen",
      role: "Senior Product Manager at TechCorp",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      content: "Excited to share that our team just launched a revolutionary AI-powered analytics platform! The journey from concept to deployment took 8 months of incredible collaboration. Key lessons learned: 1) User feedback is invaluable 2) Iterative development saves time 3) Cross-functional teams drive innovation. What's your experience with AI integration in product development?",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
      likes: 142,
      comments: 28,
      shares: 15,
      time: "2 hours ago"
    },
    {
      id: 2,
      author: "Marcus Johnson",
      role: "VP of Engineering at DataFlow",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      content: "Just wrapped up an amazing tech conference in Austin! Three key takeaways that every engineering leader should consider: 1) Remote-first culture isn't just about tools - it's about trust and communication 2) AI pair programming is becoming a game-changer for productivity 3) Sustainable code practices are more important than ever. Looking forward to implementing these insights with my team.",
      likes: 89,
      comments: 12,
      shares: 7,
      time: "5 hours ago"
    },
    {
      id: 3,
      author: "Emily Rodriguez",
      role: "UX Design Lead at CreativeStudio",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      content: "Design thinking isn't just about pretty interfaces - it's about solving real human problems. Today I'm sharing my framework for conducting user research that actually drives product decisions. The secret? Ask 'why' three times before you think you understand the problem. What's your go-to method for uncovering user insights?",
      image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=600",
      likes: 203,
      comments: 45,
      shares: 32,
      time: "1 day ago"
    }
  ]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="space-y-6">
          <CreatePost />
          {posts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Feed;
