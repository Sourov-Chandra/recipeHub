let BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
if (BASE_URL.startsWith('http://') && BASE_URL.includes('.vercel.app')) {
  BASE_URL = BASE_URL.replace('http://', 'https://');
}
if (!BASE_URL.endsWith('/api') && !BASE_URL.endsWith('/api/')) {
  BASE_URL = `${BASE_URL.replace(/\/$/, '')}/api`;
}

export async function fetchAPI(endpoint, options = {}) {
  const url = `${BASE_URL}${endpoint}`;
  
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const config = {
    ...options,
    headers,
    credentials: 'include', 
  };

  if (config.body && typeof config.body === 'object') {
    config.body = JSON.stringify(config.body);
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();
    
    if (!response.ok) {
      throw new Error(data.error || 'Something went wrong.');
    }
    
    return data;
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error);
    throw error;
  }
}
