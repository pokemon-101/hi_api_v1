# 🎌 Aniwatch API Server

A powerful REST API server that provides anime data for frontend applications. Built with Express.js and ready for Railway deployment.

## 🚀 **Live API**

**Base URL**: `https://your-app-name.railway.app`

## 📋 **API Endpoints**

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/` | API information |
| `GET` | `/api` | Full API documentation |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/homepage` | Get trending and popular anime |
| `GET` | `/api/search?q=query&page=1` | Search anime by title |
| `GET` | `/api/anime/:id` | Get anime details |

## 🎯 **Quick Start**

### **Test the API**
```bash
# Health check
curl https://your-app-name.railway.app/api/health

# Get homepage data
curl https://your-app-name.railway.app/api/homepage

# Search for anime
curl "https://your-app-name.railway.app/api/search?q=naruto"
```

### **Frontend Integration**
```javascript
const API_BASE = 'https://your-app-name.railway.app/api';

// Get homepage data
const homepage = await fetch(`${API_BASE}/homepage`);
const data = await homepage.json();

// Search anime
const search = await fetch(`${API_BASE}/search?q=naruto`);
const results = await search.json();
```

## 🛠️ **Local Development**

```bash
# Install dependencies
npm install

# Start server
npm start

# Server runs on http://localhost:3001
```

## 🚀 **Railway Deployment**

This API is configured for Railway deployment:

1. **Upload to GitHub**: Upload all files in this folder
2. **Connect to Railway**: Link your GitHub repository
3. **Deploy**: Railway will automatically build and deploy

### **Deployment Steps**
1. Create GitHub repository
2. Upload these files to the repository
3. Go to [railway.app](https://railway.app)
4. Click "Deploy from GitHub repo"
5. Select your repository
6. Railway will automatically deploy!

## 📊 **Response Examples**

### **Homepage**
```json
{
  "trendingAnimes": [
    {
      "id": "anime-id",
      "name": "Anime Name",
      "poster": "image-url",
      "rank": 1
    }
  ],
  "spotlightAnimes": [...],
  "message": "Homepage data retrieved successfully"
}
```

### **Search**
```json
{
  "animes": [
    {
      "id": "anime-id",
      "name": "Anime Name",
      "poster": "image-url",
      "type": "TV",
      "episodes": {
        "sub": 24,
        "dub": 12
      }
    }
  ],
  "currentPage": 1,
  "searchQuery": "naruto"
}
```

## 🔧 **Features**

- ✅ **CORS enabled** for frontend integration
- ✅ **Error handling** with proper HTTP status codes
- ✅ **Health checks** for monitoring
- ✅ **Railway optimized** configuration
- ✅ **Production ready**
- ✅ **Auto-scaling** support

## 📚 **Documentation**

- **Frontend Integration**: See `FRONTEND_DEVELOPER_GUIDE.md`
- **API Reference**: See `API_REFERENCE.md`
- **Deployment Guide**: See `RAILWAY_DEPLOY.md`

## 📝 **License**

MIT License - feel free to use for your projects!

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 🆘 **Support**

- Check the `/api` endpoint for full documentation
- Monitor health at `/api/health`
- View Railway logs for debugging

---

**Built with ❤️ for the anime community**

**Ready for Railway deployment! 🚂**