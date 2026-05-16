# 📊 Time Series Analysis 2026 Capstone Dashboard

A modern, responsive Flask dashboard for the **Time Series Analysis 2026 Capstone Project**. Features a fintech-inspired UI with dark/light themes, interactive charts, and comprehensive portfolio analytics.

---

## ✨ Features

- 🎨 **Modern UI Design** – Fintech-style glassmorphism with smooth animations
- 🌙 **Dark / Light Mode** – Theme toggle with `localStorage` persistence
- 📈 **Interactive Charts** – Chart.js and Plotly.js visualizations
- 🎯 **Complete Analytics** – Portfolio allocation, forecasts, volatility, heatmaps, and market comparisons
- 📥 **CSV Export** – Download portfolio data snapshot
- 📱 **Fully Responsive** – Desktop, tablet, and mobile optimized
- ⚡ **Smooth Animations** – Hover effects, scroll reveals, and floating UI elements
- ♿ **Accessible** – ARIA labels and keyboard navigation support
- 🔄 **Real-time Theme Switching** – Charts update instantly on theme change

---

## 📁 Project Structure

```
portfolio/
├── app.py                          # Flask backend & data logic
├── requirements.txt                # Python dependencies
├── portfolio_allocation.csv        # Source allocation data
│
├── templates/
│   ├── base.html                  # Shared layout template
│   └── index.html                 # Dashboard page (extends base.html)
│
└── static/
    ├── css/
    │   └── style.css              # Global styles + responsive design
    ├── js/
    │   └── main.js                # Theme toggle, charts, animations
    └── images/
        └── brand-mark.svg         # Logo asset
```

---

## 🚀 Quick Start

### Prerequisites
- Python 3.8+
- pip or virtual environment manager

### Installation

1. **Clone or navigate to the project:**
   ```powershell
   cd portfolio
   ```

2. **Create and activate a virtual environment:**
   ```powershell
   python -m venv .venv
   .venv\Scripts\Activate.ps1
   ```

3. **Install dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```

4. **Run the Flask app:**
   ```powershell
   python app.py
   ```

5. **Open in browser:**
   ```
   http://127.0.0.1:5000
   ```

---

## 🎯 Dashboard Sections

- **Hero Section** – Project title and overview
- **Portfolio Overview** – Key metrics (total value, stock count, accuracy, volatility)
- **Allocation Charts** – Pie and doughnut charts for portfolio weight distribution
- **Sector Breakdown** – Bar chart of sector-wise allocation
- **Correlation Heatmap** – Stock correlation matrix visualization
- **Volatility Analysis** – Risk profile across holdings
- **Market Comparison** – Portfolio vs. benchmark index trends
- **Forecast Graphs** – Actual vs. predicted price movements
- **Stock Comparison Table** – Detailed stock metrics and performance
- **RMSE & MAPE Evaluation** – Forecast quality metrics
- **Conclusion** – Key insights and recommendations
- **Footer** – Copyright and tech stack attribution

---

## 🎨 Design Highlights

- **Fintech-Inspired Palette** – TradingView/Zerodha/Groww aesthetic
- **Glassmorphism Cards** – Frosted glass effect with backdrop blur
- **Gradient Buttons** – Primary gradient with smooth hover states
- **Floating Background Glows** – Animated background elements
- **Scroll-to-Top Button** – Smooth scroll with fade-in/out
- **Staggered Reveals** – Elements animate in on scroll
- **Hover Lift Effects** – Cards and items elevate on interaction

---

## 🔧 Technical Stack

| Layer | Technology |
|-------|------------|
| Backend | Flask (Python) |
| Templating | Jinja2 |
| Charts | Chart.js 4.4.3, Plotly.js 2.34.0 |
| Styling | CSS Grid, Flexbox, Animations |
| Interactivity | Vanilla JavaScript (ES6+) |
| Icons & Fonts | Google Fonts (Inter), SVG assets |
| Data Format | CSV |

---

## 💡 Key Features Explained

### Dark / Light Mode
- Persisted theme choice in browser `localStorage`
- Instant visual refresh across all components
- Charts re-render with theme-appropriate colors
- Export button text adapts for readability

### Responsive Design
- Mobile hamburger menu with cross icon animation
- Stacked layouts on tablet/mobile
- Touch-friendly button sizing
- Adaptive chart heights and table scrolling

### Dynamic Data Loading
- CSV data read from `portfolio_allocation.csv`
- Server-side calculations for metrics and allocations
- Jinja templating passes data to frontend charts
- Real-time export with fresh portfolio snapshot

### Smooth Animations
- Scroll reveal on section visibility
- Hover lift and border glow on cards
- Loading spinner with pulsing glow
- Floating background gradient drift
- Scroll button bob animation

---

## 📊 Stocks Included

1. **TCS** (Information Technology)
2. **Infosys** (Information Technology)
3. **HDFC Bank** (Financial Services)
4. **Tata Motors** (Automobile)
5. **Quick Heal** (Cybersecurity)

---

## 🌐 Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## 📝 Notes

- Dashboard reads allocation and metadata from `portfolio_allocation.csv`
- All metrics (returns, volatility, weights) are calculated server-side
- Charts and summary tables are rendered via Jinja templates
- Export button generates a timestamped CSV file with portfolio data
- Theme preference syncs across all theme toggles (desktop and mobile)
- Animations are GPU-accelerated for smooth 60fps performance

---

## 🎓 Capstone Project Use

This dashboard is suitable for:
- Portfolio analytics capstone projects
- Time series forecasting demonstrations
- Finance dashboard portfolio showcases
- Real-time market analytics presentations
- Educational fintech UI/UX case studies

---

## 📄 License

© 2026 Time Series Analysis 2026. All rights reserved.

---

## 👨‍💻 Author

Built with ❤️ as a professional capstone dashboard using Flask, Chart.js, and modern web technologies.
