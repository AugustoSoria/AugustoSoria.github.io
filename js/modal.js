// Popup con los links (deploy / GitHub) que aparece al hacer click en la imagen de un proyecto

const modal = document.querySelector('#portfolio .modal-links')

// Se cierra con cualquier click fuera de la imagen (al abrirlo se corta la propagación)
export function closeProjectLinks() {
    modal.style.opacity = '0';
    modal.style.left = `-300%`
}

export function openModalProjectsLinks(evt) {
    evt.preventDefault()

    const path = evt.composedPath()
    let clickedImgCard = path.find(e => /\bcard-img-top\b/.test(e.className));
    let clickedProjectCard = path.find(e => /\bproject-card\b/.test(e.className));
    if(!clickedImgCard) return;

    evt.stopPropagation();

    let webIcon = modal.querySelector('a[title="web deploy"]');
    let gHIcon = modal.querySelector('a[title="github repositorio"]');

    // client (no page): el popup es position: fixed, se ubica respecto de la pantalla y no del documento scrolleado
    modal.style.left = `${evt.clientX + 15}px`;
    modal.style.top = `${evt.clientY - 54}px`;

    clickedProjectCard.dataset.linkWeb ? webIcon.href = clickedProjectCard.dataset.linkWeb :
        webIcon.removeAttribute('href');

    clickedProjectCard.dataset.linkGithub ? gHIcon.href = clickedProjectCard.dataset.linkGithub :
        gHIcon.removeAttribute('href');

    /^https:\/\//.test(clickedProjectCard.dataset.linkWeb)? webIcon.style.cursor = 'pointer' : webIcon.style.cursor = 'not-allowed';
    /^https:\/\//.test(clickedProjectCard.dataset.linkGithub)? gHIcon.style.cursor = 'pointer' : gHIcon.style.cursor = 'not-allowed';

    modal.style.opacity = '1';
}
