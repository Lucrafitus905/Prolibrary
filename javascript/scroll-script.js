// Scroll do nav

// const nav = document.querySelector('nav');

// nav.addEventListener('wheel', (e) => {
//     if (nav.scrollWidth > nav.clientWidth) {
//         e.preventDefault();
//         nav.scrollLeft += e.deltaY;
//     }
// }, {passive: false});

let pointerY = 0

document.addEventListener('pointermove', (e) => {
    pointerY = e.y
})

document.addEventListener('dataLoaded', () => {
    const dropdowns = document.querySelectorAll('.dropdown')

    const nav = document.querySelector('nav');

    nav.addEventListener('wheel', (e) => {
        if (nav.scrollWidth > nav.clientWidth && pointerY < nav.getBoundingClientRect().bottom - 4) {
            e.preventDefault();
            nav.scrollLeft += e.deltaY;
        }
    }, {passive: false});

    dropdowns.forEach(drop => {
        const btn = drop.querySelector('#content-btn')
        const options = drop.querySelector('.dropdown-options')

        const updatePos = () => {
            const rect = btn.getBoundingClientRect();
            options.style.top = `${rect.bottom}px`
            options.style.minWidth = `${rect.width}px`
            if (rect.left + options.offsetWidth > document.documentElement.clientWidth - 4) {
                options.style.left = `${document.documentElement.clientWidth - options.offsetWidth - 4}px`;
                options.style.transformOrigin = 'top right';
            } else if (rect.left < 0) {
                options.style.left = `4px`;
                options.style.transformOrigin = 'top left';
            } else {
                options.style.left = `${rect.left}px`;
                options.style.transformOrigin = 'top left';
            }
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
})