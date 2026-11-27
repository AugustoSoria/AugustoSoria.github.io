// Idioma del sitio ('es' | 'en'). Traduce los textos fijos de index.html y avisa al resto
// con el evento 'languagechange' (detail: 'es' | 'en') para que cada sección se vuelva a dibujar.
import translations from './data/translations.js'

const STORAGE_KEY = 'lang'

let lang = 'es'

export const getLang = () => lang

// Devuelve el texto en el idioma actual; acepta strings o { es, en }
export const t = value => typeof value === 'string' ? value : value[lang]

function translateStatic() {
    document.querySelectorAll('.translatable').forEach(e => {
        const text = translations[lang][e.id]
        if (text === undefined) return
        if (e.id === 'resumeAnchor') e.href = text
        else e.innerHTML = text
    })
}

export function setLanguage(newLang) {
    lang = newLang
    try { localStorage.setItem(STORAGE_KEY, lang) } catch {}
    document.documentElement.lang = lang
    translateStatic()
    document.dispatchEvent(new CustomEvent('languagechange', { detail: lang }))
}

// Conecta el checkbox de traducción y restaura el idioma guardado
export function initLanguage(toggle) {
    toggle.addEventListener('change', () => setLanguage(toggle.checked ? 'en' : 'es'))

    let saved = null
    try { saved = localStorage.getItem(STORAGE_KEY) } catch {}
    // 'english' es el valor que guardaba la versión anterior del sitio
    if (saved === 'en' || saved === 'english') {
        toggle.checked = true
        setLanguage('en')
    }
}
