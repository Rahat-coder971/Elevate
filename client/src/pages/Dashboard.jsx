import { useState } from 'react';
import { Users, Star, Clock, MapPin, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom'; 
export default function Dashboard() {
  const [interests, setInterests] = useState([]);
  const [showMentors, setShowMentors] = useState(false);

  const skills = [
    'React', 'Node.js', 'DSA', 'MongoDB', 'Java', 
    'System Design', 'Next.js', 'Python'
  ];

  const toggleInterest = (skill) => {
    setInterests(prev => 
      prev.includes(skill)
        ? prev.filter(s => s !== skill)
        : [...prev, skill].slice(0, 5)
    );
  };

  const saveProfile = () => {
    if (interests.length === 0) return;
    setShowMentors(true);
  };

  // PROPER Mentor Cards Data
  const mentors = [
    {
      name: 'Amit Sharma',
      title: 'React & MERN Expert',
      rating: 4.9,
      sessions: 127,
      avatarColor: 'from-pink-400 to-rose-500',
      skills: ['React', 'Node.js'],
      price: 500,
      available: true
    },
    {
      name: 'Priya Gupta', 
      title: 'DSA & Interview Prep',
      rating: 4.8,
      sessions: 89,
      avatarColor: 'from-blue-400 to-indigo-500',
      skills: ['DSA', 'System Design'],
      price: 600,
      available: true
    },
    {
      name: 'Rohan Singh',
      title: 'Full-Stack JavaScript',
      rating: 4.7,
      sessions: 65,
      avatarColor: 'from-emerald-400 to-teal-500',
      skills: ['Node.js', 'MongoDB', 'Next.js'],
      price: 450,
      available: true
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-12">
        {!showMentors ? (
          /* Profile Completion */
          <div className="max-w-2xl mx-auto text-center">
            <div className="mb-16">
              <div className="w-28 h-28 bg-white/10 backdrop-blur-xl rounded-3xl mx-auto mb-8 p-6 border border-white/20 shadow-2xl">
                <Users className="w-16 h-16 text-white mx-auto" strokeWidth={1.5} />
              </div>
              <h1 className="text-5xl font-black bg-gradient-to-r from-white to-purple-200 bg-clip-text text-transparent mb-6 leading-tight">
                Find Your Perfect Mentor
              </h1>
              <p className="text-xl text-white/80 max-w-md mx-auto leading-relaxed">
                Select your skills to get personalized recommendations.
              </p>
            </div>

            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                {skills.map((skill) => (
                  <button
                    key={skill}
                    onClick={() => toggleInterest(skill)}
                    className={`relative p-6 lg:p-8 rounded-3xl font-bold text-lg h-32 transition-all duration-500 group hover:shadow-2xl hover:-translate-y-2 ${
                      interests.includes(skill)
                        ? 'bg-gradient-to-br from-emerald-400 to-blue-500 text-white shadow-emerald-500/50 ring-4 ring-emerald-400/50 scale-105'
                        : 'bg-white/10 hover:bg-white/20 text-white/90 border-2 border-white/20 hover:border-white/40 hover:shadow-emerald-500/25'
                    }`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/5 to-transparent rounded-3xl group-hover:opacity-100 opacity-0 transition-opacity" />
                    <span className="relative z-10">{skill}</span>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between p-6 bg-white/5 backdrop-blur-sm rounded-2xl mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{interests.length}</span>
                  </div>
                  <span className="font-semibold text-white text-lg">Skills Selected</span>
                </div>
                <span className="text-white/70 font-mono text-sm bg-black/20 px-3 py-1 rounded-xl">
                  {interests.join(' ')}
                </span>
              </div>

              <button
                onClick={saveProfile}
                disabled={interests.length === 0}
                className="w-full h-16 bg-gradient-to-r from-emerald-500 via-teal-500 to-blue-500 hover:from-emerald-600 hover:via-teal-600 hover:to-blue-600 text-white rounded-3xl font-black text-2xl shadow-2xl hover:shadow-emerald-500/50 hover:scale-[1.02] transition-all duration-500 ring-4 ring-emerald-400/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-4 group"
              >
                <Users className="w-8 h-8 group-hover:scale-110 transition-transform" />
                Discover Your Mentors
              </button>
            </div>
          </div>
        ) : (
          /* Mentors Grid */
          <>
            <div className="flex items-center gap-6 mb-20">
              <div className="w-20 h-20 bg-emerald-500/20 backdrop-blur-xl rounded-3xl p-5 border-2 border-emerald-500/30 flex-shrink-0">
                <Users className="w-10 h-10 text-emerald-400" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-blue-400 bg-clip-text text-transparent mb-6 leading-tight">
                  Perfect Mentors Found
                </h1>
                <p className="text-2xl text-white/90">
                  Based on your skills: <span className="font-mono bg-white/10 px-4 py-2 rounded-2xl text-emerald-300">{interests.join(', ')}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
              {mentors.map((mentor, index) => (
                <article 
                  key={mentor.name}
                  className="group bg-white/5 backdrop-blur-xl border border-white/10 hover:border-emerald-400/50 hover:bg-white/10 rounded-4xl p-10 shadow-xl hover:shadow-2xl hover:-translate-y-4 transition-all duration-700 overflow-hidden relative"
                >
                  {/* Card Shine Effect */}
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-400 to-transparent" />
                  
                  <div className="flex items-start gap-6 mb-8">
                    <div className={`w-24 h-24 ${mentor.avatarColor} rounded-3xl flex items-center justify-center text-3xl font-black text-white shadow-2xl ring-4 ring-white/20 shrink-0`}>
                      {mentor.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h2 className="text-4xl font-black text-white mb-4 leading-tight group-hover:text-emerald-100 transition-colors">
                        {mentor.name}
                      </h2>
                      <p className="text-2xl text-white/80 mb-8 font-medium">{mentor.title}</p>
                      
                      {/* Stats */}
                      <div className="flex items-center gap-8 mb-10">
                        <div className="flex items-center gap-3 p-4 bg-white/10 backdrop-blur-sm rounded-2xl">
                          <div className="flex gap-1">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className={`w-7 h-7 ${i < Math.floor(mentor.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-white/40'}`} 
                              />
                            ))}
                          </div>
                          <span className="font-black text-2xl text-white">{mentor.rating}</span>
                        </div>
                        <div className="flex items-center gap-3 text-white/70">
                          <Users className="w-6 h-6" />
                          <span className="font-semibold">{mentor.sessions.toLocaleString()}</span>
                        </div>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-3 mb-12">
                        {mentor.skills.slice(0, 4).map(skill => (
                          <span key={skill} className="px-5 py-3 bg-white/10 backdrop-blur-sm rounded-2xl text-white font-semibold border border-white/20 hover:bg-white/20 transition-all">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Book Button */}
                  <Link 
  to="/mentors" 
  className="w-full h-20 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white rounded-4xl font-black text-2xl shadow-2xl hover:shadow-emerald-500/50 hover:scale-[1.05] transition-all duration-500 border-4 border-emerald-500/30 group-hover:ring-8 ring-emerald-500/20 flex items-center justify-center gap-4"
>
  <Clock className="w-8 h-8 group-hover:rotate-12 transition-transform" />
  <span>Book Session Now</span>
</Link>

                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
