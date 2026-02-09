import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, Calendar, BookOpen, Clock } from 'lucide-react';

const API_BASE = 'http://localhost:5000/api';

const MentorDashboard = () => {
  const [mentors, setMentors] = useState([]);
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [startDate, setStartDate] = useState(new Date());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchMentors();
  }, []);

  const fetchMentors = async () => {
    try {
      const res = await axios.get(`${API_BASE}/mentors`);
      setMentors(res.data);
    } catch (err) {
      alert('Failed to load mentors');
    }
  };

  const bookSlot = async () => {
    if (!selectedMentor || !startDate) return alert('Select mentor & time');
    setLoading(true);
    try {
      const endDate = new Date(startDate.getTime() + 60*60*1000);  // 1hr slot
      await axios.post(`${API_BASE}/mentors/${selectedMentor._id}/book`, {
        start: startDate.toISOString(),
        end: endDate.toISOString(),
        menteeEmail: 'student@elevate.com',  // From auth later
        notes: 'Phase 3 test'
      });
      alert('Booked!');
      fetchMentors();
    } catch (err) {
      alert('Booking failed: ' + err.response?.data?.error);
    }
    setLoading(false);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Users className="w-10 h-10 text-white" />
        <h1 className="text-4xl font-bold text-white">Find Your Mentor</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Mentors List */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
            <BookOpen className="w-6 h-6" /> Available Mentors
          </h2>
          {mentors.map(mentor => (
            <div key={mentor._id} className="mentor-card p-6 rounded-2xl bg-white/20 mb-4 hover:bg-white/30 transition-all cursor-pointer border border-white/30"
                 onClick={() => setSelectedMentor(mentor)}>
              <h3 className="text-xl font-bold text-white">{mentor.name}</h3>
              <p className="text-indigo-100 mb-2">{mentor.expertise?.join(', ')}</p>
              <p className="text-sm text-white/70">{mentor.bio}</p>
              <div className="mt-4 text-sm text-emerald-300">
                {mentor.availability?.length} slots available
              </div>
            </div>
          ))}
        </div>

        {/* Booking Form */}
        <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/20">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-2 text-white">
            <Calendar className="w-6 h-6" /> Book Session
          </h2>
          {selectedMentor ? (
            <>
              <div className="mb-6 p-4 bg-white/20 rounded-xl">
                <h3 className="text-xl font-bold text-white mb-2">{selectedMentor.name}</h3>
                <p className="text-indigo-100">{selectedMentor.expertise?.join(', ')}</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-white/80 mb-2">Session Time</label>
                  <input type="datetime-local" value={startDate.toISOString().slice(0,16)} onChange={(e) => setStartDate(new Date(e.target.value))} 
                         className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:border-emerald-400" />
                </div>
                <button onClick={bookSlot} disabled={loading} 
                        className="w-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 text-white font-bold py-4 px-8 rounded-2xl shadow-xl hover:shadow-emerald-500/50 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50">
                  <Clock className="w-5 h-5" />
                  {loading ? 'Booking...' : 'Book 1-Hour Session'}
                </button>
              </div>
            </>
          ) : (
            <p className="text-white/50 text-center py-12">Select a mentor to book.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MentorDashboard;
