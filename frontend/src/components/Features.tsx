
import React from 'react';
import { Users, Search, Mail, User } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Users,
      title: "Smart Networking",
      description: "Connect with professionals who share your interests and career goals through our intelligent matching system."
    },
    {
      icon: Search,
      title: "Opportunity Discovery",
      description: "Find your next career move with personalized job recommendations and exclusive opportunities."
    },
    {
      icon: Mail,
      title: "Seamless Communication",
      description: "Engage with your network through integrated messaging and collaboration tools."
    },
    {
      icon: User,
      title: "Professional Branding",
      description: "Showcase your expertise and build your personal brand with dynamic profile features."
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Everything You Need to
            <span className="block bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Advance Your Career
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our platform provides comprehensive tools to help you build meaningful professional relationships and accelerate your career growth.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-gradient-to-br from-gray-50 to-gray-100 hover:from-purple-50 hover:to-blue-50 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
