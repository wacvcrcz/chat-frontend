const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Store JWT token in localStorage
const getAuthToken = () => {
  return localStorage.getItem('authToken');
};

const setAuthToken = (token) => {
  localStorage.setItem('authToken', token);
};

const removeAuthToken = () => {
  localStorage.removeItem('authToken');
};

// API helper function
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'API request failed');
  }

  return response.json();
};

// Authentication API
export const authAPI = {
  register: async (username, email, password) => {
    return apiRequest('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    });
  },

  login: async (email, password) => {
    const data = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    
    if (data.success && data.data.token) {
      setAuthToken(data.data.token);
    }
    
    return data;
  },

  logout: async () => {
    try {
      await apiRequest('/auth/logout', { method: 'POST' });
    } finally {
      removeAuthToken();
    }
  },

  getProfile: async () => {
    return apiRequest('/auth/me');
  },

  updateProfile: async (profile) => {
    return apiRequest('/auth/me', {
      method: 'PATCH',
      body: JSON.stringify({ profile })
    });
  }
};

// Rooms API
export const roomsAPI = {
  getRooms: async () => {
    return apiRequest('/rooms');
  },

  getRoom: async (roomId) => {
    return apiRequest(`/rooms/${roomId}`);
  },

  createRoom: async (roomData) => {
    return apiRequest('/rooms', {
      method: 'POST',
      body: JSON.stringify(roomData)
    });
  },

  createPrivateChat: async (userId) => {
    return apiRequest('/rooms/private', {
      method: 'POST',
      body: JSON.stringify({ userId })
    });
  },

  addParticipant: async (roomId, userId, role) => {
    return apiRequest(`/rooms/${roomId}/participants`, {
      method: 'POST',
      body: JSON.stringify({ userId, role })
    });
  },

  removeParticipant: async (roomId, userId) => {
    return apiRequest(`/rooms/${roomId}/participants/${userId}`, {
      method: 'DELETE'
    });
  },

  leaveRoom: async (roomId) => {
    return apiRequest(`/rooms/${roomId}/leave`, {
      method: 'POST'
    });
  }
};

// Messages API
export const messagesAPI = {
  getMessages: async (roomId, limit = 50, before = null) => {
    const params = new URLSearchParams({ limit: limit.toString() });
    if (before) params.append('before', before);
    return apiRequest(`/messages/${roomId}/messages?${params.toString()}`);
  },

  sendMessage: async (roomId, content, replyTo = null) => {
    return apiRequest(`/messages/${roomId}/messages`, {
      method: 'POST',
      body: JSON.stringify({ content, replyTo })
    });
  },

  markAsRead: async (roomId, messageId) => {
    return apiRequest('/messages/mark-read', {
      method: 'POST',
      body: JSON.stringify({ roomId, messageId })
    });
  },

  addReaction: async (messageId, emoji) => {
    return apiRequest(`/messages/messages/${messageId}/reactions`, {
      method: 'POST',
      body: JSON.stringify({ emoji })
    });
  },

  removeReaction: async (messageId, emoji) => {
    return apiRequest(`/messages/messages/${messageId}/reactions/${emoji}`, {
      method: 'DELETE'
    });
  },

  deleteMessage: async (messageId) => {
    return apiRequest(`/messages/messages/${messageId}`, {
      method: 'DELETE'
    });
  }
};

export { getAuthToken, setAuthToken, removeAuthToken };