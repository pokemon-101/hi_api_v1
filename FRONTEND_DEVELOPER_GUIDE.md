# 🎨 Frontend Developer Integration Guide

## 🎯 **For Frontend Developers Using This Anime API**

This guide is specifically for frontend developers who want to integrate the Aniwatch API into their React, Vue, Angular, or vanilla JavaScript applications.

---

## 🚀 **Quick Start**

### **API Base URL**
```javascript
const API_BASE_URL = 'https://aniwatch-api-v1a6.onrender.com/api';
```

### **Test the API First**
Before integrating, test these URLs in your browser:
- **Health Check**: `https://aniwatch-api-v1a6.onrender.com/api/health`
- **Documentation**: `https://aniwatch-api-v1a6.onrender.com/api`
- **Sample Data**: `https://aniwatch-api-v1a6.onrender.com/api/homepage`

### **✅ CORS Verified**
This API has been tested and confirmed to work with:
- ✅ **All origins** (`Access-Control-Allow-Origin: *`)
- ✅ **All methods** (GET, POST, PUT, DELETE)
- ✅ **Standard headers** (Content-Type, Authorization)
- ✅ **No proxy required** - Direct frontend integration

---

## 📋 **Available Endpoints**

| Endpoint | Method | Description | Parameters |
|----------|--------|-------------|------------|
| `/api/health` | GET | Server status | None |
| `/api/homepage` | GET | Trending & popular anime | None |
| `/api/search` | GET | Search anime | `q` (query), `page` (optional) |
| `/api/anime/:id` | GET | Anime details | `id` (anime ID) |

---

## 🧪 **Live API Testing**

### **Quick Test in Browser Console**
Open your browser's developer console and run:
```javascript
// Test API health
fetch('https://aniwatch-api-v1a6.onrender.com/api/health')
  .then(response => response.json())
  .then(data => console.log('✅ API Status:', data));

// Test search functionality
fetch('https://aniwatch-api-v1a6.onrender.com/api/search?q=naruto')
  .then(response => response.json())
  .then(data => console.log('🔍 Search Results:', data));

// Test homepage data
fetch('https://aniwatch-api-v1a6.onrender.com/api/homepage')
  .then(response => response.json())
  .then(data => console.log('🏠 Homepage Data:', data));
```

### **⚠️ Render Free Tier Notice**
This API is hosted on Render's free tier:
- **Cold Start**: First request after 15 minutes of inactivity may take 50+ seconds
- **Solution**: Implement loading states and retry logic in your frontend
- **Production**: Consider upgrading to paid plan for instant responses

---

## 🛠️ **Integration Examples**

### **1. Vanilla JavaScript**

```javascript
class AnimeAPI {
  constructor() {
    this.baseURL = 'https://aniwatch-api-v1a6.onrender.com/api';
  }

  async request(endpoint) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('API Error:', error);
      throw error;
    }
  }

  // Get homepage data
  async getHomepage() {
    return this.request('/homepage');
  }

  // Search anime
  async searchAnime(query, page = 1) {
    return this.request(`/search?q=${encodeURIComponent(query)}&page=${page}`);
  }

  // Get anime details
  async getAnimeDetails(id) {
    return this.request(`/anime/${id}`);
  }
}

// Usage
const api = new AnimeAPI();

// Get homepage data
api.getHomepage()
  .then(data => {
    console.log('Trending anime:', data.trendingAnimes);
    // Update your UI here
  })
  .catch(error => console.error('Error:', error));
```

### **2. React Integration**

#### **API Service (api.js)**
```javascript
const API_BASE_URL = 'https://aniwatch-api-v1a6.onrender.com/api';

export const animeAPI = {
  async getHomepage() {
    const response = await fetch(`${API_BASE_URL}/homepage`);
    if (!response.ok) throw new Error('Failed to fetch homepage');
    return response.json();
  },

  async searchAnime(query, page = 1) {
    const response = await fetch(`${API_BASE_URL}/search?q=${encodeURIComponent(query)}&page=${page}`);
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  },

  async getAnimeDetails(id) {
    const response = await fetch(`${API_BASE_URL}/anime/${id}`);
    if (!response.ok) throw new Error('Failed to fetch anime details');
    return response.json();
  }
};
```

