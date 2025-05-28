
import React, { useState } from 'react';
import { User } from 'lucide-react';

const CreatePost = () => {
  const [content, setContent] = useState('');

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
      <div className="flex items-start space-x-4">
        <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center">
          <User className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <textarea
            placeholder="Share your professional insights..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            rows={3}
          />
          <div className="flex justify-between items-center mt-4">
            <div className="flex space-x-4">
              <button className="text-gray-500 hover:text-purple-600 transition-colors">
                📷 Photo
              </button>
              <button className="text-gray-500 hover:text-purple-600 transition-colors">
                📊 Poll
              </button>
              <button className="text-gray-500 hover:text-purple-600 transition-colors">
                📝 Article
              </button>
            </div>
            <button
              disabled={!content.trim()}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
            >
              Share
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
