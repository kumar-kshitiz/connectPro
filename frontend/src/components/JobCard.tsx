
import React from 'react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  remote: boolean;
  salary: string;
  logo: string;
  description: string;
  skills: string[];
  posted: string;
}

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-4">
        <img
          src={job.logo}
          alt={job.company}
          className="w-16 h-16 rounded-xl object-cover"
        />
        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
              <p className="text-lg text-gray-600">{job.company}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-gray-500">{job.location}</span>
                {job.remote && (
                  <>
                    <span className="text-gray-400">•</span>
                    <span className="text-green-600 text-sm font-medium">Remote</span>
                  </>
                )}
              </div>
            </div>
            <span className="text-sm text-gray-500">{job.posted}</span>
          </div>

          <div className="mt-4">
            <div className="flex items-center space-x-4 mb-3">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                {job.type}
              </span>
              <span className="font-semibold text-purple-600">{job.salary}</span>
            </div>

            <p className="text-gray-700 mb-4">{job.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {job.skills.map(skill => (
                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                  {skill}
                </span>
              ))}
            </div>

            <div className="flex space-x-3">
              <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full font-medium hover:shadow-lg transition-all duration-200">
                Apply Now
              </button>
              <button className="border border-gray-300 text-gray-700 px-6 py-2 rounded-full font-medium hover:bg-gray-50 transition-colors">
                Save Job
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;
