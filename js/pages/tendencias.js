window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.tendencias = {
    render: function() {
        return `
            <div class="page-content">
                <h1 class="page-title">Tendencias do mercado</h1>
                <p class="page-subtitle">O que esta crescendo, caindo e quais skills o mercado esta adotando agora</p>

                <div class="trends-section">
                    <h2 class="trends-section-title up">Em alta</h2>
                    <div class="trends-cards" id="trendsUp"></div>
                </div>

                <div class="trends-section">
                    <h2 class="trends-section-title down">Em queda</h2>
                    <div class="trends-cards" id="trendsDown"></div>
                </div>

                <div class="trends-section">
                    <h2 class="trends-section-title emerging">Emergentes para ficar de olho</h2>
                    <div class="trends-cards" id="trendsEmerging"></div>
                </div>

                <div class="card">
                    <h2 class="card-title">Skills mais demandados em vagas de emprego · ultimos 90 dias</h2>
                    <div class="skills-chart" id="skillsChart">
                        <!-- Chart injected -->
                    </div>
                </div>
            </div>
        `;
    },
    init: function() {
        if (!window.DevAtlasData) return;

        function renderCards(containerId, data, isUp, isEmerging) {
            const container = document.getElementById(containerId);
            if (!container) return;

            let html = '';
            data.forEach(item => {
                let valHtml = '';
                if (isEmerging) {
                    valHtml = `<div class="badge badge-emergente" style="margin-bottom:8px; display:inline-block;">emergente</div>`;
                } else {
                    valHtml = `<div class="trend-card-value ${isUp ? 'up' : 'down'}">${item.value}</div>`;
                }

                html += `
                    <div class="trend-card" ${item.id ? `onclick="window.DevAtlasNavigate('#tecnologia/${item.id}')"` : ''}>
                        <div class="trend-card-name">${item.name}</div>
                        ${valHtml}
                        <div class="trend-card-desc">${item.desc.replace('\n', '<br>')}</div>
                    </div>
                `;
            });
            container.innerHTML = html;
        }

        renderCards('trendsUp', window.DevAtlasData.trendsUp, true, false);
        renderCards('trendsDown', window.DevAtlasData.trendsDown, false, false);
        renderCards('trendsEmerging', window.DevAtlasData.emerging, true, true);

        // Skills chart
        const chart = document.getElementById('skillsChart');
        if (chart) {
            const skills = window.DevAtlasData.skillsDemand;
            let html = '';
            skills.forEach(s => {
                html += `
                    <div class="skills-bar-item">
                        <div class="skills-bar" style="height: 0%;" data-target="${s.value}%">
                            <div class="skills-bar-label">${s.value}%</div>
                        </div>
                        <div class="skills-bar-name">${s.name}</div>
                    </div>
                `;
            });
            chart.innerHTML = html;

            setTimeout(() => {
                chart.querySelectorAll('.skills-bar').forEach(bar => {
                    bar.style.height = bar.dataset.target;
                });
            }, 100);
        }
    }
};
