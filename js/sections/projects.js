// Dibuja las tarjetas del portfolio a partir de data/projects-data.js
import { projects } from '../data/projects-data.js'
import { t } from '../i18n.js'

const renderCard = p => `
    <div class="project-card${p.className ? ` ${p.className}` : ''}" data-link-web="${p.web}" data-link-github="${p.github}">
        <img src="${p.image}" class="card-img-top" alt="${p.name}">
        <div class="card-body">
            <div class="tech-img-container">
                ${p.tech.map(file => `<img style="width: 30px;" src="img/skills/${file}" alt=""/>`).join('')}
            </div>
            <p class="card-text">${t(p.description)}</p>
        </div>
    </div>`

export function renderProjects(container) {
    container.innerHTML = projects.map(renderCard).join('')
}
