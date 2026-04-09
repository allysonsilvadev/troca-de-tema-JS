// 1. Procuramos o botão e o corpo (body) da página e guardamos em "variáveis"
const botao = document.getElementById('botao-tema');
const corpoDaPagina = document.body;


// 2. Colocamos o botão para "escutar" (listen) o evento de clique
botao.addEventListener('click', function() {

    // 3. Verificamos qual é o tema atual
    if (corpoDaPagina.classList.contains('tema-claro')) {


        // Se for claro, removemos o claro e adicionamos o escuro
        corpoDaPagina.classList.remove('tema-claro');
        corpoDaPagina.classList.add('tema-escuro');

    } else {

        // Se não for claro (ou seja, é escuro), fazemos o inverso
        corpoDaPagina.classList.remove('tema-escuro');
        corpoDaPagina.classList.add('tema-claro');
    }
});