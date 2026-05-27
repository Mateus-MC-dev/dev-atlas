window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.mapa = {
    render: function() {
        return `
            <div class="page-content">
                <div class="page-breadcrumb">Mapa</div>
                <h1 class="page-title">Mapa do ecossistema tech</h1>
                <p class="page-subtitle">Clique em um estado para explorar as stacks dominantes</p>



                <div class="map-layout">
                    <div class="map-container">
                        <h2 class="card-title">Tecnologias dominantes</h2>
                        <div class="mini-map" id="mainMap" style="height: 500px; background: transparent;">
                            <!-- States injected here -->
                        </div>
                        <div class="map-tooltip" id="mapTooltip">
                            <div class="map-tooltip-title" id="tooltipTitle">Estado</div>
                            <div class="map-tooltip-techs" id="tooltipTechs">Techs</div>
                            <div class="map-tooltip-count" id="tooltipCount">Empresas</div>
                        </div>
                    </div>
                    
                    <div class="map-sidebar">
                        <div class="card">
                            <h2 class="card-title" style="margin-bottom: 4px;">Selecione um estado</h2>
                            <p style="font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 24px;">Clique no mapa para ver o ecossistema do estado completo.</p>
                            
                            <h3 class="section-label">TOP ESTADOS POR DIVERSIDADE</h3>
                            <div id="topStatesList">
                                <!-- Top states injected here -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    init: function() {
        // Render map states
        const mapContainer = document.getElementById('mainMap');
        const tooltip = document.getElementById('mapTooltip');
        const tooltipTitle = document.getElementById('tooltipTitle');
        const tooltipTechs = document.getElementById('tooltipTechs');
        const tooltipCount = document.getElementById('tooltipCount');

        if (mapContainer && window.DevAtlasData) {
            const positions = window.DevAtlasData.mapPositions;
            let mapHtml = '';
            for (const [id, pos] of Object.entries(positions)) {
                const state = window.DevAtlasData.getStateById(id);
                if (!state) continue;
                
                // Highlights for SP, RJ, MG as per prompt
                const isHighlight = ['sp', 'rj', 'mg'].includes(id);
                const isSuper = id === 'sp';
                
                let className = 'mini-map-state';
                if (isHighlight && !isSuper) className += ' highlight';
                
                const extraStyle = isSuper 
                    ? 'background: var(--accent); color: var(--bg-dark); border-color: var(--accent);' 
                    : 'background: rgba(26, 37, 64, 0.8); color: var(--text-secondary);';

                mapHtml += `<div class="${className}" data-id="${id}" style="left: ${pos.x}%; top: ${pos.y}%; width: ${pos.w}%; height: ${pos.h}%; position: absolute; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; font-weight: 600; cursor: pointer; border-radius: 4px; transition: all 0.2s; border: 1px solid var(--border-default); ${extraStyle}">${id.toUpperCase()}</div>`;
            }
            mapContainer.innerHTML += mapHtml; // append to keep tooltip

            // Hover effects
            mapContainer.querySelectorAll('div[data-id]').forEach(el => {
                const id = el.dataset.id;
                const state = window.DevAtlasData.getStateById(id);
                
                el.addEventListener('mouseenter', (e) => {
                    tooltip.classList.add('visible');
                    tooltipTitle.textContent = `${state.name} — ${state.abbr}`;
                    tooltipTechs.textContent = state.topTechs.join(' · ');
                    tooltipCount.textContent = `${state.companies} empresas cadastradas`;
                    
                    const rect = el.getBoundingClientRect();
                    const mapRect = mapContainer.getBoundingClientRect();
                    
                    tooltip.style.left = (rect.left - mapRect.left + rect.width / 2) + 'px';
                    tooltip.style.top = (rect.top - mapRect.top + rect.height + 10) + 'px';
                });
                
                el.addEventListener('mouseleave', () => {
                    tooltip.classList.remove('visible');
                });
                
                el.addEventListener('click', () => {
                    window.DevAtlasNavigate('#estado/' + id);
                });
            });
        }

        // Render top states sidebar
        const statesList = document.getElementById('topStatesList');
        if (statesList && window.DevAtlasData) {
            const topStates = window.DevAtlasData.states.slice(0, 5);
            let html = '';
            topStates.forEach((s, i) => {
                html += `
                    <div class="state-list-item" onclick="window.DevAtlasNavigate('#estado/${s.id}')">
                        <div>
                            <div class="state-list-name">${s.name}</div>
                            <div class="state-list-sub">${s.techs} tecnologias</div>
                        </div>
                        <div class="state-list-rank">${i + 1}</div>
                    </div>
                `;
            });
            statesList.innerHTML = html;
        }


    }
};

window.DevAtlasPages.estado = {
    render: function(stateId) {
        if (!stateId || !window.DevAtlasData) return 'Estado não encontrado';
        
        const state = window.DevAtlasData.getStateById(stateId);
        if (!state) return 'Estado não encontrado';

        return `
            <div class="page-content">
                <div class="page-breadcrumb"><a href="#mapa">Mapa</a> / ${state.name}</div>
                <h1 class="page-title">${state.name}, ${state.abbr}</h1>
                <p class="page-subtitle">O maior hub de tecnologia do Brasil — ${state.companies} empresas mapeadas</p>

                <div class="stats-grid">
                    <div class="stat-card">
                        <div class="stat-card-label">Empresas</div>
                        <div class="stat-card-value">${window.DevAtlasUtils.formatNumber(state.companies)}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Tecnologias</div>
                        <div class="stat-card-value">${state.techs}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Vagas abertas</div>
                        <div class="stat-card-value">${window.DevAtlasUtils.formatNumber(state.jobs)}</div>
                    </div>
                    <div class="stat-card">
                        <div class="stat-card-label">Devs estimados</div>
                        <div class="stat-card-value">${state.devs}</div>
                    </div>
                </div>

                <div class="state-grid">
                    <div class="card">
                        <h2 class="card-title">Stack dominante</h2>
                        <div class="stack-tags">
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/python')">Python</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/javascript')">JavaScript</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/typescript')">TypeScript</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/java')">Java</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/react')">React</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/nodejs')">Node.js</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/docker')">Docker</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/aws')">AWS</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/postgresql')">PostgreSQL</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/fastapi')">FastAPI</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/kubernetes')">Kubernetes</span>
                            <span class="stack-tag" onclick="window.DevAtlasNavigate('#tecnologia/go')">Go</span>
                        </div>
                    </div>
                    
                    <div class="card">
                        <h2 class="card-title">Empresas mapeadas</h2>
                        <div id="companyList">
                            <!-- Injected by init -->
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h2 class="card-title">Vagas por tecnologia</h2>
                    <div class="h-bar-chart" id="jobsChart">
                        <!-- Injected by init -->
                    </div>
                </div>
            </div>
        `;
    },
    init: function(stateId) {
        if (!stateId || !window.DevAtlasData) return;

        // Render companies
        const companyList = document.getElementById('companyList');
        if (companyList) {
            const companies = window.DevAtlasData.getCompanies(stateId);
            let html = '';
            companies.forEach(c => {
                html += `
                    <div class="company-row">
                        <div class="company-name">${c.name}</div>
                        <div class="company-techs">${c.techs}</div>
                        <div class="badge badge-setor">${c.sector}</div>
                    </div>
                `;
            });
            companyList.innerHTML = html;
        }

        // Render jobs chart
        const jobsChart = document.getElementById('jobsChart');
        if (jobsChart) {
            const jobs = window.DevAtlasData.jobsByTech;
            const max = Math.max(...jobs.map(j => j.count));
            let html = '';
            jobs.forEach(job => {
                const percent = (job.count / max) * 100;
                html += `
                    <div class="h-bar-item">
                        <div class="h-bar-name">${job.name}</div>
                        <div class="h-bar-track">
                            <div class="h-bar-fill" style="width: 0%;" data-target="${percent}%"></div>
                        </div>
                        <div class="h-bar-value">${window.DevAtlasUtils.formatNumber(job.count)}</div>
                    </div>
                `;
            });
            jobsChart.innerHTML = html;

            setTimeout(() => {
                jobsChart.querySelectorAll('.h-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.target;
                });
            }, 100);
        }
    }
};
