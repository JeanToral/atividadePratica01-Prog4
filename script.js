// Aguardar carregamento completo da página
document.addEventListener('DOMContentLoaded', function() {
    
    // === FUNCIONALIDADE 1: BOTÃO DE SAUDAÇÃO COM ALERT ===
    const welcomeBtn = document.getElementById('welcomeBtn');
    welcomeBtn.addEventListener('click', function() {
        alert('Olá! Bem-vindo ao meu portfólio! Obrigado por visitar minha página. 🚀');
    });

    // === FUNCIONALIDADE 2: MOSTRAR/OCULTAR SEÇÃO DE PROJETOS ===
    const toggleProjectsBtn = document.getElementById('toggleProjectsBtn');
    const projectsContent = document.getElementById('projectsContent');
    
    toggleProjectsBtn.addEventListener('click', function() {
        if (projectsContent.style.display === 'none') {
            projectsContent.style.display = 'grid';
            toggleProjectsBtn.textContent = 'Ocultar Projetos';
        } else {
            projectsContent.style.display = 'none';
            toggleProjectsBtn.textContent = 'Mostrar Projetos';
        }
    });

    // === FUNCIONALIDADE 3: ALTERAÇÃO DINÂMICA DE CONTEÚDO ===
    const heroDescription = document.getElementById('heroDescription');
    const originalText = heroDescription.textContent;
    
    // Alterar texto após 3 segundos
    setTimeout(function() {
        heroDescription.innerHTML = `
            <strong>🎯 Estudante de Ciência da computação</strong><br>
            Estudando incansávelmente desde 2022.
        `;
    }, 3000);

    // === FUNCIONALIDADE 4: FORMULÁRIO INTERATIVO ===
    const contactForm = document.getElementById('contactForm');
    const greetingDisplay = document.getElementById('greetingDisplay');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const userName = document.getElementById('userName').value;
        const userEmail = document.getElementById('userEmail').value;
        
        if (userName && userEmail) {
            // Saudação personalizada
            const greeting = `Olá, ${userName}! 👋<br>
                             Obrigado por entrar em contato.<br>
                             Em breve entrarei em contato através do email: <strong>${userEmail}</strong><br>
                             <em>Mensagem enviada em: ${new Date().toLocaleString('pt-BR')}</em>`;
            
            greetingDisplay.innerHTML = greeting;
            
            // Limpar formulário
            contactForm.reset();
            
            // Feedback visual
            greetingDisplay.style.backgroundColor = 'rgba(76, 175, 80, 0.2)';
            greetingDisplay.style.border = '2px solid #4CAF50';
            
        } else {
            greetingDisplay.innerHTML = '⚠️ Por favor, preencha todos os campos!';
            greetingDisplay.style.backgroundColor = 'rgba(255, 107, 107, 0.2)';
            greetingDisplay.style.border = '2px solid #ff6b6b';
        }
    });

    // === FUNCIONALIDADE 5: MENU MOBILE ===
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navList = document.querySelector('.nav-list');
    
    mobileMenuBtn.addEventListener('click', function() {
        navList.classList.toggle('active');
    });

    // === FUNCIONALIDADE 6: CANVAS COM GRÁFICO INTERATIVO ===
    const canvas = document.getElementById('skillsCanvas');
    const ctx = canvas.getContext('2d');
    
    // Função para desenhar gráfico de barras das habilidades
    function drawSkillsChart() {
        // Limpar canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Dados das habilidades (porcentagem)
        const skills = [
            { name: 'HTML5', level: 95, color: '#E34F26' },
            { name: 'CSS3', level: 90, color: '#1572B6' },
            { name: 'JavaScript', level: 85, color: '#F7DF1E' },
            { name: 'React', level: 80, color: '#61DAFB' }
        ];
        
        const barWidth = 80;
        const barSpacing = 20;
        const startX = 20;
        const maxHeight = 120;
        
        skills.forEach((skill, index) => {
            const x = startX + (index * (barWidth + barSpacing));
            const barHeight = (skill.level / 100) * maxHeight;
            const y = canvas.height - barHeight - 30;
            
            // Desenhar barra
            ctx.fillStyle = skill.color;
            ctx.fillRect(x, y, barWidth, barHeight);
            
            // Desenhar porcentagem
            ctx.fillStyle = '#333';
            ctx.font = '12px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(skill.level + '%', x + barWidth/2, y - 5);
            
            // Desenhar nome da skill
            ctx.fillText(skill.name, x + barWidth/2, canvas.height - 10);
        });
        
        // Título do gráfico
        ctx.fillStyle = '#2c3e50';
        ctx.font = 'bold 16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Nível de Conhecimento (%)', canvas.width/2, 20);
    }
    
    // Desenhar gráfico inicial
    drawSkillsChart();
    
    // Redesenhar gráfico quando canvas for clicado
    canvas.addEventListener('click', function() {
        // Animação simples: limpar e redesenhar
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        setTimeout(drawSkillsChart, 200);
        
        // Feedback para usuário
        alert('Gráfico atualizado! 📊 Estes são meus níveis de conhecimento em cada tecnologia.');
    });

    // === FUNCIONALIDADE 7: CONTADOR DE VISITAS (localStorage) ===
    let visitCount = localStorage.getItem('visitCount') || 0;
    visitCount++;
    localStorage.setItem('visitCount', visitCount);
    
    // Exibir contador após 2 segundos
    setTimeout(function() {
        const footer = document.querySelector('.footer .container');
        const visitCounter = document.createElement('p');
        visitCounter.innerHTML = `👥 Você é o visitante número <strong>${visitCount}</strong> desta página!`;
        visitCounter.style.marginTop = '1rem';
        visitCounter.style.fontSize = '0.9rem';
        visitCounter.style.color = '#bdc3c7';
        footer.appendChild(visitCounter);
    }, 2000);

    // === FUNCIONALIDADE 8: SMOOTH SCROLL PARA NAVEGAÇÃO ===
    const navLinks = document.querySelectorAll('.nav-list a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                
                // Fechar menu mobile se estiver aberto
                navList.classList.remove('active');
            }
        });
    });

    // === FUNCIONALIDADE 9: EFEITO DE HOVER PERSONALIZADO ===
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.backgroundColor = '#f0f8ff';
            this.style.borderLeft = '5px solid #667eea';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.backgroundColor = 'white';
            this.style.borderLeft = 'none';
        });
    });

    // === MENSAGEM DE BOAS-VINDAS NO CONSOLE ===
    console.log('🚀 Página carregada com sucesso!');
    console.log('💻 Desenvolvido por João Silva');
    console.log('📧 Contato: joao.silva@email.com');
    console.log('🎯 Esta página demonstra HTML5, CSS3 e JavaScript!');
});