# 📚 Aniwatch API Reference

## 🌐 **Base URL**
```
https://your-app-name.railway.app/api
```

---

## 🔗 **Endpoints**

### **1. Health Check**
Check if the API server is running.

**Endpoint**: `GET /health`

**Response**:
```json
{
  "status": "OK",
  "timestamp": "2025-01-15T10:30:00.000Z",
  "message": "Aniwatch API Server is running!",
  "uptime": 3600.5,
  "memory": {
    "rss": 45678912,
    "heapTotal": 20971520,
    "heapUsed": 15728640,
    "external": 1234567
  }
}
```

**Status Codes**:
- `200`: Server is healthy
- `500`: Server error

---

### **2. API Documentation**
Get complete API documentation and available endpoints.

**Endpoint**: `GET /`

**Response**:
```json
{
  "message": "Aniwatch API Server for Frontend Integration",
  "version": "1.0.0",
  "status": "Running",
  "baseURL": "https://your-app-name.railway.app",
  "endpoints": {
    "GET /": "API information",
    "GET /api": "This documentation",
    "GET /api/health": "Health check",
    "GET /api/homepage": "Get homepage data with trending anime",
    "GET /api/search?q=query&page=1": "Search anime by title",
    "GET /api/anime/:id": "Get anime information"
  }
}
```

---

### **3. Homepage Data**
Get trending and popular anime for homepage display.

**Endpoint**: `GET /homepage`

**Parameters**: None

**Response**:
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
  "spotlightAnimes": [
    {
      "id": "anime-id-456", 
      "name": "Featured Anime",
      "poster": "https://image-url.jpg",
      "rank": 2
    }
  ],
  "message": "Homepage data retrieved successfully"
}
```

**Example Usage**:
```javascript
fetch('https://your-app-name.railway.app/api/homepage')
  .then(response => response.json())
  .then(data => {
    console.log('Trending:', data.trendingAnimes);
    console.log('Spotlight:', data.spotlightAnimes);
  });
```

---

### **4. Search Anime**
Search for anime by title with optional pagination.

**Endpoint**: `GET /search`

**Parameters**:
| Parameter | Type | Required | Description | Default |
|-----------|------|----------|-------------|---------|
| `q` | string | Yes | Search query | - |
| `page` | number | No | Page number | 1 |

**Response**:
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
  "searchQuery": "naruto",
  "message": "Found 25 results for \"naruto\""
}
```

**Example Usage**:
```javascript
// Basic search
fetch('https://your-app-name.railway.app/api/search?q=naruto')
  .then(response => response.json())
  .then(data => console.log(data.animes));

// Search with pagination
fetch('https://your-app-name.railway.app/api/search?q=one%20piece&page=2')
  .then(response => response.json())
  .then(data => console.log(data.animes));
```

---

### **5. Anime Details**
Get detailed information about a specific anime.

**Endpoint**: `GET /anime/:id`

**Parameters**:
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | string | Yes | Anime ID from search results |

**Response**:
```json
{
  "anime": {
    "info": {
      "id": "anime-id",
      "name": "Anime Title",
      "poster": "https://image-url.jpg",
      "description": "Detailed anime description...",
      "stats": {
        "rating": "PG-13",
        "episodes": {
          "sub": 24,
          "dub": 12
        },
        "type": "TV"
      }
    },
    "moreInfo": {
      "genres": ["Action", "Adventure", "Comedy"],
      "status": "Completed",
      "aired": "2023"
    }
  }
}
```

**Example Usage**:
```javascript
fetch('https://your-app-name.railway.app/api/anime/one-piece-100')
  .then(response => response.json())
  .then(data => {
    console.log('Anime:', data.anime.info.name);
    console.log('Genres:', data.anime.moreInfo.genres);
  });
```

---

## 🔧 **Error Responses**

All endpoints return consistent error responses:

```json
{
  "error": "Error message description",
  "timestamp": "2025-01-15T10:30:00.000Z"
}
```

**Common Error Status Codes**:
- `400`: Bad Request (missing parameters)
- `404`: Not Found (invalid endpoint or anime ID)
- `500`: Internal Server Error (server or scraping issues)

---

## 🔒 **CORS Policy**

The API is configured with permissive CORS:
- **Origin**: `*` (all origins allowed)
- **Methods**: `GET, POST, PUT, DELETE`
- **Headers**: `Content-Type, Authorization`

---

## 📱 **Response Times**

Typical response times:
- **Health Check**: < 50ms
- **Homepage**: 1-3 seconds (scraping required)
- **Search**: 1-4 seconds (depends on query)
- **Anime Details**: 1-3 seconds (scraping required)

---

## 🧪 **Testing**

### **Manual Testing**
```bash
# Health check
curl https://your-app-name.railway.app/api/health

# Homepage
curl https://your-app-name.railway.app/api/homepage

# Search
curl "https://your-app-name.railway.app/api/search?q=naruto"

# Anime details
curl https://your-app-name.railway.app/api/anime/one-piece-100
```

---

## 📞 **Support**

- **Documentation**: Always available at `/api`
- **Health Status**: Monitor at `/api/health`
- **Issues**: Report via GitHub repository

---

**Happy integrating! 🎌**