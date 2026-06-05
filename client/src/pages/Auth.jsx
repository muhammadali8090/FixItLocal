import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { LogIn, UserPlus, Wrench } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { DEMO_USERS } from '../config/demoUsers';

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const [tab, setTab] = useState('login');

  // Login fields
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [logining, setLogining] = useState(false);

  // Register fields
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState('homeowner');
  const [registering, setRegistering] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLogining(true);
    try {
      const res = await login(loginEmail, loginPassword);
      if (res.success) {
        toast.success('Logged in!');
        if (res.data.user.role === 'admin') {
          navigate('/admin');
        } else if (res.data.user.role === 'technician') {
          navigate('/technician-dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        toast.error(res.error || 'Login failed');
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Invalid credentials');
    } finally {
      setLogining(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setRegistering(true);
    try {
      const res = await register(regName, regEmail, regPassword, regRole);
      if (res.success) {
        toast.success('Account created!');
        if (regRole === 'technician') {
          navigate('/technician-dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        toast.error(res.error || 'Registration failed');
      }
    } catch (err) {
      toast.error(err.response?.data?.error || 'Registration failed');
    } finally {
      setRegistering(false);
    }
  };

  const demoUser = DEMO_USERS[0];
  const techDemo = DEMO_USERS[1];

  const fillDemo = () => {
    setLoginEmail(demoUser.email);
    setLoginPassword(demoUser.password);
  };

  const fillTechDemo = () => {
    setLoginEmail(techDemo.email);
    setLoginPassword(techDemo.password);
  };

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="min-h-[80vh] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Wrench className="w-12 h-12 text-blue-600 mx-auto mb-3" />
          <h1 className="text-2xl font-bold text-gray-900">Welcome to FixItLocal</h1>
          <p className="text-gray-500 mt-1">Login or create an account to continue</p>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button onClick={() => setTab('login')} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === 'login' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
            <LogIn className="w-4 h-4" />Login
          </button>
          <button onClick={() => setTab('register')} className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-colors ${tab === 'register' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
            <UserPlus className="w-4 h-4" />Register
          </button>
        </div>

        {/* Login Form */}
        {tab === 'login' && (
          <div className="bg-white rounded-2xl shadow-md p-8">
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={loginEmail} onChange={(e) => setLoginEmail(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" value={loginPassword} onChange={(e) => setLoginPassword(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <button type="submit" disabled={logining} className="w-full bg-blue-600 text-white py-2.5 rounded-xl font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50">
                {logining ? 'Logging in...' : 'Login'}
              </button>
            </form>

            {/* Demo creds */}
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-100 space-y-3">
              <div>
                <p className="text-sm font-medium text-blue-800 mb-1">Demo Admin Login:</p>
                <p className="text-sm text-blue-700">{demoUser.email} / {demoUser.password}</p>
                <button onClick={fillDemo} className="mt-1 text-sm bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
                  Fill demo credentials
                </button>
              </div>
              <div className="pt-3 border-t border-blue-200">
                <p className="text-sm font-medium text-blue-800 mb-1">Demo Technician Login:</p>
                <p className="text-sm text-blue-700">{techDemo.email} / {techDemo.password}</p>
                <button onClick={fillTechDemo} className="mt-1 text-sm bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition-colors">
                  Fill tech demo
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Register Form */}
        {tab === 'register' && (
          <div className="bg-white rounded-2xl shadow-md p-8">
            <form onSubmit={handleRegister} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input type="text" value={regName} onChange={(e) => setRegName(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                <input type="password" value={regPassword} onChange={(e) => setRegPassword(e.target.value)} required className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Register as</label>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button
                    type="button"
                    onClick={() => setRegRole('homeowner')}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                      regRole === 'homeowner' ? 'bg-white shadow text-blue-600' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Homeowner
                  </button>
                  <button
                    type="button"
                    onClick={() => setRegRole('technician')}
                    className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                      regRole === 'technician' ? 'bg-white shadow text-green-600' : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    Technician
                  </button>
                </div>
              </div>
              <button type="submit" disabled={registering} className="w-full bg-green-600 text-white py-2.5 rounded-xl font-semibold hover:bg-green-700 transition-colors disabled:opacity-50">
                {registering ? 'Creating account...' : 'Create Account'}
              </button>
            </form>
          </div>
        )}
      </div>
    </motion.div>
  );
}
