document.addEventListener('DOMContentLoaded', function() {
    // Elementos da interface
    const connectButton = document.getElementById('connect-button');
    const playButton = document.getElementById('play-button');
    const initialScreen = document.querySelector('.initial-screen');
    const loadingScreen = document.querySelector('.loading-screen');
    const gameScreen = document.querySelector('.game-screen');
    const gameValue = document.getElementById('game-value');
    const winnersList = document.getElementById('winners');
    
    // Nomes fictícios para a lista de ganhadores
    const nomes = [
        'João Silva', 'Maria Oliveira', 'Pedro Santos', 'Ana Costa', 'Carlos Ferreira',
        'Juliana Lima', 'Roberto Alves', 'Fernanda Souza', 'Marcelo Pereira', 'Luciana Gomes',
        'Ricardo Martins', 'Patrícia Rodrigues', 'Fernando Almeida', 'Camila Barbosa', 'Antônio Ribeiro',
        'Mariana Castro', 'Paulo Correia', 'Cristina Carvalho', 'José Nascimento', 'Aline Fernandes'
    ];
    
    // Função para gerar um valor aleatório entre min e max
    function getRandomValue(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    
    // Função para formatar valores monetários
    function formatCurrency(value) {
        return 'R$ ' + value.toFixed(2).replace('.', ',');
    }
    
    // Função para simular a conexão ao servidor
    function connectToServer() {
        initialScreen.classList.add('hidden');
        loadingScreen.classList.remove('hidden');
        
        // Simula o tempo de conexão (entre 2 e 4 segundos)
        const connectionTime = getRandomValue(2000, 4000);
        
        setTimeout(function() {
            loadingScreen.classList.add('hidden');
            gameScreen.classList.remove('hidden');
            
            // Gera um valor aleatório para jogar (entre 50 e 150)
            const value = getRandomValue(50, 150);
            
            // Animação do contador
            animateCounter(value);
            
            // Gera a lista de ganhadores fictícios
            generateWinners();
        }, connectionTime);
    }
    
    // Função para animar o contador
    function animateCounter(targetValue) {
        let currentValue = 0;
        const duration = 2000; // 2 segundos
        const interval = 30; // 30ms entre cada atualização
        const steps = duration / interval;
        const increment = targetValue / steps;
        
        const counter = setInterval(function() {
            currentValue += increment;
            
            if (currentValue >= targetValue) {
                currentValue = targetValue;
                clearInterval(counter);
            }
            
            gameValue.textContent = Math.floor(currentValue);
        }, interval);
    }
    
    // Função para gerar a lista de ganhadores fictícios
    function generateWinners() {
        // Limpa a lista atual
        winnersList.innerHTML = '';
        
        // Gera entre 5 e 10 ganhadores
        const numWinners = getRandomValue(5, 10);
        
        for (let i = 0; i < numWinners; i++) {
            // Seleciona um nome aleatório
            const nameIndex = getRandomValue(0, nomes.length - 1);
            const name = nomes[nameIndex];
            
            // Gera um valor ganho aleatório (entre 100 e 5000)
            const amount = getRandomValue(100, 5000);
            
            // Cria o elemento da lista
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span class="winner-name">${name}</span>
                <span class="winner-amount">+${formatCurrency(amount)}</span>
            `;
            
            // Adiciona um pequeno atraso para criar efeito de cascata
            setTimeout(function() {
                winnersList.appendChild(listItem);
            }, i * 300);
        }
    }
    
    // Função para simular o jogo
    function playGame() {
        // Desabilita o botão durante a animação
        playButton.disabled = true;
        playButton.textContent = 'JOGANDO...';
        
        // Simula o tempo de jogo (entre 1 e 3 segundos)
        const gameTime = getRandomValue(1000, 3000);
        
        setTimeout(function() {
            // Gera um novo valor para jogar
            const newValue = getRandomValue(50, 150);
            animateCounter(newValue);
            
            // Atualiza a lista de ganhadores
            generateWinners();
            
            // Reabilita o botão
            playButton.disabled = false;
            playButton.innerHTML = '<i class="fas fa-play-circle"></i> JOGAR AGORA';
            
            // Adiciona efeito de flash na tela para indicar sucesso
            const flash = document.createElement('div');
            flash.style.position = 'absolute';
            flash.style.top = '0';
            flash.style.left = '0';
            flash.style.width = '100%';
            flash.style.height = '100%';
            flash.style.backgroundColor = 'rgba(255, 215, 0, 0.3)';
            flash.style.zIndex = '30';
            flash.style.pointerEvents = 'none';
            document.querySelector('.app-container').appendChild(flash);
            
            // Remove o flash após 500ms
            setTimeout(function() {
                flash.remove();
            }, 500);
        }, gameTime);
    }
    
    // Event listeners
    connectButton.addEventListener('click', connectToServer);
    playButton.addEventListener('click', playGame);
    
    // Adiciona animações extras de partículas de dinheiro
    function createMoneyParticles() {
        const container = document.querySelector('.app-container');
        const numParticles = 20;
        
        for (let i = 0; i < numParticles; i++) {
            setTimeout(() => {
                const particle = document.createElement('i');
                
                // Alterna entre moedas e cifrões
                if (Math.random() > 0.5) {
                    particle.className = 'fas fa-coins';
                } else {
                    particle.className = 'fas fa-dollar-sign';
                }
                
                // Estiliza a partícula
                particle.style.position = 'absolute';
                particle.style.color = '#ffd700';
                particle.style.fontSize = `${getRandomValue(10, 24)}px`;
                particle.style.opacity = '0';
                particle.style.zIndex = '5';
                particle.style.left = `${getRandomValue(10, 90)}%`;
                particle.style.top = '100%';
                
                // Adiciona ao container
                container.appendChild(particle);
                
                // Inicia a animação
                setTimeout(() => {
                    particle.style.transition = `all ${getRandomValue(3, 6)}s ease-out`;
                    particle.style.opacity = `${getRandomValue(5, 10) / 10}`;
                    particle.style.transform = `translateY(-${getRandomValue(300, 800)}px) rotate(${getRandomValue(-180, 180)}deg)`;
                }, 100);
                
                // Remove após a animação
                setTimeout(() => {
                    particle.remove();
                }, 6000);
            }, i * 300);
        }
    }
    
    // Inicia as partículas de dinheiro a cada 10 segundos quando o jogo estiver ativo
    setInterval(() => {
        if (!gameScreen.classList.contains('hidden')) {
            createMoneyParticles();
        }
    }, 10000);
});