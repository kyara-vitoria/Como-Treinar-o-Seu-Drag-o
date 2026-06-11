/* eslint-env browser */

// 1. Efeito de Digitação (Typewriter)
var words = ["Dragão", "Solo", "Colheita", "Futuro"];
var wordIndex = 0;
var charIndex = 0;
var isDeleting = false;
var typewriterElement = document.getElementById('typewriter');

function typeEffect() {
    var currentWord = words[wordIndex];
    var speed = isDeleting ? 50 : 100;
    typewriterElement.textContent = currentWord.substring(0, charIndex);
    
    if (!isDeleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, speed);
    } else if (isDeleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, speed);
    } else {
        isDeleting = !isDeleting;
        if (!isDeleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }
        setTimeout(typeEffect, isDeleting ? 500 : 2000);
    }
}

document.addEventListener('DOMContentLoaded', typeEffect);

// 2. Contador Animado (Scroll Trigger)
var counterStarted = false;

function animateCounters() {
    var counters = document.querySelectorAll('.counter');
    counters.forEach(function(counter) {
        var target = Number(counter.getAttribute('data-target'));
        var increment = target / 60;
        
        function updateCounter() {
            var current = Number(counter.innerText);
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 30);
            } else {
                counter.innerText = target;
            }
        }
        updateCounter();
    });
}

var observerStats = new IntersectionObserver(function(entries) {
    if (entries[0].isIntersecting && !counterStarted) {
        counterStarted = true;
        animateCounters();
    }
}, { threshold: 0.3 });

observerStats.observe(document.getElementById('stats'));

// 3. Animação de Revelação ao Rolar (Scroll Reveal)
var reveals = document.querySelectorAll('.reveal');
var observerReveal = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

reveals.forEach(function(el) {
    observerReveal.observe(el);
});

// 4. Carrossel Customizado
var currentSlide = 0;
var track = document.getElementById('carousel-track');
var dots = document.querySelectorAll('.carousel-dot');

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
    
    dots.forEach(function(dot, index) {
        if (index === currentSlide) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
}

setInterval(function() {
    currentSlide = (currentSlide + 1) % 3;
    goToSlide(currentSlide);
}, 6000);

// 5. Sistema de Modal (Tecnologia)
var modalData = {
    tech: {
        title: "Ficha Técnica: O Equipamento Agro",
        content: "<p>O jovem agricultor do Paraná combina a sabedoria dos mais velhos com a tecnologia do novo mundo.</p>" +
                 "<p><strong>Itens do Inventário:</strong></p>" +
                 "<span class='tech-pill'>Aplicativos de Gestão Rural</span> " +
                 "<span class='tech-pill'>Painéis Solares</span> " +
                 "<span class='tech-pill'>Sistemas de Irrigação Automatizada</span> " +
                 "<span class='tech-pill'>Mapeamento por Satélite</span>" +
                 "<p style='margin-top:15px'>Essas ferramentas transformam o pequeno produtor em um verdadeiro cavaleiro do agro, capaz de produzir mais, preservar o meio ambiente e reduzir o desperdício.</p>"
    }
};

var overlay = document.getElementById('modal-overlay');
var modalTitle = document.getElementById('modal-title');
var modalBody = document.getElementById('modal-body');

function openModal(type) {
    modalTitle.textContent = modalData[type].title;
    modalBody.innerHTML = modalData[type].content;
    overlay.style.display = 'flex';
}

function closeModal() {
    overlay.style.display = 'none';
}

overlay.addEventListener('click', function(e) {
    if (e.target === overlay) {
        closeModal();
    }
});

// 6. Menu Mobile
var menuToggle = document.getElementById('menu-toggle');
var navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', function() {
    navLinks.classList.toggle('show');
});

var navLinksItens = document.querySelectorAll('.nav-links a');
navLinksItens.forEach(function(link) {
    link.addEventListener('click', function() {
        navLinks.classList.remove('show');
    });
});

// 7. Header dinâmico no Scroll
window.addEventListener('scroll', function() {
    var header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.style.padding = '10px 5%';
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
        header.style.padding = '15px 5%';
        header.style.boxShadow = 'none';
    }
});