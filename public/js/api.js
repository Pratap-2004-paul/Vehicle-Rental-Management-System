// // ===== VRMS API Helper =====
// // Because frontend and backend are on the SAME server/origin,
// // we can use relative paths like '/api/...' — no need for a full domain.

// const API_BASE = '/api';

// function getToken() {
//   return localStorage.getItem('vrms_token');
// }

// function setToken(token) {
//   localStorage.setItem('vrms_token', token);
// }

// function clearToken() {
//   localStorage.removeItem('vrms_token');
//   localStorage.removeItem('vrms_user');
// }

// function getCurrentUser() {
//   const raw = localStorage.getItem('vrms_user');
//   return raw ? JSON.parse(raw) : null;
// }

// function setCurrentUser(user) {
//   localStorage.setItem('vrms_user', JSON.stringify(user));
// }

// /**
//  * Core request helper.
//  * @param {string} endpoint  e.g. '/vehicles' or '/bookings/5'
//  * @param {object} options   { method, body }
//  */
// async function apiRequest(endpoint, options = {}) {
//   const headers = {
//     'Content-Type': 'application/json',
//     'Accept': 'application/json',
//   };

//   const token = getToken();
//   if (token) {
//     headers['Authorization'] = `Bearer ${token}`;
//   }

//   const response = await fetch(API_BASE + endpoint, {
//     method: options.method || 'GET',
//     headers,
//     body: options.body ? JSON.stringify(options.body) : undefined,
//   });

//   const data = await response.json().catch(() => ({}));

//   if (!response.ok) {
//     // Attach server error details so calling code can show them
//     const error = new Error(data.message || 'Something went wrong');
//     error.status = response.status;
//     error.errors = data.errors || null;
//     throw error;
//   }

//   return data;
// }

// // Convenience wrappers
// const api = {
//   get: (endpoint) => apiRequest(endpoint, { method: 'GET' }),
//   post: (endpoint, body) => apiRequest(endpoint, { method: 'POST', body }),
//   put: (endpoint, body) => apiRequest(endpoint, { method: 'PUT', body }),
//   delete: (endpoint) => apiRequest(endpoint, { method: 'DELETE' }),
// };


// ===== VRMS API Helper =====

// Vercel uses demo data. Local Laravel continues using its real API.
const IS_DEMO_MODE = window.location.hostname.endsWith('.vercel.app');
const API_BASE = '/api';

// Demo vehicle catalogue for Vercel
const demoVehicles = [
  {
    id: 1,
    name: 'Royal Enfield Classic 350',
    type: 'Bike',
    fuel_type: 'Petrol',
    transmission: 'Manual',
    price_per_day: 400,
    seats: 2,
    model_year: 2024,
    status: 'available',
    image: 'assets/vehicles/4jlf3hxz6jqTqaAcX5jnm37Vrht8F3murhqMJtp2.jpg',
    gallery: []
  },
  {
    id: 2,
    name: 'Hyundai Creta',
    type: 'SUV',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    price_per_day: 1999,
    seats: 5,
    model_year: 2024,
    status: 'available',
    image: 'assets/vehicles/DDeE7GtjgPqO5blgeMoV6Of6QVzQX6kVXNjdVXtA.jpg',
    gallery: []
  },
  {
    id: 3,
    name: 'Maruti Swift Dzire',
    type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Manual',
    price_per_day: 500,
    seats: 5,
    model_year: 2023,
    status: 'available',
    image: 'assets/vehicles/KwIykQh5jWFnlIJiGIB0wjp1Xnkb8WS4KB7s0eAh.jpg',
    gallery: []
  },
  {
    id: 4,
    name: 'Honda City',
    type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    price_per_day: 300,
    seats: 5,
    model_year: 2023,
    status: 'available',
    image: 'assets/vehicles/QDEBG1WkGbq6fYzM8hmktogS3EaleFGweXSNkeIz.jpg',
    gallery: []
  },
  {
    id: 5,
    name: 'Kia Seltos',
    type: 'SUV',
    fuel_type: 'Diesel',
    transmission: 'Manual',
    price_per_day: 200,
    seats: 5,
    model_year: 2024,
    status: 'available',
    image: 'assets/vehicles/h98EH36RQNV0t3HNcS4VwLYCJzqfT8i3EdDRbyDe.jpg',
    gallery: []
  },
  {
    id: 6,
    name: 'Scorpio',
    type: 'SUV',
    fuel_type: 'Diesel',
    transmission: 'Manual',
    price_per_day: 1000,
    seats: 7,
    model_year: 2024,
    status: 'available',
    image: 'assets/vehicles/pFjKkH9FSZrVgebUy6VRqrAHhvCRjFxxpdTXCGo9.jpg',
    gallery: []
  }
];

