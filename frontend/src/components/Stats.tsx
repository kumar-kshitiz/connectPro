
import React from 'react';

const Stats = () => {
  const stats = [
    { number: "2M+", label: "Active Professionals" },
    { number: "50K+", label: "Companies" },
    { number: "100K+", label: "Job Opportunities" },
    { number: "95%", label: "Success Rate" }
  ];

  return (
    <section className="py-24 bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Trusted by Professionals Worldwide
          </h2>
          <p className="text-xl text-purple-100 max-w-3xl mx-auto">
            Join millions of professionals who have transformed their careers through our platform.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-5xl md:text-6xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-lg text-purple-100">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
