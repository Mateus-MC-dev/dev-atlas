window.DevAtlasPages = window.DevAtlasPages || {};

window._submitData = {
    company: { name: '', site: '', sector: '', size: 'Pequena', city: '', state: '' },
    techs: []
};

window.DevAtlasPages.submeter = {
    render: function(step) {
        step = step || '1';

        // Sucesso screen
        if (step === 'sucesso') {
            return `
                <div class="page-content">
                    <div class="success-screen">
                        <div class="success-icon">
                            <svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"></path></svg>
                        </div>
                        <h1 class="success-title">Stack enviada!</h1>
                        <p class="success-desc">Sua contribuicao ajuda a mapear o ecossistema tech brasileiro. Obrigado!</p>
                        
                        <div class="success-links">
                            <a href="#mapa" class="success-link">
                                <span style="color:var(--accent);">→</span> Ver sua empresa no mapa
                            </a>
                            <a href="#ranking" class="success-link">
                                <span style="color:var(--accent);">→</span> Explorar o ranking
                            </a>
                            <a href="#dashboard" class="success-link">
                                <span style="color:var(--accent);">→</span> Voltar ao inicio
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }

        const isStep1 = step === '1';
        const isStep2 = step === '2';
        const isStep3 = step === '3';

        // Stepper HTML
        const stepperHtml = `
            <div class="stepper">
                <div class="stepper-step">
                    <div class="stepper-circle ${isStep1 ? 'active' : 'done'}">${isStep1 ? '1' : '✓'}</div>
                    <div class="stepper-label ${isStep1 ? 'active' : 'done'}">Dados da empresa</div>
                </div>
                <div class="stepper-line ${isStep2 || isStep3 ? 'done' : ''}"></div>
                <div class="stepper-step">
                    <div class="stepper-circle ${isStep2 ? 'active' : (isStep3 ? 'done' : '')}">${isStep3 ? '✓' : '2'}</div>
                    <div class="stepper-label ${isStep2 ? 'active' : (isStep3 ? 'done' : '')}">Tecnologias</div>
                </div>
                <div class="stepper-line ${isStep3 ? 'done' : ''}"></div>
                <div class="stepper-step">
                    <div class="stepper-circle ${isStep3 ? 'active' : ''}">3</div>
                    <div class="stepper-label ${isStep3 ? 'active' : ''}">Confirmacao</div>
                </div>
            </div>
        `;

        if (isStep1) {
            return `
                <div class="page-content">
                    ${stepperHtml}
                    <h1 class="page-title">Dados da empresa</h1>
                    <p class="page-subtitle">Preencha as informacoes basicas da sua empresa</p>

                    <div class="submit-layout">
                        <div class="submit-form-card">
                            <form id="formStep1">
                                <div class="form-group">
                                    <label class="form-label">Nome da empresa</label>
                                    <input type="text" id="inpName" class="form-input" placeholder="Ex: Nubank, iFood, Stone..." required value="${window._submitData.company.name}">
                                </div>
                                <div class="form-group">
                                    <label class="form-label">Site da empresa</label>
                                    <input type="url" id="inpSite" class="form-input" placeholder="https://suaempresa.com.br" value="${window._submitData.company.site}">
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label class="form-label">Setor / Vertical</label>
                                        <input type="text" id="inpSector" class="form-input" placeholder="Ex: Fintech, Healthtech..." required value="${window._submitData.company.sector}">
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Porte da empresa</label>
                                        <input type="text" class="form-input" placeholder="Startup · PME · Enterprise" disabled>
                                    </div>
                                </div>
                                <div class="form-row">
                                    <div class="form-group">
                                        <label class="form-label">Cidade</label>
                                        <input type="text" id="inpCity" class="form-input" placeholder="Ex: Sao Paulo" required value="${window._submitData.company.city}">
                                    </div>
                                    <div class="form-group">
                                        <label class="form-label">Estado</label>
                                        <select id="inpState" class="form-input" required>
                                            <option value="">Selecione...</option>
                                            <option value="SP" ${window._submitData.company.state==='SP'?'selected':''}>SP</option>
                                            <option value="RJ" ${window._submitData.company.state==='RJ'?'selected':''}>RJ</option>
                                            <option value="MG" ${window._submitData.company.state==='MG'?'selected':''}>MG</option>
                                            <option value="RS" ${window._submitData.company.state==='RS'?'selected':''}>RS</option>
                                            <option value="PR" ${window._submitData.company.state==='PR'?'selected':''}>PR</option>
                                        </select>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <label class="form-label">Numero de desenvolvedores</label>
                                    <div class="size-grid">
                                        <div class="size-option ${window._submitData.company.size==='Micro'?'selected':''}" data-size="Micro">
                                            <div class="size-option-value">1-10</div>
                                            <div class="size-option-label">Micro</div>
                                        </div>
                                        <div class="size-option ${window._submitData.company.size==='Pequena'?'selected':''}" data-size="Pequena">
                                            <div class="size-option-value">11-50</div>
                                            <div class="size-option-label">Pequena</div>
                                        </div>
                                        <div class="size-option ${window._submitData.company.size==='Media'?'selected':''}" data-size="Media">
                                            <div class="size-option-value">51-200</div>
                                            <div class="size-option-label">Media</div>
                                        </div>
                                        <div class="size-option ${window._submitData.company.size==='Grande'?'selected':''}" data-size="Grande">
                                            <div class="size-option-value">200+</div>
                                            <div class="size-option-label">Grande</div>
                                        </div>
                                    </div>
                                </div>

                                <button type="submit" class="btn-primary" style="margin-top: 20px;">Proximo: Selecionar tecnologias →</button>
                            </form>
                        </div>
                        <div class="submit-sidebar">
                            <div class="card">
                                <h3 class="submit-sidebar-title">Por que contribuir?</h3>
                                <div class="submit-sidebar-item">Sua empresa aparece no mapa BR</div>
                                <div class="submit-sidebar-item">Devs encontram empresas com sua stack</div>
                                <div class="submit-sidebar-item">Dados anonimos — so tecnologias</div>
                                <div class="submit-sidebar-item">Leva menos de 2 minutos</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }

        if (isStep2) {
            return `
                <div class="page-content">
                    ${stepperHtml}
                    <h1 class="page-title">Selecione as tecnologias</h1>
                    <p class="page-subtitle">Marque tudo que sua empresa usa em producao</p>

                    <div class="submit-form-card" style="padding: 24px;">
                        <div class="search-input-wrap">
                            <span class="search-icon">🔍</span>
                            <input type="text" class="search-input" placeholder="Buscar tecnologia...">
                        </div>

                        <div class="filter-tabs" id="techFilters">
                            <button class="filter-tab active" data-cat="Linguagens">Linguagens</button>
                            <button class="filter-tab" data-cat="Frameworks">Frameworks</button>
                            <button class="filter-tab" data-cat="Bancos de dados">Bancos de dados</button>
                            <button class="filter-tab" data-cat="Mobile">Mobile</button>
                        </div>

                        <div class="tech-grid" id="techGrid">
                            <!-- Injected -->
                        </div>

                        <div class="selected-count" id="selectedCount">${window._submitData.techs.length} tecnologias selecionadas</div>

                        <button id="btnStep2" class="btn-primary" style="margin-top: 16px;">Proximo: Confirmar e enviar →</button>
                    </div>
                </div>
            `;
        }

        if (isStep3) {
            let tagsHtml = '';
            window._submitData.techs.forEach(t => {
                tagsHtml += `<span class="stack-tag">${t}</span>`;
            });

            const c = window._submitData.company;

            return `
                <div class="page-content">
                    ${stepperHtml}
                    <h1 class="page-title">Confirme sua submissao</h1>
                    <p class="page-subtitle">Revise os dados antes de enviar para o DevAtlas</p>

                    <div class="submit-layout centered">
                        <div class="submit-form-card" style="padding: 0; overflow: hidden;">
                            <div class="section-label" style="padding: 20px 24px 0;">Resumo da empresa</div>
                            <table class="review-table" style="margin: 0 24px 24px; width: calc(100% - 48px);">
                                <div class="review-table-row" style="padding: 14px 24px; border-bottom: 1px solid var(--border-subtle);">
                                    <div class="review-table-label">Nome</div>
                                    <div class="review-table-value">${c.name || 'N/A'}</div>
                                </div>
                                <div class="review-table-row" style="padding: 14px 24px; border-bottom: 1px solid var(--border-subtle);">
                                    <div class="review-table-label">Site</div>
                                    <div class="review-table-value">${c.site || 'N/A'}</div>
                                </div>
                                <div class="review-table-row" style="padding: 14px 24px; border-bottom: 1px solid var(--border-subtle);">
                                    <div class="review-table-label">Setor</div>
                                    <div class="review-table-value">${c.sector || 'N/A'}</div>
                                </div>
                                <div class="review-table-row" style="padding: 14px 24px; border-bottom: 1px solid var(--border-subtle);">
                                    <div class="review-table-label">Cidade</div>
                                    <div class="review-table-value">${c.city || 'N/A'}, ${c.state || 'N/A'}</div>
                                </div>
                                <div class="review-table-row" style="padding: 14px 24px; border-bottom: 1px solid var(--border-subtle);">
                                    <div class="review-table-label">Porte</div>
                                    <div class="review-table-value">${c.size || 'N/A'}</div>
                                </div>
                            </table>

                            <div class="section-label" style="padding: 0 24px;">Tecnologias selecionadas</div>
                            <div class="stack-tags" style="padding: 0 24px 24px;">
                                ${tagsHtml || '<span style="color:var(--text-muted)">Nenhuma selecionada</span>'}
                            </div>

                            <div style="padding: 0 24px 24px;">
                                <div class="checkbox-wrap" id="confirmCheck">
                                    <div class="checkbox-box"></div>
                                    <div class="checkbox-label">Confirmo que as informacoes sao verdadeiras e autorizo a publicacao</div>
                                </div>
                                
                                <button id="btnSubmitFinal" class="btn-primary" style="opacity:0.5; pointer-events:none;">Enviar stack para o DevAtlas →</button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        }
    },
    init: function(step) {
        step = step || '1';

        if (step === '1') {
            const form = document.getElementById('formStep1');
            const sizes = document.querySelectorAll('.size-option');
            
            sizes.forEach(s => {
                s.addEventListener('click', () => {
                    sizes.forEach(x => x.classList.remove('selected'));
                    s.classList.add('selected');
                    window._submitData.company.size = s.dataset.size;
                });
            });

            if (form) {
                form.addEventListener('submit', (e) => {
                    e.preventDefault();
                    window._submitData.company.name = document.getElementById('inpName').value;
                    window._submitData.company.site = document.getElementById('inpSite').value;
                    window._submitData.company.sector = document.getElementById('inpSector').value;
                    window._submitData.company.city = document.getElementById('inpCity').value;
                    window._submitData.company.state = document.getElementById('inpState').value;
                    window.DevAtlasNavigate('#submeter/2');
                });
            }
        }

        if (step === '2') {
            if (!window.DevAtlasData) return;
            const grid = document.getElementById('techGrid');
            const filters = document.querySelectorAll('#techFilters .filter-tab');
            const count = document.getElementById('selectedCount');
            const btnNext = document.getElementById('btnStep2');

            function renderTechs(cat) {
                const techs = window.DevAtlasData.techOptions[cat] || [];
                let html = '';
                techs.forEach(t => {
                    const isSel = window._submitData.techs.includes(t);
                    html += `
                        <div class="tech-chip ${isSel ? 'selected' : ''}" data-name="${t}">
                            ${t}
                            <div class="tech-chip-check">
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="color:var(--bg-dark);"><path d="M20 6L9 17l-5-5"></path></svg>
                            </div>
                        </div>
                    `;
                });
                grid.innerHTML = html;

                grid.querySelectorAll('.tech-chip').forEach(chip => {
                    chip.addEventListener('click', () => {
                        const name = chip.dataset.name;
                        const idx = window._submitData.techs.indexOf(name);
                        if (idx > -1) {
                            window._submitData.techs.splice(idx, 1);
                            chip.classList.remove('selected');
                        } else {
                            window._submitData.techs.push(name);
                            chip.classList.add('selected');
                        }
                        count.textContent = `${window._submitData.techs.length} tecnologias selecionadas`;
                    });
                });
            }

            renderTechs('Linguagens');

            filters.forEach(btn => {
                btn.addEventListener('click', (e) => {
                    filters.forEach(f => f.classList.remove('active'));
                    e.target.classList.add('active');
                    renderTechs(e.target.dataset.cat);
                });
            });

            btnNext.addEventListener('click', () => {
                window.DevAtlasNavigate('#submeter/3');
            });
        }

        if (step === '3') {
            const check = document.getElementById('confirmCheck');
            const btn = document.getElementById('btnSubmitFinal');
            let checked = false;

            if (check && btn) {
                check.addEventListener('click', () => {
                    checked = !checked;
                    if (checked) {
                        check.querySelector('.checkbox-box').classList.add('checked');
                        btn.style.opacity = '1';
                        btn.style.pointerEvents = 'auto';
                    } else {
                        check.querySelector('.checkbox-box').classList.remove('checked');
                        btn.style.opacity = '0.5';
                        btn.style.pointerEvents = 'none';
                    }
                });

                btn.addEventListener('click', () => {
                    // Limpar form após envio mockado
                    window._submitData = { company: { size: 'Pequena' }, techs: [] };
                    window.DevAtlasNavigate('#submeter/sucesso');
                });
            }
        }
    }
};
