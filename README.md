# Robô Cassino

Um aplicativo web interativo que simula um robô de cassino com animações e efeitos visuais.

## Funcionalidades

- **Tela de Conexão**: Animação de conexão ao servidor quando o botão é clicado
- **Exibição de Valores**: Mostra valores entre 50 e 150 para jogar com animação de contador
- **Animações de Dinheiro**: Partículas animadas de moedas e cifrões
- **Lista de Ganhadores**: Exibe uma lista fictícia de clientes que estão ganhando usando o robô
- **Interface Responsiva**: Design adaptável para diferentes tamanhos de tela

## Como Usar

1. Abra o arquivo `index.html` em um navegador web moderno
2. Clique no botão "CONECTAR AO SERVIDOR" para iniciar a simulação
3. Após a conexão, você verá o valor para jogar e a lista de ganhadores
4. Clique em "JOGAR AGORA" para simular uma jogada e ver novas animações

## Tecnologias Utilizadas

- HTML5
- CSS3 (Animações e transições)
- JavaScript (Vanilla JS)
- Font Awesome (para ícones)

## Estrutura do Projeto

- `index.html` - Estrutura da página
- `styles.css` - Estilos e animações
- `script.js` - Lógica e interatividade

## Personalização

Você pode personalizar o aplicativo modificando:

- A faixa de valores para jogar no arquivo `script.js` (função `getRandomValue`)
- Os nomes na lista de ganhadores no array `nomes`
- As cores e estilos no arquivo `styles.css`
- Os ícones e elementos visuais no arquivo `index.html`