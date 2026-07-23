// ===================================
// CONTROLE DAS ABAS
// ===================================

const abas = document.querySelectorAll(".aba");
const conteudos = document.querySelectorAll(".conteudo");


abas.forEach((aba) => {

    aba.addEventListener("click", () => {

        const alvo = aba.dataset.aba;


        // Remove ativo dos botões

        abas.forEach((btn) => {
            btn.classList.remove("ativa");
        });


        // Remove ativo das seções

        conteudos.forEach((conteudo) => {
            conteudo.classList.remove("ativo");
        });



        // Ativa botão clicado

        aba.classList.add("ativa");


        // Mostra conteúdo escolhido

        document.getElementById(alvo).classList.add("ativo");

    });

});



// ===================================
// MODAL DOS TIMES
// ===================================

const cardsTimes = document.querySelectorAll(".card-time");

const modal = document.getElementById("modalTime");

const fecharModal = document.getElementById("fecharModal");

const modalEscudo = document.getElementById("modalEscudo");

const modalNome = document.getElementById("modalNomeTime");

const listaJogadores = document.getElementById("listaJogadores");



// Dados temporários
// Depois serão substituídos pelo times.json

const times = {

    ajec: {

        nome: "AJEC",

        escudo: "imagens/escudos/ajec.png",

        jogadores: [

            {
                nome:"Davi",
                foto:"imagens/jogadores/davi.jpg"
            },

            {
                nome:"João",
                foto:"imagens/jogadores/padrao.png"
            },

            {
                nome:"Lucas",
                foto:"imagens/jogadores/padrao.png"
            }

        ]

    },


    real: {

        nome:"REAL CITY",

        escudo:"imagens/escudos/real.png",

        jogadores:[

            {
                nome:"Pedro",
                foto:"imagens/jogadores/padrao.png"
            }

        ]

    }

};



// Abrir modal

cardsTimes.forEach((card)=>{


    card.addEventListener("click",()=>{


        const id = card.dataset.time;


        const time = times[id];


        if(!time) return;



        modalEscudo.src = time.escudo;


        modalNome.textContent = time.nome;



        listaJogadores.innerHTML = "";



        time.jogadores.forEach((jogador)=>{


            listaJogadores.innerHTML += `

                <div class="jogador">

                    <img src="${jogador.foto}">

                    <span>
                        ${jogador.nome}
                    </span>

                </div>

            `;


        });



        modal.classList.add("mostrar");


    });


});



// Fechar modal

fecharModal.addEventListener("click",()=>{

    modal.classList.remove("mostrar");

});



// Fechar clicando fora

modal.addEventListener("click",(e)=>{


    if(e.target === modal){

        modal.classList.remove("mostrar");

    }


});




// ===================================
// BOTÃO REGULAMENTO
// ===================================


const btnRegulamento = document.getElementById("btnRegulamento");


if(btnRegulamento){

    btnRegulamento.addEventListener("click",()=>{

        alert(
            "Regulamento do 1º Torneio 3x3 em breve!"
        );

    });

}




// ===================================
// ANO AUTOMÁTICO NO RODAPÉ
// ===================================


const ano = new Date().getFullYear();

const copyright = document.querySelector(".copyright");


if(copyright){

    copyright.innerHTML =
    `© ${ano} • 1º Torneio 3x3`;

}