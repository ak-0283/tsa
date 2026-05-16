# Vercel/Netlify Deployment Structure

## 📁 New Folder Structure

```
portfolio/
├── api/
│   ├── index.py              # Flask app (serverless function)
│   └── wsgi.py               # Vercel WSGI handler
│
├── public/                   # Static assets (CSS, JS, images)
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
│       └── brand-mark.svg
│
├── templates/                # HTML templates
│   ├── base.html
│   └── index.html
│
├── vercel.json               # Vercel configuration
├── netlify.toml              # Netlify configuration
├── requirements.txt          # Python dependencies
├── README.md
├── DEPLOYMENT.md
└── portfolio_allocation.csv
```

## 🚀 Deploy to Vercel

1. **Push to GitHub:**
   ```powershell
   git add .
   git commit -m "Restructure for Vercel deployment"
   git push
   ```

2. **Connect to Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click **Add New Project**
   - Select your GitHub repo
   - Vercel auto-detects `vercel.json`
   - Click **Deploy**

3. **Live URL:** `https://timese.vercel.app`

## 🌐 Deploy to Netlify

1. **Push to GitHub** (same as above)

2. **Connect to Netlify:**
   - Go to [netlify.com](https://netlify.com)
   - Click **New site from Git**
   - Select your GitHub repo
   - Netlify auto-detects `netlify.toml`
   - Click **Deploy site**

3. **Live URL:** `https://timese.netlify.app`

## ✨ Key Changes

✅ **Flask app moved to `api/index.py`** – Runs as serverless function  
✅ **Static assets in `public/`** – Served as CDN  
✅ **vercel.json** – Vercel deployment config  
✅ **netlify.toml** – Netlify deployment config  
✅ **Templates in root** – Vercel/Netlify can access them  

## ⚡ Benefits

- **Auto-scaling:** Handles traffic spikes
- **Free tier:** Both Vercel and Netlify have generous free tiers
- **CI/CD:** Auto-deploys on GitHub push
- **CDN:** Static assets cached globally
- **Zero configuration:** Just connect your repo

## 🔧 Local Testing

```powershell
python api/index.py
```

Then open `http://localhost:5000`

---

**Next steps:**
1. Verify local deployment works
2. Push to GitHub
3. Deploy to Vercel or Netlify
4. Your dashboard will be live! 🎉