#### **React Component Example**
```jsx
import React, { useState, useEffect } from 'react';
import { animeAPI } from './api';

function AnimeHomepage() {
  const [animes, setAnimes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchHomepage() {
      try {
        setLoading(true);
        const data = await animeAPI.getHomepage();
        setAnimes(data.trendingAnimes || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchHomepage();
  }, []);

  if (loading) return <div className="loading">Loading anime...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="anime-homepage">
      <h1>Trending Anime</h1>
      <div className="anime-grid">
        {animes.map(anime => (
          <div key={anime.id} className="anime-card">
            <img src={anime.poster} alt={anime.name} />
            <h3>{anime.name}</h3>
            <p>Rank: #{anime.rank}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AnimeHomepage;
```

### **3. Vue.js Integration**

```vue
<template>
  <div class="anime-homepage">
    <h1>Trending Anime</h1>
    
    <div v-if="loading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">{{ error }}</div>
    
    <div v-else class="anime-grid">
      <div 
        v-for="anime in animes" 
        :key="anime.id" 
        class="anime-card"
      >
        <img :src="anime.poster" :alt="anime.name" />
        <h3>{{ anime.name }}</h3>
        <p>Rank: #{{ anime.rank }}</p>
      </div>
    </div>
  </div>
</template>

<script>
const API_BASE_URL = 'https://aniwatch-api-v1a6.onrender.com/api';

export default {
  name: 'AnimeHomepage',
  data() {
    return {
      animes: [],
      loading: true,
      error: null
    };
  },
  
  async mounted() {
    await this.fetchHomepage();
  },
  
  methods: {
    async fetchHomepage() {
      try {
        this.loading = true;
        const response = await fetch(`${API_BASE_URL}/homepage`);
        const data = await response.json();
        this.animes = data.trendingAnimes || [];
      } catch (error) {
        this.error = error.message;
      } finally {
        this.loading = false;
      }
    }
  }
};
</script>
```

---

## 📊 **API Response Formats**

### **Homepage Response**
```json
{
  "trendingAnimes": [
    {
      "id": "anime-id-123",
      "name": "Popular Anime Title",
      "poster": "https://image-url.jpg",
      "rank": 1
    }
  ],
  "spotlightAnimes": [...],
  "message": "Homepage data retrieved successfully"
}
```

### **Search Response**
```json
{
  "animes": [
    {
      "id": "naruto-100",
      "name": "Naruto",
      "poster": "https://image-url.jpg",
      "type": "TV",
      "episodes": {
        "sub": 720,
        "dub": 220
      }
    }
  ],
  "currentPage": 1,
  "searchQuery": "naruto"
}
```

---

## 🎨 **UI/UX Best Practices**

### **Loading States**
```javascript
if (loading) {
  return <div className="spinner">Loading anime...</div>;
}
```

### **Error Handling**
```javascript
if (error) {
  return (
    <div className="error-message">
      <p>Oops! Something went wrong.</p>
      <button onClick={retry}>Try Again</button>
    </div>
  );
}
```

### **Empty States**
```javascript
if (results.length === 0) {
  return (
    <div className="empty-state">
      <p>No anime found for "{query}"</p>
      <p>Try a different search term</p>
    </div>
  );
}
```

---

## 🚀 **Performance Tips**

1. **Debounced Search**: Delay search requests while user types
2. **Caching**: Store frequently accessed data
3. **Lazy Loading**: Load images only when visible
4. **Error Boundaries**: Catch and handle errors gracefully

---

## 🆘 **Troubleshooting**

### **Common Issues**
1. **CORS Errors**: API has CORS enabled for all origins
2. **Network Errors**: Check if API URL is correct
3. **Empty Responses**: API might be rate-limited
4. **Image Loading**: Some anime posters might have broken links

### **Debug Steps**
1. Test API directly in browser
2. Check browser console for errors
3. Verify API URL is correct
4. Check network tab in dev tools

---

## 🎉 **You're Ready!**

With this guide, you can now integrate the anime API into any frontend framework and build amazing anime discovery applications!

**Happy coding! 🎌**