const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click",()=>{
    menuBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
});


let ultimaPosicao = 0;
const nav = document.querySelector("nav");

window.addEventListener("scroll", function() {
    let posicaoAtual = window.scrollY;

    if (posicaoAtual > ultimaPosicao && posicaoAtual > 80) {
        nav.classList.add("esconder");
    } else if (posicaoAtual < ultimaPosicao) {
        nav.classList.remove("esconder");
    }

    ultimaPosicao = posicaoAtual;
});

var onda1 = document.getElementById("onda1");
var onda2 = document.getElementById("onda2");
var onda3 = document.getElementById("onda3");
var onda4 = document.getElementById("onda4");

window.addEventListener('scroll', function(){
    var rolagemPos = window.scrollY

    onda1.style.backgroundPositionX = 400 + rolagemPos * 4 + 'px';
    onda2.style.backgroundPositionX = 300 + rolagemPos * -4 + 'px';
    onda3.style.backgroundPositionX = 200 + rolagemPos * 2 + 'px';
    onda4.style.backgroundPositionX = 100 + rolagemPos * -2 + 'px';
})