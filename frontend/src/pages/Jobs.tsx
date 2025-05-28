
import React from 'react';
import Navbar from '../components/Navbar';
import JobCard from '../components/JobCard';

const Jobs = () => {
  const jobs = [
    {
      id: 1,
      title: "Senior Frontend Developer",
      company: "TechFlow",
      location: "San Francisco, CA",
      type: "Full-time",
      remote: true,
      salary: "$120k - $160k",
      logo: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100",
      description: "Join our dynamic team to build next-generation user interfaces...",
      skills: ["React", "TypeScript", "Tailwind CSS"],
      posted: "2 days ago"
    },
    {
      id: 2,
      title: "Product Manager",
      company: "InnovateCorp",
      location: "New York, NY",
      type: "Full-time",
      remote: false,
      salary: "$140k - $180k",
      logo: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100",
      description: "Lead product strategy and drive innovation in our fintech platform...",
      skills: ["Product Strategy", "Data Analysis", "Agile"],
      posted: "1 week ago"
    },
    {
      id: 3,
      title: "UX Designer",
      company: "CreativeStudio",
      location: "Austin, TX",
      type: "Contract",
      remote: true,
      salary: "$80k - $110k",
      logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=100",
      description: "Design intuitive and beautiful user experiences for our mobile app...",
      skills: ["Figma", "User Research", "Prototyping"],
      posted: "3 days ago"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Career Opportunities</h1>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <select className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Locations</option>
                <option>Remote</option>
                <option>San Francisco</option>
                <option>New York</option>
              </select>
              <select className="px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500">
                <option>All Types</option>
                <option>Full-time</option>
                <option>Contract</option>
                <option>Part-time</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {jobs.map(job => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Jobs;
