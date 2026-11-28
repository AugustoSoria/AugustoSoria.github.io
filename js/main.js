// Punto de entrada: arma las secciones y conecta los módulos
import { initScrollSpy } from './scroll-spy.js'
import { initLanguage } from './i18n.js'
import { closeProjectLinks, openModalProjectsLinks } from './modal.js'
import { initializeCarousel } from './carousel.js'
import { renderProjects } from './sections/projects.js'
import './sections/cv.js'

const translateBtn = document.querySelector('#translateBtn')
const projectsContainer = document.querySelector('.projects-container')

// -------------------------------- navegación --------------------------------
initScrollSpy()
document.documentElement.addEventListener('click', closeProjectLinks)
// El popup es position: fixed; si la página se mueve quedaría flotando lejos de su proyecto
window.addEventListener('scroll', closeProjectLinks, { passive: true })

// -------------------------------- portfolio --------------------------------
const $cards = document.createElement('div')
$cards.classList.add('project-cards-container')
projectsContainer.appendChild($cards)
projectsContainer.addEventListener('click', openModalProjectsLinks)

renderProjects($cards)
initializeCarousel()
document.addEventListener('languagechange', () => renderProjects($cards))

// -------------------------------- idioma --------------------------------
// Al final: si hay un idioma guardado, dispara 'languagechange' y todas las secciones ya escuchan
initLanguage(translateBtn)
