window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.comparar = {
    render: function() {
        return `
            <div class="page-content">
                <h1 class="page-title">Comparar tecnologias</h1>
                <p class="page-subtitle">Compare adocao, crescimento e setores no mercado brasileiro</p>

                <div class="compare-selectors">
                    <select class="compare-select" id="compA">
                        <!-- Injected by init -->
                    </select>
                    <div class="compare-vs">VS</div>
                    <select class="compare-select" id="compB" style="color: var(--accent-blue); border-color: var(--accent-blue);">
                        <!-- Injected by init -->
                    </select>
                    <button class="compare-btn" id="btnCompare">Comparar</button>
                </div>

                <div id="compareResults">
                    <!-- Results injected here -->
                </div>
            </div>
        `;
    },
    init: function() {
        if (!window.DevAtlasData) return;

        const selA = document.getElementById('compA');
        const selB = document.getElementById('compB');
        const btnCompare = document.getElementById('btnCompare');
        const results = document.getElementById('compareResults');

        // Populate selects
        let optionsHtml = '';
        window.DevAtlasData.technologies.forEach(t => {
            optionsHtml += `<option value="${t.id}">${t.name}</option>`;
        });
        selA.innerHTML = optionsHtml;
        selB.innerHTML = optionsHtml;

        // Default selection
        selA.value = 'python';
        selB.value = 'typescript';

        function renderResults() {
            const techA = window.DevAtlasData.getTechById(selA.value);
            const techB = window.DevAtlasData.getTechById(selB.value);
            
            if (!techA || !techB) return;

            const formatG = (val) => val >= 0 ? `+${val}%` : `${val}%`;

            let html = `
                <div class="compare-stats">
                    <div class="compare-stat-card">
                        <div class="compare-stat-label">Adocao geral</div>
                        <div class="compare-stat-values">
                            <div class="compare-stat-value">${techA.adoption}%</div>
                            <div class="compare-stat-value">${techB.adoption}%</div>
                        </div>
                    </div>
                    <div class="compare-stat-card">
                        <div class="compare-stat-label">Crescimento YoY</div>
                        <div class="compare-stat-values">
                            <div class="compare-stat-value">${formatG(techA.growth)}</div>
                            <div class="compare-stat-value">${formatG(techB.growth)}</div>
                        </div>
                    </div>
                    <div class="compare-stat-card">
                        <div class="compare-stat-label">Empresas</div>
                        <div class="compare-stat-values">
                            <div class="compare-stat-value">${window.DevAtlasUtils.formatNumber(techA.companies)}</div>
                            <div class="compare-stat-value">${window.DevAtlasUtils.formatNumber(techB.companies)}</div>
                        </div>
                    </div>
                    <div class="compare-stat-card">
                        <div class="compare-stat-label">Ranking BR</div>
                        <div class="compare-stat-values">
                            <div class="compare-stat-value">#${techA.rank}</div>
                            <div class="compare-stat-value">#${techB.rank}</div>
                        </div>
                    </div>
                </div>

                <div class="compare-grid">
                    <div class="card">
                        <h2 class="card-title">Adocao ao longo do tempo — ${techA.name} vs ${techB.name}</h2>
                        <div class="bar-chart" id="compChart">
                            <!-- Chart items -->
                        </div>
                    </div>
                    <div class="card">
                        <h2 class="card-title">Por setor</h2>
                        <div id="compSectors">
                            <!-- Sector items -->
                        </div>
                    </div>
                </div>
            `;
            results.innerHTML = html;

            // Render Chart
            const compChart = document.getElementById('compChart');
            const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
            let chartHtml = '';
            
            for(let i=0; i<7; i++) {
                const valA = techA.history ? techA.history[i] : 0;
                const valB = techB.history ? techB.history[i] : 0;
                
                chartHtml += `
                    <div class="bar-chart-item">
                        <div class="bar-chart-bar-wrap" style="gap: 4px;">
                            <div class="bar-chart-bar accent" style="height: 0%; width: 28px;" data-target="${valA}%"></div>
                            <div class="bar-chart-bar secondary" style="height: 0%; width: 28px;" data-target="${valB}%"></div>
                        </div>
                        <div class="bar-chart-label">${years[i]}</div>
                    </div>
                `;
            }
            compChart.innerHTML = chartHtml;

            // Render Sectors
            const compSectors = document.getElementById('compSectors');
            const secDataA = window.DevAtlasData.getSectorAdoption(techA.id);
            const secDataB = window.DevAtlasData.getSectorAdoption(techB.id);
            
            let secHtml = '';
            window.DevAtlasData.sectors.forEach(s => {
                const valA = secDataA[s.key] || 0;
                const valB = secDataB[s.key] || 0;
                
                secHtml += `
                    <div class="compare-sector-item">
                        <div class="compare-sector-name">${s.name}</div>
                        <div class="compare-sector-bars">
                            <div class="compare-sector-bar tech-a" style="width: 0%;" data-target="${valA}%"></div>
                            <div class="compare-sector-bar tech-b" style="width: 0%;" data-target="${valB}%"></div>
                        </div>
                    </div>
                `;
            });
            compSectors.innerHTML = secHtml;

            // Animations
            setTimeout(() => {
                document.querySelectorAll('#compChart .bar-chart-bar').forEach(bar => {
                    bar.style.height = bar.dataset.target;
                });
                document.querySelectorAll('#compSectors .compare-sector-bar').forEach(bar => {
                    bar.style.width = bar.dataset.target;
                });
            }, 100);
        }

        btnCompare.addEventListener('click', renderResults);
        
        // Initial render
        renderResults();
    }
};
