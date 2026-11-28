// Detecta qué sección (.page) está en pantalla mientras se scrollea.
// La navegación en sí la hace el navegador: los links del navbar son anclas (#about, #portfolio, #cv)
// y el scroll-snap de style.css encaja cada sección. Esto solo refleja la sección visible:
// actualiza el hash de la URL (para compartir el link) y marca el link activo del navbar.

export function initScrollSpy() {
    const pages = document.querySelectorAll('.page')
    const navLinks = document.querySelectorAll('.navBar a[href^="#"]')

    // Link compartido (ej: /#portfolio): ir a esa sección antes de empezar a observar. Si no, el
    // observer ve "Sobre mí" en pantalla y reescribe el hash antes de que el navegador haga su salto al ancla
    const initial = document.getElementById(location.hash.slice(1))
    if (initial?.classList.contains('page')) initial.scrollIntoView({ behavior: 'instant' })

    function setCurrent(id) {
        navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${id}`) link.setAttribute('aria-current', 'true')
            else link.removeAttribute('aria-current')
        })
        // replaceState (no pushState): scrollear no debe llenar el historial del botón "atrás"
        if (location.hash !== `#${id}`) history.replaceState(null, '', `#${id}`)
    }

    // La sección activa es la que cruza la línea horizontal del medio de la pantalla
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) setCurrent(entry.target.id)
        })
    }, { rootMargin: '-50% 0px -50% 0px' })

    pages.forEach(page => observer.observe(page))
}
