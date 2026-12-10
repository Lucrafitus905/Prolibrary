// Scroll do nav

const nav = document.querySelector('nav');

nav.addEventListener('wheel', (e) => {
    if (nav.scrollWidth > nav.clientWidth) {
        e.preventDefault();
        nav.scrollLeft += e.deltaY;
    }
}, {passive: false});

const dropdowns = document.querySelectorAll('.dropdown')

dropdowns.forEach(drop => {
    const btn = drop.querySelector('#content-btn')
    const options = drop.querySelector('.dropdown-options')

    const updatePos = () => {
        const rect = btn.getBoundingClientRect();
        options.style.top = `${rect.bottom}px`
        options.style.left = `${rect.left}px`
        options.style.minWidth = `${rect.width}px`
    }

    drop.addEventListener('mouseenter', () => {
        updatePos();
        drop.classList.add('ativo');
    })
    
    drop.addEventListener('mouseleave', () => {
        updatePos();
        drop.classList.remove('ativo');
    })
    
    drop.addEventListener('pointerup', () => {
        updatePos();
        drop.classList.toggle('ativo');
    })

    nav.addEventListener('scroll', () => {
        updatePos()
    })

    document.addEventListener('scroll', () => {
        updatePos()
    })
})