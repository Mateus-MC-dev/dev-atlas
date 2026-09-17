DevAtlas 🗺️

O mapa do ecossistema tech brasileiro. Descubra quais tecnologias dominam cada estado, setor e porte de empresa no Brasil.

Sobre o projeto

DevAtlas é uma aplicação web multi-página que reúne dados sobre stacks de tecnologia usadas por empresas brasileiras, permitindo visualizar, comparar e explorar tendências do mercado de TI no Brasil por região, setor e porte de empresa.

O projeto foi reconstruído do zero como uma aplicação web multi-página implantável, desenvolvido originalmente para uma apresentação acadêmica na Unifran.

Funcionalidades
Mapa — visualização geográfica das tecnologias predominantes em cada estado
Ranking — comparação das stacks e tecnologias mais utilizadas
Comparar — comparação lado a lado entre tecnologias ou regiões
Tendências — evolução do uso de tecnologias ao longo do tempo
Submeter Stack — envio de novas stacks para alimentar a base de dados
Login/Dashboard — área autenticada do usuário
Tecnologias utilizadas
HTML5 e CSS3
JavaScript (Vanilla JS, arquitetura orientada a páginas)
Google Fonts (Inter)
Estrutura do projeto
dev-atlas/
├── assets/              # Imagens, ícones e logo
├── css/
│   └── style.css        # Estilos globais
├── js/
│   ├── data.js           # Dados/base de tecnologias
│   ├── app.js             # Roteamento e inicialização da aplicação
│   └── pages/
│       ├── login.js
│       ├── dashboard.js
│       ├── mapa.js
│       ├── ranking.js
│       ├── tecnologia.js
│       ├── comparar.js
│       ├── tendencias.js
│       └── submeter.js
└── index.html            # Ponto de entrada da aplicação
Como rodar localmente

Como é uma aplicação estática (HTML/CSS/JS puro), não há dependências para instalar. Basta:

bash
git clone https://github.com/omateusmott/dev-atlas.git
cd dev-atlas

E então abrir o index.html no navegador, ou servir a pasta com um servidor local, por exemplo:

bash
npx serve .
Status

Projeto em desenvolvimento ativo.

Autor

Desenvolvido por Mateus Mott.
