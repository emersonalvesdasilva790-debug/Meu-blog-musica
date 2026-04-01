const playlist = [
    { titulo: "Casa do Pai", artista: "Aline Barros" },
    { titulo: "Galileu", artista: "Fernandinho" },
    { titulo: "Pra Onde Eu Irei", artista: "Morada" }
];

const btnBuscar = document.getElementById('btnBuscar');
const searchInput = document.getElementById('searchInput');
const resultadoArea = document.getElementById('resultadoBusca');

if (btnBuscar) {
    btnBuscar.onclick = function () {
        const termo = searchInput.value.toLowerCase().trim();
        resultadoArea.innerHTML = "";

        const musica = playlist.find(m =>
            m.titulo.toLowerCase().includes(termo)
        );

        if (musica && termo !== "") {
            resultadoArea.innerHTML = `
                <div class="music-card-result">
                    <h3>${musica.titulo}</h3>
                    <p>Música de <strong>${musica.artista}</strong>. Clique abaixo para ouvir.</p>
                    <span class="play-link" data-nome="${musica.titulo}">OUVIR AGORA →</span>
                </div>
            `;

            const playBtn = document.querySelector(".play-link");
            if (playBtn) {
                playBtn.onclick = function () {
                    tocarMusica(musica.titulo);
                };
            }

        } else {
            resultadoArea.innerHTML = `<p>Nenhuma música encontrada. Tente "Galileu" ou "Casa do Pai".</p>`;
        }
    };
}

function tocarMusica(nome) {
    const player = document.getElementById('playerFixed');
    const titulo = document.getElementById('musicTitleDisplay');

    if (player) player.classList.remove('hidden');
    if (titulo) titulo.innerText = "Tocando: " + nome;


    console.log("Simulando reprodução da música:", nome);
}

const menuEscritorio = document.getElementById('menuEscritorio');
const menuLateral = document.getElementById('menuLateral');

function fecharMenus() {
    if (menuEscritorio) menuEscritorio.style.width = "0";
    if (menuLateral) menuLateral.style.width = "0";
}

document.addEventListener("DOMContentLoaded", function () {
    const botao = document.getElementById("btnMusica");

    if (botao) {
        botao.onclick = function () {
            console.log("Botão música clicado");
        };
    }
});