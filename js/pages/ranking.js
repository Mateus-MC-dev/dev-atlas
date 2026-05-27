window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.ranking = {
    render: function() {
        return `
            <div class="page-content">
                <h1 class="page-title">Ranking Nacional</h1>
                <p class="page-subtitle">Tecnologias mais adotadas por empresas brasileiras</p>

                <div class="filter-tabs" id="rankFilters">
                    <button class="filter-tab active" data-filter="Todas">Todas</button>
                    <button class="filter-tab" data-filter="Linguagem">Linguagens</button>
                    <button class="filter-tab" data-filter="Framework">Frameworks</button>
                    <button class="filter-tab" data-filter="Banco de dados">Bancos de dados</button>
                </div>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-card-value">631</div>
                        <div class="stat-card-label">Tecnologias rankeadas</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-value">4.217</div>
                        <div class="stat-card-label">Empresas na base</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-value">26</div>
                        <div class="stat-card-label">Estados cobertos</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-value">Hoje</div>
                        <div class="stat-card-label">Atualizado em</div>
                    </div>
                </div>

                <div class="card" style="padding: 0; overflow: hidden;">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>Tecnologia</th>
                                <th>Categoria</th>
                                <th>Adocao BR</th>
                                <th>Empresas</th>
                                <th>Crescimento</th>
                                <th>Tendencia</th>
                            </tr>
                        </thead>
                        <tbody id="rankingTableBody">
                            <!-- Injected by init -->
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    },
    init: function() {
        const tbody = document.getElementById('rankingTableBody');
        const filters = document.querySelectorAll('#rankFilters .filter-tab');

        function renderTable(category) {
            if (!window.DevAtlasData) return;
            
            const data = window.DevAtlasData.getTechsByCategory(category);
            let html = '';
            
            data.forEach((tech, i) => {
                const growthClass = tech.growth >= 0 ? 'accent-text' : 'danger-text';
                const growthSign = tech.growth >= 0 ? '+' : '';
                const catClass = window.DevAtlasUtils.categoryClass(tech.category);
                
                html += `
                    <tr onclick="window.DevAtlasNavigate('#tecnologia/${tech.id}')">
                        <td class="rank-num">${tech.rank}</td>
                        <td class="tech-name">${tech.name}</td>
                        <td><span class="badge badge-${catClass}">${tech.category}</span></td>
                        <td class="accent-text" style="font-weight:600;">${tech.adoption}%</td>
                        <td>${window.DevAtlasUtils.formatNumber(tech.companies)}</td>
                        <td class="${growthClass}" style="font-weight:600;">${growthSign}${tech.growth}%</td>
                        <td style="color: var(--text-secondary);">${tech.trend}</td>
                    </tr>
                `;
            });
            tbody.innerHTML = html;
        }

        // Initial render
        renderTable('Todas');

        // Bind filters
        filters.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filters.forEach(f => f.classList.remove('active'));
                e.target.classList.add('active');
                renderTable(e.target.dataset.filter);
            });
        });
    }
};
