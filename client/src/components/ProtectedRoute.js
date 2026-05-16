import { Navigate, useSearchParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';

function ProtectedRoute({ children, requiredRole }) {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // First check if token is in URL (from Azure redirect)
        const tokenFromUrl = searchParams.get('token');
        let token = tokenFromUrl || localStorage.getItem('token');
        
        // If token is in URL, save it to localStorage and remove from URL
        if (tokenFromUrl) {
          localStorage.setItem('token', tokenFromUrl);
          // Remove token from URL for security
          searchParams.delete('token');
          setSearchParams(searchParams, { replace: true });
        }
        
        if (!token) {
          setAuthenticated(false);
          setLoading(false);
          return;
        }

        const response = await axios.get('/api/auth/check', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });

        if (response.data.authenticated) {
          setAuthenticated(true);
          setUserRole(response.data.user.role);
          localStorage.setItem('user', JSON.stringify(response.data.user));
        } else {
          setAuthenticated(false);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
        setLoading(false);
      } catch (error) {
        setAuthenticated(false);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setLoading(false);
      }
    };

    checkAuth();
  }, [searchParams, setSearchParams]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-indigo-500"></div>
      </div>
    );
  }

  if (!authenticated) {
    return <Navigate to="/login" replace />;
  }

  // If a specific role is required, check if user has that role
  if (requiredRole && userRole !== requiredRole) {
    // Redirect to appropriate page based on user's actual role
    if (userRole === 'admin') {
      return <Navigate to="/admin" replace />;
    } else if (userRole === 'acad_rep') {
      return <Navigate to="/acad_rep" replace />;
    } else {
      return <Navigate to="/dashboard" replace />;
    }
  }

  return children;
}

export default ProtectedRoute;
