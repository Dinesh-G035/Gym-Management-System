const BASE_URL = 'http://localhost:8081/api';

const fetchClient = async (endpoint, options = {}) => {
  const token = localStorage.getItem('gym_token');
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const config = {
    ...options,
    headers,
  };

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, config);
    if (!response.ok) {
      if (response.status === 401) {
        localStorage.removeItem('gym_token');
        localStorage.removeItem('gym_user');
        window.location.href = '/';
      }
      
      const errorData = await response.json().catch(() => null);
      throw new Error(errorData?.message || response.statusText || 'An error occurred');
    }
    
    // Return null for 204 No Content
    if (response.status === 204) {
      return null;
    }
    
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const api = {
  get: (endpoint, options) => fetchClient(endpoint, { method: 'GET', ...options }),
  post: (endpoint, data, options) => fetchClient(endpoint, { method: 'POST', body: JSON.stringify(data), ...options }),
  put: (endpoint, data, options) => fetchClient(endpoint, { method: 'PUT', body: JSON.stringify(data), ...options }),
  delete: (endpoint, options) => fetchClient(endpoint, { method: 'DELETE', ...options }),
};

export default api;
