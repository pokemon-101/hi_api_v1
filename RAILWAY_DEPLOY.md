# 🚂 Railway Deployment Guide

## 🎯 **Quick Railway Deployment**

This folder contains everything you need to deploy your Aniwatch API on Railway.

---

## 📋 **Files in This Folder**

✅ **`deploy-server.js`** - Main server file  
✅ **`package.json`** - Dependencies and scripts  
✅ **`railway.json`** - Railway configuration  
✅ **`.gitignore`** - Git ignore file  
✅ **`README.md`** - Project documentation  
✅ **`FRONTEND_DEVELOPER_GUIDE.md`** - Integration guide  
✅ **`API_REFERENCE.md`** - Technical documentation  
✅ **`RAILWAY_DEPLOY.md`** - This deployment guide  

---

## 🚀 **Deployment Steps**

### **Step 1: Upload to GitHub**
1. Create a new repository on GitHub
2. Upload ALL files from this `deployment` folder
3. Commit with message: "Initial commit - Aniwatch API"

### **Step 2: Deploy on Railway**
1. Go to [railway.app](https://railway.app)
2. Sign up/Login with GitHub
3. Click **"Deploy from GitHub repo"**
4. Select your repository
5. Railway will automatically:
   - Detect Node.js project
   - Install dependencies from `package.json`
   - Use `railway.json` configuration
   - Start server with `npm start`
   - Provide a live URL

### **Step 3: Test Your API**
Once deployed, test these endpoints:
- **Health**: `https://your-app.railway.app/api/health`
- **Homepage**: `https://your-app.railway.app/api/homepage`
- **Search**: `https://your-app.railway.app/api/search?q=naruto`
- **Docs**: `https://your-app.railway.app/api`

---

## ⚙️ **Railway Configuration**

Your `railway.json` is pre-configured with:
- **Builder**: NIXPACKS (automatic detection)
- **Start Command**: `npm start`
- **Health Check**: `/api/health`
- **Auto-restart**: On failure
- **Max Retries**: 10

---

## 🔧 **Environment Variables**

Railway automatically sets:
- `PORT` - Server port (Railway manages this)
- `NODE_ENV` - Set to "production"

No additional configuration needed!

---

## 📊 **After Deployment**

### **Your API will be available at:**
```
https://your-app-name.railway.app
```

### **Update Your Frontend:**
```javascript
// Replace localhost with your Railway URL
const API_BASE = 'https://your-app-name.railway.app/api';

// Now your frontend can call:
fetch(`${API_BASE}/homepage`)
fetch(`${API_BASE}/search?q=naruto`)
```

---

## 🔄 **Automatic Updates**

Every time you push to GitHub:
1. Railway detects changes
2. Automatically rebuilds
3. Deploys new version
4. Zero downtime deployment

---

## 📈 **Monitoring**

Railway provides:
- **Real-time logs**
- **Metrics dashboard**
- **Deployment history**
- **Resource usage**
- **Health monitoring**

---

## 🆘 **Troubleshooting**

### **Common Issues:**
1. **Build fails**: Check `package.json` dependencies
2. **App crashes**: View Railway logs
3. **Health check fails**: Verify `/api/health` endpoint
4. **Timeout**: Check `railway.json` configuration

### **Debug Steps:**
1. Check Railway deployment logs
2. Test endpoints manually
3. Verify all files are uploaded
4. Check Railway dashboard metrics

---

## 💰 **Railway Pricing**

- **Free Tier**: 500 hours/month
- **Pro Plan**: $5/month for unlimited usage
- **Pay-as-you-go**: Based on resource usage

---

## 🎉 **You're Live!**

Once deployed, your anime API will be:
- ✅ **Publicly accessible**
- ✅ **Automatically scaling**
- ✅ **Monitored and logged**
- ✅ **Ready for frontend integration**

**Your anime API is now live on Railway! 🎌**

---

## 📞 **Support**

- **Railway Docs**: [docs.railway.app](https://docs.railway.app)
- **Railway Discord**: Community support
- **API Health**: Monitor at `/api/health`
- **Logs**: Available in Railway dashboard