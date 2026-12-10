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
    let block = false

    const updatePos = () => {
        const rect = btn.getBoundingClientRect();
        options.style.top = `${rect.bottom}px`
        options.style.left = `${rect.left}px`
        options.style.minWidth = `${rect.width}px`
    }

    drop.addEventListener('click', () => {
        updatePos();
        drop.classList.toggle('ativo');
    })

    // drop.addEventListener('pointerleave', () => {
    //     updatePos();
    //     drop.classList.remove('ativo');
    //     block = false
    // })

    btn.addEventListener('click', () => {
        block = true
        drop.classList.remove('ativo')
        options.style.pointerEvents = 'none';

        const unlock = () => {
            block = false
            options.style.pointerEvents = '';
        }

        setTimeout(() => {
            window.addEventListener('pointermove', unlock, { once: true });
        }, 10)
    })

    nav.addEventListener('scroll', () => {
        updatePos()
    })

    document.addEventListener('scroll', () => {
        if (drop.classList.contains('ativo')) {
            drop.classList.remove('ativo')
        }
    })
})