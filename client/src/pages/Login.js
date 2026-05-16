import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  useEffect(() => {
    // Check if token is present in URL (from Azure redirect)
    const tokenFromUrl = searchParams.get('token');
    if (tokenFromUrl) {
      // Store token in localStorage
      localStorage.setItem('token', tokenFromUrl);
      
      // Fetch user data and redirect
      fetchUserAndRedirect(tokenFromUrl);
      return;
    }

    // Check for error messages from redirect
    const errorParam = searchParams.get('error');
    const messageParam = searchParams.get('message');
    
    if (errorParam === 'unauthorized') {
      setError(messageParam || 'You are not authorized. Please contact administrator.');
      // Clear any existing tokens
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    } else if (errorParam === 'auth_failed') {
      setError(messageParam || 'Authentication failed. Please try again.');
      // Clear any existing tokens
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }

    // NOTE: Removed auto-redirect if token exists in localStorage
    // Users must explicitly click "Sign in with Microsoft" to login
  }, [searchParams]);

  const fetchUserAndRedirect = async (token) => {
    try {
      const response = await axios.get('/api/auth/check', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data.authenticated) {
        const role = response.data.user.role;
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Redirect based on role
        if (role === 'admin') {
          navigate('/admin', { replace: true });
        } else if (role === 'acad_rep') {
          navigate('/acad_rep', { replace: true });
        } else {
          navigate('/dashboard', { replace: true });
        }
      }
    } catch (err) {
      console.error('Auth check error:', err);
      localStorage.removeItem('token');
      setError('Authentication failed. Please try again.');
    }
  };

  const checkAuthAndRedirect = async (token) => {
    try {
      const response = await axios.get('/api/auth/check', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      
      if (response.data.authenticated) {
        const role = response.data.user.role;
        localStorage.setItem('user', JSON.stringify(response.data.user));
        
        // Redirect based on role
        if (role === 'admin') {
          navigate('/admin');
        } else if (role === 'acad_rep') {
          navigate('/acad_rep');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      // Token invalid or expired, stay on login page
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  };

  const handleAzureLogin = async () => {
    try {
      setLoading(true);
      setError('');
      
      // Clear any existing tokens to force fresh login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      
      // Get Azure login URL
      const response = await axios.get('/api/auth/login');
      
      if (response.data.success && response.data.authUrl) {
        // Redirect to Azure login
        window.location.href = response.data.authUrl;
      } else {
        setError('Failed to initiate login');
        setLoading(false);
      }
    } catch (err) {
      console.error('Login error:', err);
      setError(err.response?.data?.message || 'Failed to login. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Cepstrum</h1>
          <p className="text-gray-600">IIT Guwahati</p>
          <div className="mt-4 h-1 w-20 bg-indigo-600 mx-auto rounded"></div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
            <p className="text-sm">{error}</p>
          </div>
        )}

        {/* Login Button */}
        <div className="space-y-4">
          <button
            onClick={handleAzureLogin}
            disabled={loading}
            className={`w-full py-3 px-6 rounded-lg font-semibold text-white transition-all duration-200 ${
              loading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg transform hover:-translate-y-0.5'
            }`}
          >
            {loading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Redirecting...
              </div>
            ) : (
              <div className="flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                </svg>
                Sign in with Microsoft
              </div>
            )}
          </button>
        </div>

        {/* Info */}
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Only authorized users can access this system.
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Contact admin if you need access.
          </p>
        </div>

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <p className="text-xs text-gray-400">
            © 2025 Cepstrum IIT Guwahati
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
