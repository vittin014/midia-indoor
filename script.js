const sections = document.querySelectorAll("section");
const abas = document.querySelectorAll("footer.abas span");

let currentIndex = 0;

// Lista de vídeos disponíveis 
const videos = [
    ""
]

function mostrarSecao(index) {
    sections.forEach(sec => sec.classList.remove("active"));
    abas.forEach(aba => aba.classList.remove("active"));

    sections[index].classList.add("active");
    abas[index].classList.add("active");

    currentIndex = index;

    if (index === 3) carregarNoticias();
}

function proximaSecao() {
    let nextIndex = (currentIndex + 1) % sections.length;
    mostrarSecao(nextIndex);
}

abas.forEach((aba, index) => {
    aba.addEventListener("click", () => mostrarSecao(index));
});

mostrarSecao(currentIndex);
setInterval(proximaSecao, 10000);

// Atalho Ctrl + Alt + A
document.addEventListener('keydown', function(event) {
    if (event.ctrlKey && event.altKey && event.key.toLowerCase() === 'a') {
        window.open('admin.html', '_blank');
    }
});

// Carregar notícias da API
function carregarNoticias() {
    fetch('/api/noticias')
        .then(res => res.json())
        .then(dados => {
            const ul = document.getElementById("noticias-lista");
            ul.innerHTML = "";
            dados.forEach(noticia => {
                const li = document.createElement("li");
                li.innerHTML = `<strong>${noticia.titulo}</strong>: ${noticia.conteudo}`;
                ul.appendChild(li);
            });
        })
        .catch(() => {
            document.getElementById("noticias-lista").innerHTML = "<li>Erro ao carregar notícias.</li>";
        });
}
