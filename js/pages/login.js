window.DevAtlasPages = window.DevAtlasPages || {};

window.DevAtlasPages.login = {
    render: function() {
        return `
            <div class="login-page">
                <div class="login-left">
                    <div class="login-logo">
                        <img src="assets/logo.svg" alt="DevAtlas Logo">
                        <div>
                            <span class="login-logo-text">DevAtlas</span>
                            <span class="login-logo-sub">Tech ecosystem · BR</span>
                        </div>
                    </div>
                    <h1 class="login-headline">O mapa do ecossistema tech brasileiro.<br><span class="accent">Dados reais da comunidade.</span></h1>
                    <p class="login-desc">Descubra quais tecnologias dominam cada estado, setor e porte de empresa no Brasil.</p>
                    
                    <div class="login-stats">
                        <div class="login-stat">
                            <div class="login-stat-value">4.217</div>
                            <div class="login-stat-label">Empresas</div>
                        </div>
                        <div class="login-stat">
                            <div class="login-stat-value">631</div>
                            <div class="login-stat-label">Tecnologias</div>
                        </div>
                        <div class="login-stat">
                            <div class="login-stat-value">26</div>
                            <div class="login-stat-label">Estados</div>
                        </div>
                    </div>
                    
                    <p class="login-testimonial">"Finalmente um site para ver as linguagens e os frameworks mais usados no Brasil."</p>
                    <p class="login-testimonial-author">Mateus Mott Covre · Dev Sênior · São Paulo</p>
                </div>
                <div class="login-right">
                    <div class="login-form-container">
                        <h2 class="login-form-title">Bem-vindo de volta</h2>
                        <p class="login-form-subtitle">Entre na sua conta DevAtlas</p>
                        
                        <button class="social-btn">Entrar com Google</button>
                        <button class="social-btn">Entrar com GitHub</button>
                        
                        <div class="login-divider">ou entre com e-mail</div>
                        
                        <form class="login-form" id="loginForm">
                            <div class="form-group">
                                <label class="form-label">E-mail</label>
                                <input type="email" class="form-input" placeholder="seu@email.com" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Senha</label>
                                <input type="password" class="form-input" placeholder="••••••••" required>
                            </div>
                            <button type="submit" class="btn-primary">Entrar</button>
                        </form>
                        
                        <div class="login-links">
                            <span>Nao tem conta?</span> <a href="#submeter/1">Cadastrar empresa</a> <a href="#" style="margin-left:16px;">Esqueceu a senha?</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    },
    init: function() {
        const form = document.getElementById('loginForm');
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                window.DevAtlasNavigate('#dashboard');
            });
        }
        
        const socialBtns = document.querySelectorAll('.social-btn');
        socialBtns.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                window.DevAtlasNavigate('#dashboard');
            });
        });
    }
};
