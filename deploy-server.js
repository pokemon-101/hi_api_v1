import express from 'express';
import cors from 'cors';
import axios from 'axios';
import * as cheerio from 'cheerio';

const app = express();
const PORT = process.env.PORT || 3001;

// Enable CORS for all origins (adjust for production)
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

// Simple anime scraper functions (simplified for deployment)
class AnimeAPI {
  constructor() {
    this.baseURL = 'https://hianimez.to';
    this.headers = {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.5',
      'Accept-Encoding': 'gzip, deflate',
      'Connection': 'keep-alive',
      'Upgrade-Insecure-Requests': '1'
    };
  }

  async makeRequest(url) {
    try {
      const response = await axios.get(url, { 
        headers: this.headers,
        timeout: 10000
      });
      return cheerio.load(response.data);
    } catch (error) {
      throw new Error(`Request failed: ${error.message}`);
    }
  }

  async getHomePage() {
    try {
      const $ = await this.makeRequest(`${this.baseURL}/home`);
      
      // Extract trending anime (simplified)
      const trendingAnimes = [];
      $('.trending-item').each((i, el) => {
        const $el = $(el);
        trendingAnimes.push({
          id: $el.find('a').attr('href')?.split('/').pop() || `trending-${i}`,
          name: $el.find('.title').text().trim() || 'Unknown Title',
          poster: $el.find('img').attr('src') || '',
          rank: i + 1
        });
      });

      return {
        trendingAnimes: trendingAnimes.slice(0, 10),
        spotlightAnimes: trendingAnimes.slice(0, 8),
        message: 'Homepage data retrieved successfully'
      };
    } catch (error) {
      throw new Error(`Homepage scraping failed: ${error.message}`);
    }
  }

  async searchAnime(query, page = 1) {
    try {
      const searchURL = `${this.baseURL}/search?keyword=${encodeURIComponent(query)}&page=${page}`;
      const $ = await this.makeRequest(searchURL);
      
      const animes = [];
      $('.anime-item').each((i, el) => {
        const $el = $(el);
        animes.push({
          id: $el.find('a').attr('href')?.split('/').pop() || `search-${i}`,
          name: $el.find('.title').text().trim() || 'Unknown Title',
          poster: $el.find('img').attr('src') || '',
          type: $el.find('.type').text().trim() || 'TV',
          episodes: {
            sub: parseInt($el.find('.sub').text()) || 0,
            dub: parseInt($el.find('.dub').text()) || 0
          }
        });
      });

      return {
        animes: animes,
        currentPage: page,
        searchQuery: query,
        message: `Found ${animes.length} results for "${query}"`
      };
    } catch (error) {
      throw new Error(`Search failed: ${error.message}`);
    }
  }
}

const animeAPI = new AnimeAPI();

// Error handler
const handleError = (res, error) => {
  console.error('API Error:', error);
  return res.status(500).json({ 
    error: error.message,
    timestamp: new Date().toISOString()
  });
};

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: '🎌 Aniwatch API Server',
    version: '1.0.0',
    status: 'Running',
    documentation: '/api',
    health: '/api/health'
  });
});

// 🏠 Homepage endpoint
app.get('/api/homepage', async (req, res) => {
  try {
    console.log('Fetching homepage data...');
    const data = await animeAPI.getHomePage();
    res.json(data);
  } catch (error) {
    handleError(res, error);
  }
});

// 🔍 Search endpoint
app.get('/api/search', async (req, res) => {
  try {
    const { q, page = 1 } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    
    console.log(`Searching for: ${q}, page: ${page}`);
    const data = await animeAPI.searchAnime(q, parseInt(page));
    res.json(data);
  } catch (error) {
    handleError(res, error);
  }
});

// 📺 Mock anime details endpoint (for demo)
app.get('/api/anime/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log(`Fetching anime info for: ${id}`);
    
    // Mock data for demo
    const mockData = {
      anime: {
        info: {
          id: id,
          name: id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          poster: 'https://via.placeholder.com/300x400',
          description: 'This is a demo anime description. In production, this would be scraped from the actual anime page.',
          stats: {
            rating: 'PG-13',
            episodes: { sub: 24, dub: 12 },
            type: 'TV'
          }
        },
        moreInfo: {
          genres: ['Action', 'Adventure', 'Comedy'],
          status: 'Completed',
          aired: '2023'
        }
      }
    };
    
    res.json(mockData);
  } catch (error) {
    handleError(res, error);
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    timestamp: new Date().toISOString(),
    message: 'Aniwatch API Server is running!',
    uptime: process.uptime(),
    memory: process.memoryUsage()
  });
});

// API documentation endpoint
app.get('/api', (req, res) => {
  const baseURL = `${req.protocol}://${req.get('host')}`;
  
  res.json({
    message: 'Aniwatch API Server for Frontend Integration',
    version: '1.0.0',
    status: 'Running',
    baseURL: baseURL,
    endpoints: {
      'GET /': 'API information',
      'GET /api': 'This documentation',
      'GET /api/health': 'Health check',
      'GET /api/homepage': 'Get homepage data with trending anime',
      'GET /api/search?q=query&page=1': 'Search anime by title',
      'GET /api/anime/:id': 'Get anime information (demo)'
    },
    examples: {
      homepage: `${baseURL}/api/homepage`,
      search: `${baseURL}/api/search?q=naruto`,
      animeInfo: `${baseURL}/api/anime/one-piece`,
      health: `${baseURL}/api/health`
    },
    cors: 'Enabled for all origins',
    deployment: 'Ready for production'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Endpoint not found',
    message: 'Please check the API documentation at /api',
    requestedPath: req.originalUrl
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Aniwatch API Server running on port ${PORT}`);
  console.log(`📖 API Documentation: http://localhost:${PORT}/api`);
  console.log(`❤️  Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🌐 Ready for deployment!`);
});

export default app;