import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router';
import { Eye, EyeOff, Zap, Mail, Lock, User, ArrowRight, AlertCircle, Github, Chrome } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function LoginPage() {
  const { login, register, isAuthenticated, loading, error, clearError } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [registerForm, setRegisterForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [localError, setLocalError] = useState('');

  useEffect(() => {
    if (isAuthenticated) navigate('/');
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    clearError();
    setLocalError('');
  }, [tab]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (!loginForm.email || !loginForm.password) {
      setLocalError('Please fill in all fields');
      return;
    }
    const result = await login(loginForm.email, loginForm.password);
    if (result.success) {
      navigate('/');
    } else {
      setLocalError(result.error || 'Login failed');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLocalError('');
    if (!registerForm.name || !registerForm.email || !registerForm.password) {
      setLocalError('Please fill in all fields');
      return;
    }
    if (registerForm.password !== registerForm.confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }
    if (registerForm.password.length < 6) {
      setLocalError('Password must be at least 6 characters');
      return;
    }
    const result = await register(registerForm.name, registerForm.email, registerForm.password);
    if (result.success) {
      navigate('/');
    } else {
      setLocalError(result.error || 'Registration failed');
    }
  };

  const displayError = localError || error;

  const handleSocialLogin = (provider) => {
    // Demo social login - show message and create a demo account
    const demoUser = {
      id: Math.random().toString(36).substr(2, 9),
      name: `${provider} User`,
      email: `${provider.toLowerCase()}@demo.store.com`,
      avatar: provider[0].toUpperCase(),
    };
    
    // Show feedback
    alert(`Demo Mode: ${provider} login demo.\n\nIn production, this would redirect to ${provider}'s OAuth provider.\n\nFor now, you can use the demo credentials.\n\nEmail: demo@store.com\nPassword: demo123`);
  };

  const inputClass =
    'w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-800 outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 transition-all placeholder-gray-400';

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Zap size={20} className="text-white" />
            </div>
            <span className="text-indigo-600" style={{ fontWeight: 800, fontSize: '1.5rem' }}>ShopZone</span>
          </Link>
          <p className="text-gray-500 text-sm mt-2">
            {tab === 'login' ? 'Welcome back! Sign in to continue.' : 'Create your account to get started.'}
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-gray-100">
            {['login', 'register'].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`flex-1 py-4 text-sm capitalize transition-colors ${
                  tab === t
                    ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/50'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
                style={{ fontWeight: tab === t ? 700 : 400 }}
              >
                {t === 'login' ? 'Sign In' : 'Create Account'}
              </button>
            ))}
          </div>

          <div className="p-7">
            {/* Demo credentials hint */}
            {tab === 'login' && (
              <div className="mb-5 p-3 bg-indigo-50 rounded-xl border border-indigo-100">
                <p className="text-indigo-700 text-xs" style={{ fontWeight: 600 }}>Demo Credentials:</p>
                <p className="text-indigo-600 text-xs mt-0.5">Email: <strong>demo@store.com</strong></p>
                <p className="text-indigo-600 text-xs">Password: <strong>demo123</strong></p>
              </div>
            )}

            {/* Error */}
            {displayError && (
              <div className="mb-4 flex items-center gap-2 p-3 bg-red-50 border border-red-100 rounded-xl">
                <AlertCircle size={14} className="text-red-500 shrink-0" />
                <p className="text-red-600 text-xs">{displayError}</p>
              </div>
            )}

            {tab === 'login' ? (
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className={inputClass}
                    placeholder="Email address"
                    required
                  />
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className={`${inputClass} pr-10`}
                    placeholder="Password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>

                <div className="flex justify-end">
                  <button type="button" className="text-xs text-indigo-600 hover:text-indigo-700">
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60"
                  style={{ fontWeight: 700 }}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Sign In <ArrowRight size={16} />
                    </>
                  )}
                </button>

                {/* Social Login Divider */}
                <div className="flex items-center gap-3 my-4">
                  <div className="flex-1 h-px bg-gray-200" />
                  <span className="text-xs text-gray-500 font-medium">Or continue with</span>
                  <div className="flex-1 h-px bg-gray-200" />
                </div>

                {/* Social Login Buttons */}
                <div className="grid grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('Google')}
                    className="py-3 bg-gradient-to-b from-white to-gray-50 hover:to-gray-100 border border-gray-200 rounded-xl transition-all hover:shadow-md flex items-center justify-center gap-2 group"
                    title="Google Login (Demo)"
                  >
                    <Chrome size={18} className="text-red-500 group-hover:scale-110 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('GitHub')}
                    className="py-3 bg-gradient-to-b from-white to-gray-50 hover:to-gray-100 border border-gray-200 rounded-xl transition-all hover:shadow-md flex items-center justify-center gap-2 group"
                    title="GitHub Login (Demo)"
                  >
                    <Github size={18} className="text-gray-800 group-hover:scale-110 transition-transform" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSocialLogin('Apple')}
                    className="py-3 bg-gradient-to-b from-white to-gray-50 hover:to-gray-100 border border-gray-200 rounded-xl transition-all hover:shadow-md flex items-center justify-center gap-2 group"
                    title="Apple Login (Demo)"
                  >
                    <span className="text-xl group-hover:scale-110 transition-transform">🍎</span>
                  </button>
                </div>

                <p className="text-xs text-gray-500 text-center mt-3">
                  Don't have an account? <button type="button" onClick={() => setTab('register')} className="text-indigo-600 hover:text-indigo-700 font-semibold">Sign up</button>
                </p>
              </form>
            ) : (
              <form onSubmit={handleRegister} className="space-y-4">
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    value={registerForm.name}
                    onChange={(e) => setRegisterForm({ ...registerForm, name: e.target.value })}
                    className={inputClass}
                    placeholder="Full name"
                    required
                  />
                </div>
                <div className="relative">
                  <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    value={registerForm.email}
                    onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                    className={inputClass}
                    placeholder="Email address"
                    required
                  />
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={registerForm.password}
                    onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                    className={`${inputClass} pr-10`}
                    placeholder="Password (min. 6 characters)"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    type="password"
                    value={registerForm.confirmPassword}
                    onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                    className={inputClass}
                    placeholder="Confirm password"
                    required
                  />
                </div>

                <p className="text-xs text-gray-400">
                  By creating an account you agree to our{' '}
                  <a href="#" className="text-indigo-600 hover:underline">Terms of Service</a>{' '}
                  and{' '}
                  <a href="#" className="text-indigo-600 hover:underline">Privacy Policy</a>.
                </p>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-60"
                  style={{ fontWeight: 700 }}
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      Create Account <ArrowRight size={16} />
                    </>
                  )}
                </button>
              </form>
            )}

            {/* Social divider */}
            <div className="flex items-center gap-3 my-6 pt-2">
              <div className="flex-1 h-px bg-gray-200" />
              <span className="text-gray-500 text-xs font-medium">Or continue with</span>
              <div className="flex-1 h-px bg-gray-200" />
            </div>

            {/* Social buttons */}
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                className="py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors flex items-center justify-center"
                title="Google Login (Demo)"
                onClick={() => handleSocialLogin('Google')}
              >
                <span className="text-lg">🔍</span>
              </button>
              <button
                type="button"
                className="py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors flex items-center justify-center"
                title="GitHub Login (Demo)"
                onClick={() => handleSocialLogin('GitHub')}
              >
                <Github size={18} className="text-gray-700" />
              </button>
              <button
                type="button"
                className="py-2.5 bg-gray-50 hover:bg-gray-100 border border-gray-200 rounded-lg transition-colors flex items-center justify-center"
                title="Apple Login (Demo)"
                onClick={() => handleSocialLogin('Apple')}
              >
                <span className="text-lg">🍎</span>
              </button>
            </div>

            <p className="text-xs text-gray-500 text-center mt-4">
              Already have an account? <button type="button" onClick={() => setTab('login')} className="text-indigo-600 hover:text-indigo-700 font-semibold">Sign in</button>
            </p>
          </div>
        </div>

        <p className="text-center text-gray-400 text-xs mt-6">
          <Link to="/" className="text-indigo-600 hover:text-indigo-700">← Back to Home</Link>
        </p>
      </div>
    </div>
  );
}
