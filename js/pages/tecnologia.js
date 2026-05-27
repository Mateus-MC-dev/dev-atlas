window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.tecnologia = {
    render: function(techId) {
        if (!techId || !window.DevAtlasData) return 'Tecnologia não encontrada';
        
        const tech = window.DevAtlasData.getTechById(techId);
        if (!tech) return 'Tecnologia não encontrada';

        return `
            <div class="page-content">
                <div class="page-breadcrumb"><a href="#ranking">Ranking</a> / Tecnologia</div>
                <h1 class="page-title">${tech.name}</h1>
                <p class="page-subtitle">${tech.adoption}% das empresas brasileiras utilizam ${tech.name} em producao</p>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-card-label">Adocao BR</div>
                        <div class="stat-card-value">${tech.adoption}%</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Empresas</div>
                        <div class="stat-card-value">${window.DevAtlasUtils.formatNumber(tech.companies)}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Crescimento</div>
                        <div class="stat-card-value">${tech.growth >= 0 ? '+' : ''}${tech.growth}%</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Ranking</div>
                        <div class="stat-card-value">#${tech.rank}</div>
                    </div>
                </div>

                <div class="tech-detail-grid">
                    <div class="card">
                        <h2 class="card-title">Adocao ao longo do tempo</h2>
                        <div class="bar-chart" id="historyChart">
                            <!-- Injected by init -->
                        </div>
                    </div>
                    <div class="card">
                        <h2 class="card-title">Adocao por setor</h2>
                        <div class="h-bar-chart" id="sectorChart">
                            <!-- Injected by init -->
                        </div>
                    </div>
                </div>

                <div class="card" style="background: transparent; border: none; padding: 0; margin-top: 32px;">
                    <h2 class="card-title">Reviews da comunidade</h2>
                    <div class="reviews-grid" id="reviewsGrid">
                        <!-- Injected by init -->
                    </div>
                </div>
            </div>
        `;
    },
    init: function(techId) {
        if (!techId || !window.DevAtlasData) return;
        const tech = window.DevAtlasData.getTechById(techId);
        if (!tech) return;

        // Render history chart
        const historyChart = document.getElementById('historyChart');
        if (historyChart && tech.history) {
            const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
            const maxVal = Math.max(...tech.history);
            let html = '';
            
            tech.history.forEach((val, i) => {
                const percent = (val / 100) * 100; // relative to 100% chart height max
                const isLast = i === tech.history.length - 1;
                html += `
                    <div class="bar-chart-item">
                        <div class="bar-chart-bar-wrap">
                            <div class="bar-chart-bar ${isLast ? 'accent' : 'secondary'}" style="height: 0%;" data-target="${percent}%">
                                <div class="bar-chart-bar-label">${val}%</div>
                            </div>
                        </div>
                        <div class="bar-chart-label">${years[i]}</div>
                    </div>
                `;
            });
            historyChart.innerHTML = html;

            setTimeout(() => {
                historyChart.querySelectorAll('.bar-chart-bar').forEach(bar => {
                    bar.style.height = bar.dataset.target;
                });
            }, 100);
        }

        // Render sector chart
        const sectorChart = document.getElementById('sectorChart');
        if (sectorChart) {
            const sectorsData = window.DevAtlasData.getSectorAdoption(techId);
            const sectorsList = window.DevAtlasData.sectors;
            let html = '';
            
            sectorsList.forEach(s => {
                const val = sectorsData[s.key] || 0;
                html += `
                    <div class="sector-bar-item">
                        <div class="sector-bar-name">${s.name}</div>
                        <div class="sector-bar-track">
                            <div class="sector-bar-fill" style="width: 0%;" data-target="${val}%"></div>
                        </div>
                        <div class="sector-bar-value">${val}%</div>
                    </div>
                `;
            });
            sectorChart.innerHTML = html;

            setTimeout(() => {
                sectorChart.querySelectorAll('.sector-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.target;
                });
            }, 100);
        }

        // Render reviews
        const reviewsGrid = document.getElementById('reviewsGrid');
        if (reviewsGrid) {
            const reviews = window.DevAtlasData.getReviews(techId);
            let html = '';
            reviews.forEach(r => {
                html += `
                    <div class="review-card">
                        <div class="review-author">
                            <div class="review-author-name">${r.author}</div>
                            <div class="review-author-city">${r.city}</div>
                        </div>
                        <p class="review-text">${r.text}</p>
                    </div>
                `;
            });
            reviewsGrid.innerHTML = html;
        }
    }
};
