
import React from 'react';
import Navbar from '../components/Navbar';
import { Mail, User } from 'lucide-react';
// import cookies
const Profile = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="h-48 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600"></div>
          
          <div className="relative px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end sm:space-x-6 -mt-16">
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center border-4 border-white">
                  <User className="w-16 h-16 text-white" />
                </div>
              </div>
              
              <div className="mt-4 sm:mt-0 sm:mb-4 flex-1">
                <h1 className="text-3xl font-bold text-gray-900">Alex Thompson</h1>
                <p className="text-xl text-gray-600 mt-1">Senior Software Engineer at TechFlow</p>
                <p className="text-gray-500 mt-2">San Francisco, CA</p>
              </div>
              
              <div className="mt-4 sm:mt-0 sm:mb-4 flex space-x-3">
                <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-200">
                  Connect
                </button>
                <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-50 transition-colors flex items-center space-x-2">
                  <Mail className="w-4 h-4" />
                  <span>Message</span>
                </button>
              </div>
            </div>
            
            <div className="mt-8 grid md:grid-cols-3 gap-6">
              <div className="md:col-span-2 space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">About</h2>
                  <p className="text-gray-700 leading-relaxed">
                    Passionate software engineer with 8+ years of experience in full-stack development. 
                    Specialized in React, Node.js, and cloud architecture. Love building products that 
                    make a real impact on users' lives. Currently leading a team of 12 engineers at TechFlow, 
                    working on next-generation fintech solutions.
                  </p>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Experience</h2>
                  <div className="space-y-4">
                    <div className="flex space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                        <span className="text-blue-600 font-bold text-sm">TF</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Senior Software Engineer</h3>
                        <p className="text-gray-600">TechFlow • 2021 - Present</p>
                        <p className="text-gray-500 text-sm mt-1">Leading development of microservices architecture</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-4">
                      <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                        <span className="text-purple-600 font-bold text-sm">DS</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">Full Stack Developer</h3>
                        <p className="text-gray-600">DataSoft • 2019 - 2021</p>
                        <p className="text-gray-500 text-sm mt-1">Built scalable web applications for enterprise clients</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="bg-gray-50 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Skills</h2>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Docker', 'GraphQL', 'MongoDB'].map(skill => (
                      <span key={skill} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="bg-gray-50 rounded-xl p-6">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Connections</h2>
                  <p className="text-3xl font-bold text-purple-600">1,247</p>
                  <p className="text-gray-600 text-sm">Professional connections</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
