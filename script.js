// 1. Menu Mobile (Hambúrguer)
const menuToggle = document.getElementById('mobile-menu');
const navLista = document.getElementById('nav-lista');
const linksMenu = document.querySelectorAll('#nav-lista a');

if (menuToggle && navLista) {
    menuToggle.addEventListener('click', () => {
        navLista.classList.toggle('ativo');
    });

    // Fecha o menu ao clicar em qualquer link (Melhor UX para celular)
    linksMenu.forEach(link => {
        link.addEventListener('click', () => {
            navLista.classList.remove('ativo');
        });
    });
}

// 2. Funcionalidade de Aumentar Fonte (Acessibilidade)
const btnFonte = document.getElementById('btn-fonte');
const body = document.body;
let fonteMaior = false;

if (btnFonte) {
    btnFonte.addEventListener('click', () => {
        if (!fonteMaior) {
            body.style.fontSize = '110%'; 
            btnFonte.innerHTML = 'A-';
            fonteMaior = true;
        } else {
            body.style.fontSize = '100%';
            btnFonte.innerHTML = 'A+';
            fonteMaior = false;
        }
    });
}

// 3. Animação de rolagem (Fade-in)
const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach((element) => { observer.observe(element); });
window.addEventListener('load', () => {
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) heroContent.classList.add('visible');
});

// 4. Lógica do Modal de Imagens (Galeria)
const imageModal = document.getElementById("image-modal");
const imgAmpliada = document.getElementById("img-ampliada");
const closeImageModal = document.querySelector(".close-image-modal");
const imagensGaleria = document.querySelectorAll('.img-zoom');

if (imageModal && imgAmpliada) {
    imagensGaleria.forEach(img => {
        img.addEventListener('click', function() {
            imageModal.style.display = "block";
            imgAmpliada.src = this.src; 
        });
    });
    if (closeImageModal) {
        closeImageModal.addEventListener('click', () => { imageModal.style.display = "none"; });
    }
}

// 5. Lógica do Modal de Texto (Cards de Inclusão)
const textModal = document.getElementById("text-modal");
const cardsInclusao = document.querySelectorAll(".card-clicavel");
const closeTextModal = document.querySelector(".close-text-modal");
const tituloModal = document.getElementById("modal-titulo");
const historiaModal = document.getElementById("modal-historia");

if (textModal && tituloModal && historiaModal) {
    cardsInclusao.forEach(card => {
        card.addEventListener('click', function() {
            tituloModal.innerText = this.getAttribute('data-titulo');
            historiaModal.innerText = this.getAttribute('data-historia');
            textModal.style.display = "block";
        });
    });
    if (closeTextModal) {
        closeTextModal.addEventListener('click', () => { textModal.style.display = "none"; });
    }
}

// Fechar qualquer modal ao clicar fora dele
window.addEventListener('click', (event) => {
    if (event.target === imageModal) imageModal.style.display = "none";
    if (event.target === textModal) textModal.style.display = "none";
});

// 6. Simulação de Integração com o App de Ranking
const btnRanking = document.getElementById('btn-acessar-ranking');
const statusTexto = document.getElementById('ranking-status');

if (btnRanking && statusTexto) {
    btnRanking.addEventListener('click', (e) => {
        e.preventDefault(); 
        btnRanking.innerText = "Sincronizando...";
        btnRanking.style.opacity = "0.7";
        statusTexto.classList.remove('hidden');
        
        setTimeout(() => {
            btnRanking.innerText = "Acessar App de Ranking";
            btnRanking.style.opacity = "1";
            statusTexto.innerText = "✔ Conexão estabelecida. Redirecionando...";
            
            setTimeout(() => {
                alert("Aqui abrirá o seu sistema de chaves e ranking DKTM!");
                statusTexto.classList.add('hidden');
                statusTexto.innerText = "Conectando ao servidor seguro...";
            }, 800);
        }, 1500);
    });
}