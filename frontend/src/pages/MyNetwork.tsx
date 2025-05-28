
import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import { Users, UserPlus, MessageCircle, Building, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MyNetwork = () => {
  const [connections] = useState([
    {
      id: 1,
      name: "Sarah Chen",
      role: "Senior Product Manager",
      company: "TechCorp",
      location: "San Francisco, CA",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150",
      mutualConnections: 12,
      connected: true
    },
    {
      id: 2,
      name: "Marcus Johnson",
      role: "VP of Engineering",
      company: "DataFlow",
      location: "New York, NY",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150",
      mutualConnections: 8,
      connected: true
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "UX Design Lead",
      company: "CreativeStudio",
      location: "Austin, TX",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
      mutualConnections: 15,
      connected: true
    }
  ]);

  const [suggestions] = useState([
    {
      id: 4,
      name: "David Kim",
      role: "Software Engineer",
      company: "InnovateX",
      location: "Seattle, WA",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
      mutualConnections: 5,
      connected: false,
      reason: "Works at InnovateX"
    },
    {
      id: 5,
      name: "Lisa Wang",
      role: "Product Designer",
      company: "DesignFlow",
      location: "Los Angeles, CA",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150",
      mutualConnections: 3,
      connected: false,
      reason: "Studied at Stanford University"
    },
    {
      id: 6,
      name: "Michael Brown",
      role: "Marketing Director",
      company: "GrowthLab",
      location: "Chicago, IL",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150",
      mutualConnections: 7,
      connected: false,
      reason: "Lives in Chicago"
    }
  ]);

  const [activeTab, setActiveTab] = useState('connections');

  const handleConnect = (id: number) => {
    console.log('Connecting to user:', id);
  };

  const handleMessage = (id: number) => {
    console.log('Messaging user:', id);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Network</h1>
          <p className="text-gray-600">Manage your professional connections and discover new opportunities</p>
        </div>

        {/* Network Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">1,247</h3>
                <p className="text-gray-600">Connections</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">23</h3>
                <p className="text-gray-600">Pending Invitations</p>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                <Building className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">47</h3>
                <p className="text-gray-600">Companies</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="border-b border-gray-200">
            <nav className="flex">
              <button
                onClick={() => setActiveTab('connections')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'connections'
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                My Connections ({connections.length})
              </button>
              <button
                onClick={() => setActiveTab('suggestions')}
                className={`px-6 py-4 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === 'suggestions'
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                People You May Know ({suggestions.length})
              </button>
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'connections' && (
              <div className="space-y-4">
                {connections.map(person => (
                  <div key={person.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <img
                        src={person.avatar}
                        alt={person.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{person.name}</h3>
                        <p className="text-gray-600">{person.role}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                          <Building className="w-4 h-4" />
                          <span>{person.company}</span>
                          <span>•</span>
                          <MapPin className="w-4 h-4" />
                          <span>{person.location}</span>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">{person.mutualConnections} mutual connections</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleMessage(person.id)}
                        className="flex items-center space-x-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>Message</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'suggestions' && (
              <div className="space-y-4">
                {suggestions.map(person => (
                  <div key={person.id} className="flex items-center justify-between p-4 border border-gray-100 rounded-xl hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <img
                        src={person.avatar}
                        alt={person.name}
                        className="w-16 h-16 rounded-full object-cover"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">{person.name}</h3>
                        <p className="text-gray-600">{person.role}</p>
                        <div className="flex items-center space-x-2 text-sm text-gray-500 mt-1">
                          <Building className="w-4 h-4" />
                          <span>{person.company}</span>
                          <span>•</span>
                          <MapPin className="w-4 h-4" />
                          <span>{person.location}</span>
                        </div>
                        <p className="text-sm text-purple-600 mt-1">{person.reason}</p>
                        <p className="text-sm text-gray-500">{person.mutualConnections} mutual connections</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleConnect(person.id)}
                        className="flex items-center space-x-2"
                      >
                        <UserPlus className="w-4 h-4" />
                        <span>Connect</span>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyNetwork;