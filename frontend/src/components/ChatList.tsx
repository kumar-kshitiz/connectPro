
import React from 'react';
import { Search } from 'lucide-react';

interface ChatListProps {
  selectedChat: number;
  onSelectChat: (chatId: number) => void;
}

const ChatList: React.FC<ChatListProps> = ({ selectedChat, onSelectChat }) => {
  const chats = [
    {
      id: 1,
      name: "Sarah Chen",
      role: "Product Manager",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      lastMessage: "Thanks for the insights on the new feature!",
      time: "2m ago",
      unread: 2,
      online: true
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "VP Engineering",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      lastMessage: "Let's schedule a meeting to discuss the architecture",
      time: "1h ago",
      unread: 0,
      online: false
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UX Design Lead",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      lastMessage: "I've updated the design mockups",
      time: "3h ago",
      unread: 1,
      online: true
    }
  ];

  return (
    <div className="w-1/3 border-r border-gray-200 flex flex-col">
      <div className="p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Messages</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chats.map(chat => (
          <div
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
              selectedChat === chat.id ? 'bg-purple-50 border-r-2 border-purple-600' : ''
            }`}
          >
            <div className="flex items-start space-x-3">
              <div className="relative">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {chat.online && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-gray-900 truncate">{chat.name}</h3>
                  <span className="text-xs text-gray-500">{chat.time}</span>
                </div>
                <p className="text-sm text-gray-600 mb-1">{chat.role}</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500 truncate">{chat.lastMessage}</p>
                  {chat.unread > 0 && (
                    <span className="bg-purple-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                      {chat.unread}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ChatList;
