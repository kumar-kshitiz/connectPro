
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import ChatList from '../components/ChatList';
import ChatWindow from '../components/ChatWindow';

const Messages = () => {
  const [selectedChat, setSelectedChat] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-[calc(100vh-200px)]">
          <div className="flex h-full">
            <ChatList selectedChat={selectedChat} onSelectChat={setSelectedChat} />
            <ChatWindow chatId={selectedChat} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Messages;
