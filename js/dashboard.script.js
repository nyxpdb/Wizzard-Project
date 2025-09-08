document.addEventListener('DOMContentLoaded', () => {

    // --- 1. GERENCIAMENTO DE TEMA (CLARO/ESCURO) ---
    const themeToggle = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme');

    if (currentTheme) {
        document.body.classList.add(currentTheme);
        if (currentTheme === 'light-theme') {
            themeToggle.checked = true;
        }
    }

    themeToggle.addEventListener('change', () => {
        document.body.classList.toggle('light-theme');
        let theme = 'dark-theme';
        if (document.body.classList.contains('light-theme')) {
            theme = 'light-theme';
        }
        localStorage.setItem('theme', theme);
    });


    // --- 2. NAVEGAÇÃO ATIVA DA SIDEBAR ---
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            navLinks.forEach(l => l.classList.remove('active'));
            e.currentTarget.classList.add('active');
            // Lógica para carregar conteúdo da página aqui...
        });
    });


    // --- 3. ANIMAÇÃO DE CONTAGEM DOS NÚMEROS (KPIs) ---
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 1500; // 1.5 segundos
        const stepTime = Math.abs(Math.floor(duration / target));

        let current = 0;
        const timer = setInterval(() => {
            current += Math.ceil(target / (duration / 16)); // Incremento mais suave
            if (current >= target) {
                clearInterval(timer);
                counter.innerText = target.toLocaleString('pt-BR'); // Formata o número final
            } else {
                counter.innerText = current.toLocaleString('pt-BR');
            }
        }, 16); // Aproximadamente 60fps
    });


    // --- 4. LÓGICA DO MENU DE AÇÕES DA TABELA (KEBAB MENU) ---
    document.addEventListener('click', (e) => {
        const isKebabButton = e.target.matches('.kebab-menu, .kebab-menu *');
        
        // Fecha todos os menus se clicar fora
        if (!isKebabButton) {
            document.querySelectorAll('.action-menu.open').forEach(menu => {
                menu.classList.remove('open');
            });
            return;
        }

        const currentMenu = e.target.closest('.action-cell').querySelector('.action-menu');
        
        // Fecha outros menus abertos antes de abrir o novo
        document.querySelectorAll('.action-menu.open').forEach(menu => {
            if (menu !== currentMenu) {
                menu.classList.remove('open');
            }
        });

        // Alterna o menu atual
        currentMenu.classList.toggle('open');
    });

    
    // --- 5. SIMULAÇÃO DE ESTADO VAZIO (EMPTY STATE) ---
    const hasData = true; // Mude para 'false' para testar o empty state
    const tableWrapper = document.getElementById('table-wrapper');
    const emptyStateDiv = document.querySelector('.empty-state');
    
    if (!hasData) {
        if(tableWrapper) tableWrapper.style.display = 'none';
        if(emptyStateDiv) emptyStateDiv.style.display = 'block';
    }