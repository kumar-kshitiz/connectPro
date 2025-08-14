import React, { useState } from 'react';

const defaultAvatar = "https://t4.ftcdn.net/jpg/05/11/55/91/360_F_511559113_UTxNAE1EP40z1qZ8hIzGNrB0LwqwjruK.jpg";

export interface Post {
  avatar: string;
  // firstName:string,
  // _id:string,
  // userId: string;
  contentText: string;
  mediaUrls?: string[];
  mediaTypes: ('text' | 'media' | 'job' | 'article' | 'image' | 'video')[];
  createdAt: Date;
  comment: string;
  likes: number;
  dislikes: number;
  author?: string;
  role?: string;
  time?: string;
  comments?: number;
  shares?: number;

  userId: {
    _id: string;
    firstName: string;
    lastName?: string;
    // avatar?: string;
    // role?: string;
  };
}

interface PostCardProps {
  post: Post;
};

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
            src={post.avatar || defaultAvatar}
            alt="avatar"
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <h3 className="font-semibold text-gray-900">{post.userId.firstName || 'Unknown User'}</h3>
              <span className="text-gray-500">•</span>
              <span className="text-sm text-gray-500">{post.createdAt? new Date(post.createdAt).toLocaleString()
               :'Just now'}</span>
            </div>
            <p className="text-sm text-gray-600">{post.role || 'User'}</p>
          </div>
        </div>

        <div className="mt-4">
          <p className="text-gray-800 leading-relaxed">{post.contentText}</p>
        </div>

        {/* Display media */}
        {post.mediaUrls && post.mediaUrls.length > 0 && (
          <div className="mt-4 rounded-xl overflow-hidden space-y-4">
            {post.mediaUrls.map((url, index) => {
              const type = post.mediaTypes[index];
              if (type === 'video') {
                return (
                  <video key={index} controls className="w-full rounded-xl">
                    <source src={url} type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                );
              } else {
                return (
                  <img
                    key={index}
                    src={url}
                    alt={`media-${index}`}
                    className="w-full h-64 object-cover rounded-xl"
                  />
                );
              }
            })}
          </div>
        )}

        <div className="mt-4 pt-4 border-t border-gray-100">
          <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
            <span>{likes} likes</span>
            <div className="flex space-x-4">
              <span>{post.comments || 0} comments</span>
              <span>{post.shares || 0} shares</span>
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
              <span>{liked ? '❤️' : '👍'}</span>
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