const API_BASE = '/api';

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      if (!response.ok) {
        const error = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new Error(error.detail || `HTTP ${response.status}`);
      }
      return await response.json();
    } catch (err) {
      if (err.message === 'Failed to fetch') {
        throw new Error('Unable to connect to server. Please ensure the backend is running.');
      }
      throw err;
    }
  }

  // Verify endpoints
  async verifyText(text) {
    return this.request('/verify/text', {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  }

  async verifyUrl(url) {
    return this.request('/verify/url', {
      method: 'POST',
      body: JSON.stringify({ url }),
    });
  }

  async verifyAudio(file) {
    const formData = new FormData();
    formData.append('file', file);
    return this.request('/verify/audio', {
      method: 'POST',
      body: formData,
      headers: {},
    });
  }

  async verifyVideo(file) {
    const formData = new FormData();
    formData.append('file', file);
    return this.request('/verify/video', {
      method: 'POST',
      body: formData,
      headers: {},
    });
  }

  async getVerification(id) {
    return this.request(`/verify/${id}`);
  }

  // Browse endpoints
  async getBrowseVerified(page = 1, category = null) {
    const params = new URLSearchParams({ page: page.toString() });
    if (category) params.append('category', category);
    return this.request(`/browse/verified?${params}`);
  }

  async getBrowseFake(page = 1, category = null) {
    const params = new URLSearchParams({ page: page.toString() });
    if (category) params.append('category', category);
    return this.request(`/browse/fake?${params}`);
  }

  async getBrowseAiFake(page = 1) {
    return this.request(`/browse/ai-fake?page=${page}`);
  }

  // Heatmap
  async getHeatmapData() {
    return this.request('/heatmap/data');
  }

  // Leaderboard
  async getLeaderboard(sortBy = 'credibility_score') {
    return this.request(`/leaderboard?sort_by=${sortBy}`);
  }

  // Community
  async flagVerdict(verificationId, reason) {
    return this.request('/community/flag', {
      method: 'POST',
      body: JSON.stringify({ verification_id: verificationId, reason }),
    });
  }

  // Stats
  async getStats() {
    return this.request('/stats');
  }

  // WebSocket for real-time verification progress
  connectVerificationWs(verificationId, onMessage, onError) {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws/verify/${verificationId}`;
    const ws = new WebSocket(wsUrl);

    ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        onMessage(data);
      } catch {
        onMessage({ type: 'raw', data: event.data });
      }
    };

    ws.onerror = (event) => {
      if (onError) onError(event);
    };

    return ws;
  }
}

export const api = new ApiClient();
export default api;
