/* ============================================================
   DevAtlas — Mock Data
   ============================================================ */
window.DevAtlasData = (() => {

    // ---- Technologies ----
    const technologies = [
        { id: 'python', name: 'Python', category: 'Linguagem', adoption: 68, companies: 2862, growth: 12, rank: 1, trend: 'estavel', history: [38, 42, 48, 52, 58, 64, 68] },
        { id: 'javascript', name: 'JavaScript', category: 'Linguagem', adoption: 65, companies: 2730, growth: 8, rank: 2, trend: 'estavel', history: [45, 48, 52, 55, 59, 62, 65] },
        { id: 'java', name: 'Java', category: 'Linguagem', adoption: 54, companies: 2268, growth: 3, rank: 3, trend: 'estavel', history: [52, 53, 53, 54, 54, 54, 54] },
        { id: 'typescript', name: 'TypeScript', category: 'Linguagem', adoption: 48, companies: 2014, growth: 31, rank: 4, trend: 'em alta', history: [12, 18, 25, 32, 38, 44, 48] },
        { id: 'react', name: 'React', category: 'Framework', adoption: 44, companies: 1848, growth: 18, rank: 5, trend: 'crescendo', history: [18, 24, 30, 34, 38, 42, 44] },
        { id: 'nodejs', name: 'Node.js', category: 'Framework', adoption: 41, companies: 1722, growth: 14, rank: 6, trend: 'crescendo', history: [20, 24, 28, 32, 36, 39, 41] },
        { id: 'postgresql', name: 'PostgreSQL', category: 'Banco de dados', adoption: 38, companies: 1596, growth: 22, rank: 7, trend: 'crescendo', history: [15, 19, 24, 28, 32, 36, 38] },
        { id: 'go', name: 'Go', category: 'Linguagem', adoption: 29, companies: 1218, growth: 41, rank: 10, trend: 'em alta', history: [5, 8, 12, 16, 20, 25, 29] },
        { id: 'rust', name: 'Rust', category: 'Linguagem', adoption: 14, companies: 588, growth: 41, rank: 11, trend: 'em alta', history: [1, 2, 4, 6, 8, 11, 14] },
        { id: 'kotlin', name: 'Kotlin', category: 'Linguagem', adoption: 22, companies: 924, growth: 27, rank: 12, trend: 'crescendo', history: [3, 6, 10, 14, 17, 20, 22] },
        { id: 'csharp', name: 'C#', category: 'Linguagem', adoption: 26, companies: 1092, growth: 5, rank: 13, trend: 'estavel', history: [22, 23, 24, 24, 25, 26, 26] },
        { id: 'php', name: 'PHP', category: 'Linguagem', adoption: 21, companies: 882, growth: -8, rank: 14, trend: 'em queda', history: [35, 33, 30, 28, 25, 23, 21] },
        { id: 'ruby', name: 'Ruby', category: 'Linguagem', adoption: 12, companies: 504, growth: -5, rank: 15, trend: 'em queda', history: [20, 18, 16, 15, 14, 13, 12] },
        { id: 'swift', name: 'Swift', category: 'Linguagem', adoption: 11, companies: 462, growth: 8, rank: 16, trend: 'estavel', history: [5, 6, 7, 8, 9, 10, 11] },
        { id: 'nextjs', name: 'Next.js', category: 'Framework', adoption: 28, companies: 1176, growth: 38, rank: 17, trend: 'em alta', history: [3, 6, 10, 15, 20, 24, 28] },
        { id: 'fastapi', name: 'FastAPI', category: 'Framework', adoption: 19, companies: 798, growth: 24, rank: 18, trend: 'crescendo', history: [1, 3, 6, 10, 14, 17, 19] },
        { id: 'scala', name: 'Scala', category: 'Linguagem', adoption: 8, companies: 336, growth: -3, rank: 20, trend: 'estavel', history: [10, 10, 9, 9, 9, 8, 8] },
        { id: 'angular', name: 'Angular', category: 'Framework', adoption: 20, companies: 840, growth: -14, rank: 21, trend: 'em queda', history: [30, 28, 26, 24, 22, 21, 20] },
        { id: 'vue', name: 'Vue 3', category: 'Framework', adoption: 18, companies: 756, growth: -8, rank: 22, trend: 'em queda', history: [22, 22, 21, 20, 19, 18, 18] },
        { id: 'mysql', name: 'MySQL', category: 'Banco de dados', adoption: 30, companies: 1260, growth: -2, rank: 23, trend: 'estavel', history: [35, 34, 33, 32, 31, 30, 30] },
        { id: 'mongodb', name: 'MongoDB', category: 'Banco de dados', adoption: 22, companies: 924, growth: 10, rank: 24, trend: 'crescendo', history: [10, 13, 15, 17, 19, 21, 22] },
        { id: 'redis', name: 'Redis', category: 'Banco de dados', adoption: 20, companies: 840, growth: 15, rank: 25, trend: 'crescendo', history: [8, 10, 12, 14, 16, 18, 20] },
        { id: 'jquery', name: 'jQuery', category: 'Framework', adoption: 10, companies: 420, growth: -28, rank: 29, trend: 'em queda', history: [40, 35, 28, 22, 16, 12, 10] },
        { id: 'phppuro', name: 'PHP Puro', category: 'Framework', adoption: 6, companies: 252, growth: -22, rank: 30, trend: 'em queda', history: [20, 18, 14, 12, 10, 8, 6] },
        { id: 'bun', name: 'Bun', category: 'Framework', adoption: 5, companies: 210, growth: 19, rank: 31, trend: 'em alta', history: [0, 0, 0, 1, 2, 3, 5] },
        { id: 'sql', name: 'SQL', category: 'Linguagem', adoption: 52, companies: 2184, growth: 5, rank: 32, trend: 'estavel', history: [45, 47, 48, 49, 50, 51, 52] },
    ];

    // ---- Sectors ----
    const sectors = [
        { name: 'Fintechs', key: 'fintech' },
        { name: 'E-commerce', key: 'ecommerce' },
        { name: 'Healthtech', key: 'healthtech' },
        { name: 'Edtech', key: 'edtech' },
        { name: 'Agritech', key: 'agritech' },
        { name: 'Logistica', key: 'logistica' },
    ];

    // Adoption by sector for top techs
    const sectorAdoption = {
        python: { fintech: 84, ecommerce: 76, healthtech: 71, edtech: 68, agritech: 55, logistica: 49 },
        javascript: { fintech: 78, ecommerce: 85, healthtech: 65, edtech: 72, agritech: 48, logistica: 52 },
        typescript: { fintech: 72, ecommerce: 68, healthtech: 55, edtech: 58, agritech: 30, logistica: 38 },
        java: { fintech: 65, ecommerce: 58, healthtech: 50, edtech: 45, agritech: 40, logistica: 55 },
        react: { fintech: 70, ecommerce: 75, healthtech: 60, edtech: 65, agritech: 35, logistica: 42 },
        go: { fintech: 45, ecommerce: 38, healthtech: 28, edtech: 20, agritech: 15, logistica: 22 },
    };

    // ---- States ----
    const states = [
        { id: 'sp', name: 'Sao Paulo', abbr: 'SP', companies: 912, techs: 214, jobs: 3841, devs: '148k', topTechs: ['Python', 'JavaScript', 'TypeScript'], rank: 1 },
        { id: 'rj', name: 'Rio de Janeiro', abbr: 'RJ', companies: 486, techs: 168, jobs: 1920, devs: '72k', topTechs: ['JavaScript', 'Python', 'Java'], rank: 2 },
        { id: 'mg', name: 'Minas Gerais', abbr: 'MG', companies: 312, techs: 142, jobs: 1240, devs: '48k', topTechs: ['Java', 'Python', 'React'], rank: 3 },
        { id: 'rs', name: 'Rio Grande do Sul', abbr: 'RS', companies: 245, techs: 121, jobs: 980, devs: '38k', topTechs: ['Python', 'Java', 'C#'], rank: 4 },
        { id: 'pr', name: 'Parana', abbr: 'PR', companies: 218, techs: 108, jobs: 870, devs: '34k', topTechs: ['Java', 'Python', 'PHP'], rank: 5 },
        { id: 'sc', name: 'Santa Catarina', abbr: 'SC', companies: 195, techs: 98, jobs: 780, devs: '30k', topTechs: ['Python', 'React', 'TypeScript'], rank: 6 },
        { id: 'ba', name: 'Bahia', abbr: 'BA', companies: 142, techs: 86, jobs: 568, devs: '22k', topTechs: ['Java', 'Python', 'JavaScript'], rank: 7 },
        { id: 'df', name: 'Distrito Federal', abbr: 'DF', companies: 168, techs: 94, jobs: 672, devs: '26k', topTechs: ['Java', 'Python', 'Go'], rank: 8 },
        { id: 'pe', name: 'Pernambuco', abbr: 'PE', companies: 125, techs: 78, jobs: 500, devs: '19k', topTechs: ['JavaScript', 'Python', 'React'], rank: 9 },
        { id: 'ce', name: 'Ceara', abbr: 'CE', companies: 98, techs: 72, jobs: 392, devs: '15k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 10 },
        { id: 'go', name: 'Goias', abbr: 'GO', companies: 86, techs: 65, jobs: 344, devs: '13k', topTechs: ['Java', 'Python', 'PHP'], rank: 11 },
        { id: 'pa', name: 'Para', abbr: 'PA', companies: 52, techs: 45, jobs: 208, devs: '8k', topTechs: ['Python', 'JavaScript', 'PHP'], rank: 12 },
        { id: 'am', name: 'Amazonas', abbr: 'AM', companies: 45, techs: 38, jobs: 180, devs: '7k', topTechs: ['Java', 'Python', 'JavaScript'], rank: 13 },
        { id: 'mt', name: 'Mato Grosso', abbr: 'MT', companies: 38, techs: 32, jobs: 152, devs: '6k', topTechs: ['Python', 'Java', 'PHP'], rank: 14 },
        { id: 'es', name: 'Espirito Santo', abbr: 'ES', companies: 65, techs: 52, jobs: 260, devs: '10k', topTechs: ['JavaScript', 'Python', 'Java'], rank: 15 },
        { id: 'ms', name: 'Mato Grosso do Sul', abbr: 'MS', companies: 32, techs: 28, jobs: 128, devs: '5k', topTechs: ['Java', 'Python', 'PHP'], rank: 16 },
        { id: 'ma', name: 'Maranhao', abbr: 'MA', companies: 28, techs: 25, jobs: 112, devs: '4k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 17 },
        { id: 'rn', name: 'Rio Grande do Norte', abbr: 'RN', companies: 42, techs: 35, jobs: 168, devs: '6k', topTechs: ['Python', 'JavaScript', 'React'], rank: 18 },
        { id: 'pb', name: 'Paraiba', abbr: 'PB', companies: 38, techs: 30, jobs: 152, devs: '6k', topTechs: ['Python', 'Java', 'JavaScript'], rank: 19 },
        { id: 'al', name: 'Alagoas', abbr: 'AL', companies: 22, techs: 20, jobs: 88, devs: '3k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 20 },
        { id: 'se', name: 'Sergipe', abbr: 'SE', companies: 18, techs: 18, jobs: 72, devs: '3k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 21 },
        { id: 'pi', name: 'Piaui', abbr: 'PI', companies: 15, techs: 15, jobs: 60, devs: '2k', topTechs: ['Python', 'JavaScript', 'PHP'], rank: 22 },
        { id: 'to', name: 'Tocantins', abbr: 'TO', companies: 12, techs: 12, jobs: 48, devs: '2k', topTechs: ['Python', 'Java', 'PHP'], rank: 23 },
        { id: 'ac', name: 'Acre', abbr: 'AC', companies: 8, techs: 10, jobs: 32, devs: '1k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 24 },
        { id: 'ro', name: 'Rondonia', abbr: 'RO', companies: 10, techs: 10, jobs: 40, devs: '2k', topTechs: ['Python', 'Java', 'PHP'], rank: 25 },
        { id: 'ap', name: 'Amapa', abbr: 'AP', companies: 6, techs: 8, jobs: 24, devs: '1k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 26 },
        { id: 'rr', name: 'Roraima', abbr: 'RR', companies: 5, techs: 8, jobs: 20, devs: '1k', topTechs: ['Python', 'JavaScript', 'Java'], rank: 27 },
    ];

    // ---- Companies ----
    const companies = {
        sp: [
            { name: 'Nubank', techs: 'Python · Kotlin · Clojure', sector: 'Fintech' },
            { name: 'iFood', techs: 'Java · Kotlin · React', sector: 'Foodtech' },
            { name: 'Creditas', techs: 'Python · TypeScript · AWS', sector: 'Fintech' },
            { name: 'Vtex', techs: 'TypeScript · React · Go', sector: 'E-commerce' },
            { name: 'Loggi', techs: 'Python · React · PostgreSQL', sector: 'Logistica' },
        ],
        rj: [
            { name: 'Stone', techs: 'C# · .NET · AWS', sector: 'Fintech' },
            { name: 'Globo', techs: 'Python · React · Go', sector: 'Media' },
            { name: 'Pier', techs: 'TypeScript · React · Node.js', sector: 'Insurtech' },
        ],
        mg: [
            { name: 'Hotmart', techs: 'Java · React · AWS', sector: 'Edtech' },
            { name: 'Rock Content', techs: 'Ruby · React · PostgreSQL', sector: 'Marketing' },
            { name: 'Sympla', techs: 'Python · React · Docker', sector: 'Eventos' },
        ],
    };

    // ---- Jobs by tech ----
    const jobsByTech = [
        { name: 'Python', count: 1240 },
        { name: 'JavaScript', count: 980 },
        { name: 'Java', count: 760 },
        { name: 'TypeScript', count: 620 },
        { name: 'React', count: 540 },
    ];

    // ---- Trends ----
    const trendsUp = [
        { name: 'Rust', value: '+41%', desc: 'Sistemas e WebAssembly' },
        { name: 'Next.js', value: '+38%', desc: 'Full-stack React, SSR' },
        { name: 'Kotlin', value: '+27%', desc: 'Android e backend JVM' },
        { name: 'FastAPI', value: '+24%', desc: 'APIs Python modernas' },
        { name: 'Bun', value: '+19%', desc: 'Runtime JS alternativo' },
    ];

    const trendsDown = [
        { name: 'jQuery', value: '-28%', desc: 'Substituido por React/Vue' },
        { name: 'PHP Puro', value: '-22%', desc: 'Migracao para frameworks' },
        { name: 'Angular', value: '-14%', desc: 'React e Vue dominando' },
    ];

    const emerging = [
        { name: 'Zig', desc: 'Linguagem de sistemas\nCrescimento fora do radar' },
        { name: 'Gleam', desc: 'Linguagem funcional\nPara sistemas tolerantes a falhas' },
        { name: 'Elixir', desc: 'Forte em Sao Paulo\nFintechs adotando' },
        { name: 'Deno 2', desc: 'Runtime JS moderno\nAlternativa madura ao Node.js' },
    ];

    const skillsDemand = [
        { name: 'Python', value: 81 },
        { name: 'React', value: 76 },
        { name: 'TypeScript', value: 72 },
        { name: 'Java', value: 65 },
        { name: 'SQL', value: 62 },
        { name: 'Node.js', value: 54 },
        { name: 'FastAPI', value: 54 },
        { name: 'Go', value: 44 },
    ];

    // ---- Reviews ----
    const reviews = {
        python: [
            { author: 'Rafael M.', city: 'Sao Paulo', text: 'Python e padrao na fintech. Forte em backend, data e ML.' },
            { author: 'Ana C.', city: 'Belo Horizonte', text: 'Migrei de Java para Python. Mercado aquecido para Django.' },
            { author: 'Lucas T.', city: 'Porto Alegre', text: 'Python domina ciencia de dados no sul. Startups de agtech.' },
        ],
        javascript: [
            { author: 'Marina S.', city: 'Rio de Janeiro', text: 'JavaScript e universal. Full-stack com Node.js e React.' },
            { author: 'Pedro H.', city: 'Florianopolis', text: 'Todo projeto web usa JS. TypeScript crescendo rapido.' },
            { author: 'Julia R.', city: 'Curitiba', text: 'Mercado saturado mas sempre com demanda. Foco em React.' },
        ],
    };

    // ---- Map positions (simplified treemap for CSS) ----
    const mapPositions = {
        am: { x: 8, y: 22, w: 16, h: 18 },
        pa: { x: 26, y: 12, w: 14, h: 14 },
        mt: { x: 16, y: 38, w: 14, h: 16 },
        go: { x: 28, y: 46, w: 8, h: 8 },
        df: { x: 30, y: 50, w: 5, h: 5 },
        mg: { x: 34, y: 52, w: 12, h: 10 },
        sp: { x: 30, y: 62, w: 12, h: 10 },
        pr: { x: 26, y: 72, w: 10, h: 8 },
        sc: { x: 28, y: 80, w: 8, h: 6 },
        rs: { x: 24, y: 86, w: 12, h: 8 },
        rj: { x: 42, y: 64, w: 8, h: 8 },
        ba: { x: 46, y: 42, w: 14, h: 16 },
        ce: { x: 50, y: 16, w: 10, h: 10 },
        pe: { x: 56, y: 28, w: 8, h: 6 },
        ma: { x: 32, y: 8, w: 10, h: 8 },
        es: { x: 48, y: 58, w: 6, h: 6 },
    };

    // ---- Stack tech options ----
    const techOptions = {
        Linguagens: ['Python', 'JavaScript', 'TypeScript', 'Java', 'Go', 'Rust', 'C#', 'PHP', 'Ruby', 'Kotlin', 'Swift', 'Scala'],
        Frameworks: ['React', 'Next.js', 'Vue 3', 'Angular', 'Node.js', 'FastAPI', 'Django', 'Spring Boot', 'Express', 'NestJS'],
        'Bancos de dados': ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB', 'SQLite', 'Cassandra', 'ElasticSearch'],
        Mobile: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Expo'],
    };

    // ---- Utility ----
    function getTechById(id) {
        return technologies.find(t => t.id === id);
    }

    function getStateById(id) {
        return states.find(s => s.id === id);
    }

    function getTechsByCategory(cat) {
        if (cat === 'Todas') return technologies;
        return technologies.filter(t => t.category === cat);
    }

    function getCompanies(stateId) {
        return companies[stateId] || [
            { name: 'TechCo Local', techs: 'Python · JavaScript · React', sector: 'Tech' },
            { name: 'DataSoft', techs: 'Java · Spring · PostgreSQL', sector: 'Software' },
        ];
    }

    function getSectorAdoption(techId) {
        return sectorAdoption[techId] || {
            fintech: Math.floor(Math.random() * 40) + 30,
            ecommerce: Math.floor(Math.random() * 40) + 25,
            healthtech: Math.floor(Math.random() * 40) + 20,
            edtech: Math.floor(Math.random() * 30) + 20,
            agritech: Math.floor(Math.random() * 30) + 15,
            logistica: Math.floor(Math.random() * 30) + 15,
        };
    }

    function getReviews(techId) {
        return reviews[techId] || [
            { author: 'Dev A.', city: 'Sao Paulo', text: 'Tecnologia confiavel e com bom ecossistema.' },
            { author: 'Dev B.', city: 'Rio de Janeiro', text: 'Usado em varios projetos. Comunidade ativa.' },
            { author: 'Dev C.', city: 'Curitiba', text: 'Boa opcao para projetos modernos.' },
        ];
    }

    return {
        technologies,
        states,
        companies,
        sectors,
        sectorAdoption,
        jobsByTech,
        trendsUp,
        trendsDown,
        emerging,
        skillsDemand,
        reviews,
        mapPositions,
        techOptions,
        getTechById,
        getStateById,
        getTechsByCategory,
        getCompanies,
        getSectorAdoption,
        getReviews,
    };

})();
