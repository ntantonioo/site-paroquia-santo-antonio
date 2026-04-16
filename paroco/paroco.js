document.addEventListener('DOMContentLoaded', () => {

    /*MENU HAMBÚRGUER (mobile)*/
    const toggle = document.querySelector('.menu-toggle');
    const nav    = document.getElementById('nav-principal');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const aberto = toggle.classList.toggle('aberto');
            nav.classList.toggle('aberto', aberto);
            toggle.setAttribute('aria-expanded', String(aberto));
        });

        document.addEventListener('click', (e) => {
            if (!toggle.contains(e.target) && !nav.contains(e.target)) {
                toggle.classList.remove('aberto');
                nav.classList.remove('aberto');
                toggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /*DROPDOWN MOBILE (toque)*/
    const dropdowns = document.querySelectorAll('.dropdown');

    dropdowns.forEach(dd => {
        const link = dd.querySelector(':scope > a');
        if (!link) return;

        link.addEventListener('click', (e) => {
            if (window.innerWidth <= 900) {
                e.preventDefault();
                const jaAberto = dd.classList.toggle('aberto');
                link.setAttribute('aria-expanded', String(jaAberto));

                dropdowns.forEach(outro => {
                    if (outro !== dd) {
                        outro.classList.remove('aberto');
                        const outroLink = outro.querySelector(':scope > a');
                        if (outroLink) outroLink.setAttribute('aria-expanded', 'false');
                    }
                });
            }
        });
    });

    /*
       ANIMAÇÃO DE ENTRADA POR SCROLL (Intersection Observer)
       Anima cards e seções ao entrarem na viewport.*/
    const animaveis = document.querySelectorAll(
        '.missao-card, .atendimento-card, .contato-item, .paroco-apresentacao, .paroco-citacao'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visivel');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.12,
            rootMargin: '0px 0px -40px 0px'
        });

        animaveis.forEach(el => {
            el.classList.add('aguardando');
            observer.observe(el);
        });
    } else {
        // Fallback: mostra tudo sem animação
        animaveis.forEach(el => el.classList.add('visivel'));
    }

    /*SCROLL SUAVE para âncoras internas (#contato etc.)*/
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const alvo = document.querySelector(link.getAttribute('href'));
            if (alvo) {
                e.preventDefault();
                const offsetTop = alvo.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo({ top: offsetTop, behavior: 'smooth' });
            }
        });
    });

});