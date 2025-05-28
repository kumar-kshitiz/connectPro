import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  User,
  Users,
  Menu,
  Home,
  X,
  Briefcase,
  MessageCircle
} from 'lucide-react';

// Reusable NavLink with icon
interface NavLinkProps {
  to: string;
  icon: React.ReactNode;
  label: string;
}
const NavLink: React.FC<NavLinkProps> = ({ to, icon, label }) => {
  return (
    <Link
      to={to}
      className="flex items-center gap-2 text-gray-700 hover:text-purple-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
    >
      {icon}
      <span>{label}</span>
    </Link>
  );
};

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">CP</span>
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ConnectPro
              </span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex ml-10 space-x-4 items-center">
            
            <NavLink to="/feed" icon={<Home size={18} />} label="Home" />
            <NavLink to="/network" icon={<Users size={18} />} label="My Network" />
            <NavLink to="/jobs" icon={<Briefcase size={18} />} label="Opportunities" />
            <NavLink to="/messages" icon={<MessageCircle size={18} />} label="Messages" />
            <NavLink to="/profile" icon={<User size={18} />} label="Profile" />
          </div>

          {/* Desktop Buttons */}
          <div className="hidden md:flex items-center space-x-4">
          <Link to="/auth/signin" className="text-purple-600 hover:text-purple-800 px-4 py-2 rounded-md text-sm font-medium transition-colors">
              Sign In
            </Link>
            <Link to="/auth/signup" className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full text-sm font-medium hover:shadow-lg transition-all duration-200 transform hover:scale-105">
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-500 hover:text-gray-600"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white rounded-lg mt-2 shadow-lg">
              <NavLink to="/feed" icon={<Home size={18} />} label="Home" />
              <NavLink to="/network" icon={<Users size={18} />} label="My Network" />
              <NavLink to="/jobs" icon={<Briefcase size={18} />} label="Opportunities" />
              <NavLink to="/messages" icon={<MessageCircle size={18} />} label="Messages" />
              <NavLink to="/profile" icon={<User size={18} />} label="Profile" />

              <div className="pt-2 border-t border-gray-200">
              <Link to="/auth" className="block w-full text-left text-purple-600 hover:text-purple-800 px-3 py-2 rounded-md text-base font-medium">
                  Sign In
                </Link>
                <Link to="/auth" className="block w-full text-left bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-2 rounded-md text-base font-medium mt-1">
                  Join Now
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