function getToken() {
  return localStorage.getItem('vrms_token');
}

function setToken(token) {
  localStorage.setItem('vrms_token', token);
}

function clearToken() {
  localStorage.removeItem('vrms_token');
  localStorage.removeItem('vrms_user');
}

function getCurrentUser() {
  const raw = localStorage.getItem('vrms_user');
  return raw ? JSON.parse(raw) : null;
}

function setCurrentUser(user) {
  localStorage.setItem('vrms_user', JSON.stringify(user));
}

// Handle demo API requests on Vercel
function demoRequest(endpoint, options = {}) {
  const method = options.method || 'GET';

  if (method !== 'GET') {
    throw new Error('This action requires the Laravel backend, which is not deployed.');
  }

  const [path, queryString = ''] = endpoint.split('?');
  const params = new URLSearchParams(queryString);

  const detailMatch = path.match(/^\/vehicles\/(\d+)$/);

  if (detailMatch) {
    const vehicle = demoVehicles.find(v => v.id === Number(detailMatch[1]));

    if (!vehicle) {
      throw new Error('Vehicle not found');
    }

    return Promise.resolve(vehicle);
  }

  if (path === '/vehicles' || path === '/vehicles/') {
    let vehicles = [...demoVehicles];

    const type = params.get('type');
    const fuel = params.get('fuel_type');
    const transmission = params.get('transmission');
    const maxPrice = params.get('max_price');
    const search = params.get('search');

    if (type) {
      vehicles = vehicles.filter(v => v.type.toLowerCase() === type.toLowerCase());
    }

    if (fuel) {
      vehicles = vehicles.filter(v => v.fuel_type.toLowerCase() === fuel.toLowerCase());
    }

    if (transmission) {
      vehicles = vehicles.filter(v => v.transmission.toLowerCase() === transmission.toLowerCase());
    }

    if (maxPrice) {
      vehicles = vehicles.filter(v => v.price_per_day <= Number(maxPrice));
    }

    if (search) {
      vehicles = vehicles.filter(v => v.name.toLowerCase().includes(search.toLowerCase()));
    }

    const perPage = Number(params.get('per_page')) || 6;
    const currentPage = Number(params.get('page')) || 1;
    const total = vehicles.length;
    const lastPage = Math.max(1, Math.ceil(total / perPage));
    const start = (currentPage - 1) * perPage;

    return Promise.resolve({
      data: vehicles.slice(start, start + perPage),
      current_page: currentPage,
      last_page: lastPage,
      total: total,
      per_page: perPage
    });
  }

  throw new Error('This API endpoint is not available in demo mode.');
}

// Core API request helper
async function apiRequest(endpoint, options = {}) {
  if (IS_DEMO_MODE) {
    return demoRequest(endpoint, options);
  }

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  };

  const token = getToken();

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(API_BASE + endpoint, {
    method: options.method || 'GET',
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const error = new Error(data.message || 'Something went wrong');
    error.status = response.status;
    error.errors = data.errors || null;
    throw error;
  }

  return data;
}

const api = {
  get: endpoint => apiRequest(endpoint, { method: 'GET' }),
  post: (endpoint, body) => apiRequest(endpoint, { method: 'POST', body }),
  put: (endpoint, body) => apiRequest(endpoint, { method: 'PUT', body }),
  delete: endpoint => apiRequest(endpoint, { method: 'DELETE' })
};
