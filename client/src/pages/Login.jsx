import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const formData = { email, password };
      const res = await axios.post('http://localhost:5000/api/auth/signup-student', formData);
      
      localStorage.setItem('token', res.data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      
      alert('✅ Signup successful! Check dashboard.');
      window.location.href = '/dashboard';
    } catch (err) {
      setError(err.response?.data?.msg || 'Signup failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/30 p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent mb-2">
            Elevate Hub
          </h1>
          <p className="text-white/80">Join as student</p>
        </div>

        {error && (
          <div className="p-4 bg-red-500/20 border border-red-500/50 text-red-200 rounded-2xl text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-white/30 rounded-2xl focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-gray-900 placeholder-gray-500 transition-all"
              placeholder="student@example.com"
              required
            />
          </div>

          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-white/50 backdrop-blur-sm border border-white/30 rounded-2xl focus:ring-2 focus:ring-white/50 focus:border-transparent outline-none text-gray-900 placeholder-gray-500 transition-all"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white py-4 px-6 rounded-2xl font-semibold text-lg transition-all duration-200 shadow-xl hover:shadow-2xl disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Join as Student'}
          </button>
        </form>

        <div className="text-center">
          <p className="text-white/60 text-sm">
            Mentor? <a href="#" className="text-white font-semibold hover:underline">Apply here</a>
          </p>
        </div>
      </div>
    </div>
  );
}
