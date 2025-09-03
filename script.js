document.addEventListener('DOMContentLoaded', function() {
    // Verificando se o botão de acessibilidade existe antes de adicionar o evento
    const botaoDeAcessibilidade = document.getElementById('botao-acessibilidade');
    const opcoesDeAcessibilidade = document.getElementById('opcoes-acessibilidade');
    
    if (botaoDeAcessibilidade && opcoesDeAcessibilidade) {
        botaoDeAcessibilidade.addEventListener('click', function() {
            // Alternando a rotação e a visibilidade das opções
            botaoDeAcessibilidade.classList.toggle('rotacao-botao');
            opcoesDeAcessibilidade.classList.toggle('apresenta-lista');
            
            // Atualizando o atributo aria-expanded para maior acessibilidade
            const botaoSelecionado = botaoDeAcessibilidade.getAttribute('aria-expanded') === 'true';
            botaoDeAcessibilidade.setAttribute('aria-expanded', !botaoSelecionado);
        });
    }

    // Verificando se os botões de aumentar e diminuir fonte existem
    const aumentaFonteBotao = document.getElementById('aumentar-fonte');
    const diminuiFonteBotao = document.getElementById('diminuir-fonte');
    const alternaContraste = document.getElementById('alterna-contraste');

    if (aumentaFonteBotao && diminuiFonteBotao) {
        let tamanhoAtualFonte = 1;

        // Aumentando o tamanho da fonte
        aumentaFonteBotao.addEventListener('click', function() {
            tamanhoAtualFonte += 0.1;
            document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
        });

        // Diminuindo o tamanho da fonte
        diminuiFonteBotao.addEventListener('click', function() {
            if (tamanhoAtualFonte > 0.5) { // Evitar que a fonte fique muito pequena
                tamanhoAtualFonte -= 0.1;
                document.body.style.fontSize = `${tamanhoAtualFonte}rem`;
            }
        });
    }

    // Alternando o modo de alto contraste
 if (alternaContraste) {
    alternaContraste.addEventListener('click', function() {
        document.body.classList.toggle('alto-contraste');
    });
}


    // Inicializando animações com ScrollReveal
     ScrollReveal().reveal('#inicio', { delay: 500 });
    ScrollReveal().reveal('#xamã', { delay: 500 });
    ScrollReveal().reveal('#galeria', { delay: 500 });
    ScrollReveal().reveal('#contato', { delay: 500 });
});
