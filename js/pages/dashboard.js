window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.dashboard = {
    render: function() {
        return `
            <div class="page-content">
                <div class="dashboard-hero">
                    <div class="dashboard-hero-label">Dados da comunidade · atualizado hoje</div>
                    <h1 class="dashboard-hero-title">O ecossistema tech do Brasil,<br><span class="accent-text">em dados reais.</span></h1>
                    <p class="dashboard-hero-subtitle">Descubra quais linguagens, frameworks e ferramentas dominam cada estado.</p>
                    <div class="dashboard-hero-actions">
                        <a href="#mapa" class="btn-primary" style="width: auto;">Explorar o Mapa</a>
                        <a href="#ranking" class="btn-outline">Ver Ranking Nacional</a>
                    </div>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-card-label">Empresas mapeadas</div>
                        <div class="stat-card-value" data-count="4217">0</div>
                        <div class="stat-card-desc">em 26 estados</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Tecnologias indexadas</div>
                        <div class="stat-card-value" data-count="631">0</div>
                        <div class="stat-card-desc">linguagens e frameworks</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Stacks submetidas</div>
                        <div class="stat-card-value" data-count="11.904">0</div>
                        <div class="stat-card-desc">pela comunidade</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Devs contribuindo</div>
                        <div class="stat-card-value" data-count="8.560">0</div>
                        <div class="stat-card-desc">contribuidores ativos</div>
                    </div>
                </div>

                <div class="dashboard-main-grid">
                    <div class="card">
                        <h2 class="card-title">Mapa interativo — tecnologias por estado</h2>
                        <div class="mini-map" id="dashMiniMap">
                            <!-- States injected by init -->
                        </div>
                    </div>
                    <div class="dashboard-sidebar">
                        <div class="card">
                            <h2 class="ranking-mini-title">RANKING NACIONAL</h2>
                            <div id="dashRanking"></div>
                        </div>
                        <div class="card">
                            <h2 class="ranking-mini-title">TENDENCIAS · 30 DIAS</h2>
                            <div id="dashTrends"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    init: function() {
        if (window.DevAtlasUtils) {
            window.DevAtlasUtils.animateCounters();
        }

        // Render mini map states
        const mapContainer = document.getElementById('dashMiniMap');
        if (mapContainer && window.DevAtlasData) {
            const positions = window.DevAtlasData.mapPositions;
            let mapHtml = '';
            for (const [id, pos] of Object.entries(positions)) {
                mapHtml += `<div class="mini-map-state" data-id="${id}" style="left: ${pos.x}%; top: ${pos.y}%; width: ${pos.w}%; height: ${pos.h}%;">${id.toUpperCase()}</div>`;
            }
            mapContainer.innerHTML = mapHtml;

            // Add click events to map states
            mapContainer.querySelectorAll('.mini-map-state').forEach(el => {
                el.addEventListener('click', () => {
                    window.DevAtlasNavigate('#estado/' + el.dataset.id);
                });
            });
        }

        // Render ranking mini
        const rankingContainer = document.getElementById('dashRanking');
        if (rankingContainer && window.DevAtlasData) {
            const top5 = window.DevAtlasData.technologies.slice(0, 5);
            let rankHtml = '';
            top5.forEach((tech, i) => {
                rankHtml += `
                    <div class="ranking-mini-item">
                        <div class="ranking-mini-pos">${i + 1}</div>
                        <div class="ranking-mini-name">${tech.name}</div>
                        <div class="ranking-mini-bar">
                            <div class="ranking-mini-bar-fill" style="width: 0%;" data-target="${tech.adoption}%"></div>
                        </div>
                        <div class="ranking-mini-value">${tech.adoption}%</div>
                    </div>
                `;
            });
            rankingContainer.innerHTML = rankHtml;
            
            // Animate bars
            setTimeout(() => {
                rankingContainer.querySelectorAll('.ranking-mini-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.target;
                });
            }, 100);
        }

        // Render trends mini
        const trendsContainer = document.getElementById('dashTrends');
        if (trendsContainer && window.DevAtlasData) {
            const trends = [
                ...window.DevAtlasData.trendsUp.slice(0, 4),
                window.DevAtlasData.trendsDown[0]
            ];
            let trendsHtml = '';
            trends.forEach(trend => {
                const isUp = trend.value.startsWith('+');
                trendsHtml += `
                    <div class="trends-mini-item">
                        <div class="trends-mini-name">${trend.name}</div>
                        <div class="trends-mini-value ${isUp ? 'up' : 'down'}">${trend.value}</div>
                    </div>
                `;
            });
            trendsContainer.innerHTML = trendsHtml;
        }
    }
};
