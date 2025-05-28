
import React, { useState } from 'react';

interface Post {
  id: number;
  author: string;
  role: string;
  avatar: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  time: string;
}

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setLiked(!liked);
    setLikes(liked ? likes - 1 : likes + 1);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <img
            src={post.avatar}
            alt={post.author}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900">{post.author}</h3>
              <span className="text-gray-500">•</span>
              <span className="text-sm text-gray-500">{post.time}</span>
            </div>
            <p className="text-sm text-gray-600">{post.role}</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-gray-800 leading-relaxed">{post.content}</p>
        </div>

        {post.image && (
          <div className="mt-4 rounded-xl overflow-hidden">
            <img
              src={post.image}
              alt="Post content"
              className="w-full h-64 object-cover"
            />
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <span>{likes} likes</span>
            <div className="flex space-x-4">
              <span>{post.comments} comments</span>
              <span>{post.shares} shares</span>
            </div>
          </div>

          <div className="flex items-center space-x-1">
            <button
              onClick={handleLike}
              className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg transition-colors ${
                liked 
                  ? 'bg-purple-50 text-purple-600' 
                  : 'hover:bg-gray-50 text-gray-600'
              }`}
            >
              <span className={liked ? '❤️' : '🤍'}>
                {liked ? '❤️' : '👍'}
              </span>
              <span className="font-medium">Like</span>
            </button>

            <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
              <span>💬</span>
              <span className="font-medium">Comment</span>
            </button>

            <button className="flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-lg hover:bg-gray-50 text-gray-600 transition-colors">
              <span>🔄</span>
              <span className="font-medium">Share</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
