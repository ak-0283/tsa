document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('pageLoader');
  window.setTimeout(() => loader?.classList.add('is-hidden'), 500);

  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const mobileThemeToggle = document.getElementById('mobileThemeToggle');
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  const savedTheme = localStorage.getItem('tsa-theme') || 'dark';
  root.setAttribute('data-theme', savedTheme);
  updateThemeToggle(savedTheme);

  const toggleTheme = () => {
    const currentTheme = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', currentTheme);
    localStorage.setItem('tsa-theme', currentTheme);
    updateThemeToggle(currentTheme);
    renderCharts();
  };

  themeToggle?.addEventListener('click', toggleTheme);
  mobileThemeToggle?.addEventListener('click', toggleTheme);

  navToggle?.addEventListener('click', () => {
    const open = navMenu?.classList.toggle('is-open');
    navToggle.classList.toggle('is-open', Boolean(open));
    navToggle.setAttribute('aria-expanded', String(Boolean(open)));
    navToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Toggle navigation');
  });

  navMenu?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('is-open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  const toggleScrollButton = () => {
    if (!scrollTopBtn) return;
    scrollTopBtn.classList.toggle('is-visible', window.scrollY > 500);
  };

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add('is-visible');
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
  toggleScrollButton();
  window.addEventListener('scroll', toggleScrollButton, { passive: true });

  function updateThemeToggle(theme) {
    [themeToggle, mobileThemeToggle].forEach((toggle) => {
      if (!toggle) return;
      const icon = toggle.querySelector('.theme-toggle__icon');
      const text = toggle.querySelector('.theme-toggle__text');
      if (icon) icon.textContent = theme === 'dark' ? '☾' : '☀';
      if (text) text.textContent = theme === 'dark' ? 'Dark' : 'Light';
    });
  }

  function getPalette() {
    const isLight = root.getAttribute('data-theme') === 'light';
    return {
      isLight,
      text: isLight ? '#102033' : '#e5eefb',
      muted: isLight ? '#5d6c80' : '#8fa4c2',
      grid: isLight ? 'rgba(15, 23, 42, 0.08)' : 'rgba(148, 163, 184, 0.14)',
      primary: isLight ? '#0f766e' : '#3dd6c6',
      primary2: isLight ? '#2563eb' : '#5a8cff',
      accent: '#f59e0b',
      surface: isLight ? '#ffffff' : '#0c1728',
    };
  }

  let chartInstances = [];

  function destroyCharts() {
    chartInstances.forEach((chart) => chart.destroy?.());
    chartInstances = [];
    ['heatmapChart'].forEach((id) => {
      const element = document.getElementById(id);
      if (element) element.innerHTML = '';
    });
  }

  function makeGradient(ctx, start, end) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 320);
    gradient.addColorStop(0, start);
    gradient.addColorStop(1, end);
    return gradient;
  }

  function renderCharts() {
    if (!window.dashboardData || !window.Chart || !window.Plotly) return;
    destroyCharts();
    const palette = getPalette();

    Chart.defaults.color = palette.muted;
    Chart.defaults.borderColor = palette.grid;
    Chart.defaults.font.family = 'Inter, sans-serif';

    const allocationCtx = document.getElementById('allocationChart');
    const volatilityCtx = document.getElementById('volatilityChart');
    const sectorCtx = document.getElementById('sectorChart');
    const forecastCtx = document.getElementById('forecastChart');
    const marketCtx = document.getElementById('marketChart');
    const comparisonCtx = document.getElementById('comparisonChart');

    if (allocationCtx) {
      const ctx = allocationCtx.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: window.dashboardData.portfolioAllocation.labels,
          datasets: [{
            data: window.dashboardData.portfolioAllocation.values,
            backgroundColor: [palette.primary, palette.primary2, '#8b5cf6', '#f97316', palette.accent],
            borderWidth: 0,
            hoverOffset: 8,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          cutout: '68%',
          plugins: { legend: { position: 'bottom' } },
        },
      }));
    }

    if (volatilityCtx) {
      const ctx = volatilityCtx.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'bar',
        data: {
          labels: window.dashboardData.volatility.labels,
          datasets: [{
            label: 'Volatility %',
            data: window.dashboardData.volatility.values,
            backgroundColor: makeGradient(ctx, palette.primary, palette.primary2),
            borderRadius: 12,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          scales: { y: { beginAtZero: true } },
          plugins: { legend: { display: false } },
        },
      }));
    }

    if (sectorCtx) {
      const ctx = sectorCtx.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'pie',
        data: {
          labels: window.dashboardData.sector.labels,
          datasets: [{
            data: window.dashboardData.sector.values,
            backgroundColor: [palette.primary, palette.primary2, '#8b5cf6', palette.accent],
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
        },
      }));
    }

    if (forecastCtx) {
      const ctx = forecastCtx.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'line',
        data: {
          labels: window.dashboardData.forecastSeries.labels,
          datasets: [
            {
              label: 'Actual',
              data: window.dashboardData.forecastSeries.actual,
              borderColor: palette.primary,
              backgroundColor: 'transparent',
              tension: 0.35,
              pointRadius: 3,
            },
            {
              label: 'Predicted',
              data: window.dashboardData.forecastSeries.predicted,
              borderColor: palette.accent,
              backgroundColor: 'transparent',
              tension: 0.35,
              pointRadius: 3,
              borderDash: [7, 6],
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
          scales: { y: { beginAtZero: false } },
        },
      }));
    }

    if (marketCtx) {
      const ctx = marketCtx.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'line',
        data: {
          labels: window.dashboardData.marketComparison.labels,
          datasets: [
            {
              label: 'Portfolio',
              data: window.dashboardData.marketComparison.portfolio,
              borderColor: palette.primary,
              backgroundColor: 'transparent',
              tension: 0.35,
            },
            {
              label: 'Nifty Benchmark',
              data: window.dashboardData.marketComparison.nifty,
              borderColor: palette.primary2,
              backgroundColor: 'transparent',
              tension: 0.35,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
        },
      }));
    }

    if (comparisonCtx) {
      const ctx = comparisonCtx.getContext('2d');
      chartInstances.push(new Chart(ctx, {
        type: 'line',
        data: {
          labels: window.dashboardData.marketComparison.labels,
          datasets: [
            {
              label: 'Portfolio',
              data: window.dashboardData.marketComparison.portfolio,
              borderColor: palette.primary,
              backgroundColor: 'transparent',
              tension: 0.35,
              fill: false,
            },
            {
              label: 'Market',
              data: window.dashboardData.marketComparison.nifty,
              borderColor: palette.accent,
              backgroundColor: 'transparent',
              tension: 0.35,
              fill: false,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
        },
      }));
    }

    const heatmapData = [{
      z: window.dashboardData.heatmap.matrix,
      x: window.dashboardData.heatmap.labels,
      y: window.dashboardData.heatmap.labels,
      type: 'heatmap',
      colorscale: palette.isLight ? [
        [0, '#eff6ff'], [0.5, '#60a5fa'], [1, '#0f766e'],
      ] : [
        [0, '#122033'], [0.5, '#2563eb'], [1, '#3dd6c6'],
      ],
      showscale: false,
    }];

    Plotly.newPlot('heatmapChart', heatmapData, {
      margin: { l: 60, r: 20, t: 10, b: 50 },
      paper_bgcolor: 'transparent',
      plot_bgcolor: 'transparent',
      font: { color: palette.text, family: 'Inter, sans-serif' },
      xaxis: { tickangle: -25, gridcolor: palette.grid },
      yaxis: { gridcolor: palette.grid },
    }, { responsive: true, displayModeBar: false });
  }

  renderCharts();

  window.addEventListener('resize', () => {
    window.requestAnimationFrame(() => renderCharts());
  });
});
