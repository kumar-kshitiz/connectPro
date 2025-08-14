import React, { useState, ChangeEvent, FormEvent } from 'react';
import { User } from 'lucide-react';
import axios from 'axios';

interface CreatePostProps {
  onCreatePost: (post: {
    contentText: string;
    mediaUrls: string[];
    mediaTypes: ('image' | 'video')[];
  }) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onCreatePost }) => {
  const [content, setContent] = useState('');
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [mediaTypes, setMediaTypes] = useState<('image' | 'video')[]>([]);

  // Handle file upload (images/videos)
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const filesArray = Array.from(e.target.files);

    const newUrls = filesArray.map((file) => URL.createObjectURL(file));
    const newTypes = filesArray.map((file) =>
      file.type.startsWith('video') ? 'video' : 'image'
    );

    setMediaUrls((prev) => [...prev, ...newUrls]);
    setMediaTypes((prev) => [...prev, ...newTypes]);
  };

  // Remove single media item
  const removeMediaAtIndex = (index: number) => {
    setMediaUrls((prev) => prev.filter((_, i) => i !== index));
    setMediaTypes((prev) => prev.filter((_, i) => i !== index));
  };

  // Clear all media and revoke URLs
  const clearMedia = () => {
    mediaUrls.forEach((url) => URL.revokeObjectURL(url));
    setMediaUrls([]);
    setMediaTypes([]);
  };

  // Submit post
  const handleSubmit = async(e: FormEvent) => {
    e.preventDefault();
    if (!content.trim() && mediaUrls.length === 0) return;
    try{
      const post = await axios.post("http://localhost:3001/feed",{
        contentText: content.trim(),
        mediaUrls,
        mediaTypes,
      },{
        withCredentials: true
      });
      // console.log(post.data);
      onCreatePost({
        contentText: content.trim(),
        mediaUrls,
        mediaTypes,
      });
  
      setContent('');
      clearMedia();
      
    }catch(e){
      console.error("Error: ", e);
    }
    
  };

  const canShare = content.trim() !== '' || mediaUrls.length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6"
    >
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

          {mediaUrls.length > 0 && (
            <div className="mt-4 flex space-x-4 overflow-x-auto">
              {mediaUrls.map((url, i) => (
                <div
                  key={i}
                  className="relative w-28 h-28 rounded-lg overflow-hidden border border-gray-300 flex items-center justify-center bg-black"
                >
                  {mediaTypes[i] === 'video' ? (
                    <video src={url} className="object-cover w-full h-full" controls />
                  ) : (
                    <img src={url} alt={`preview-${i}`} className="object-cover w-full h-full" />
                  )}
                  <button
                    type="button"
                    onClick={() => removeMediaAtIndex(i)}
                    className="absolute top-1 right-1 bg-black bg-opacity-50 rounded-full text-white w-6 h-6 flex items-center justify-center cursor-pointer"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-between items-center mt-4">
            <label
              htmlFor="file-upload"
              className="text-gray-500 hover:text-purple-600 transition-colors cursor-pointer"
              title="Upload images or videos"
            >
              📷 Upload Image/Video
            </label>
            <input
              id="file-upload"
              type="file"
              accept="image/*,video/*"
              multiple
              onChange={handleFileChange}
              className="hidden"
            />

            <button
              type="submit"
              disabled={!canShare}
              className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg transition-all duration-200"
            >
              Share
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default CreatePost;