let typingInterval = null

// Проявление текста из тумана + автоматическая подсветка ключевых слов
export const renderStoryText = (element, text) => {
    if (!element) return

    // Подсветка опасных слов (красный), сокровищ/предметов (золотой) и магии (синий)
    const highlightedText = text
        .replace(/(кров[а-яё]*|смерт[а-яё]*|ловушк[а-яё]*|урон[а-яё]*|монстр[а-яё]*|нетопыр[а-яё]*|страж[а-яё]*|скелет[а-яё]*|чудовищ[а-яё]*|твар[а-яё]*|яд[а-яё]*)/gi, '<span class="kw-danger">$1</span>')
        .replace(/(сокровищ[а-яё]*|амулет[а-яё]*|сундук[а-яё]*|монет[а-яё]*|золот[а-яё]*|ключ[а-яё]*|артефакт[а-яё]*|тайник[а-яё]*|склянк[а-яё]*|эликсир[а-яё]*)/gi, '<span class="kw-gold">$1</span>')
        .replace(/(маги[а-яё]*|заклинан[а-яё]*|рун[а-яё]*|алтар[а-яё]*|кристалл[а-яё]*|оккультн[а-яё]*|плам[а-яё]*|шут[а-яё]*)/gi, '<span class="kw-magic">$1</span>')

    element.innerHTML = highlightedText

    // Перезапускаем анимацию появления из тумана при каждой смене комнаты
    element.classList.remove("story-mist-appear")
    void element.offsetWidth
    element.classList.add("story-mist-appear")
}

export const playActionEffect = (container, hpEffect, mpEffect) => {
    if (!container) return

    if (hpEffect && hpEffect < 0) {
        container.classList.remove("damage-flash")
        void container.offsetWidth
        container.classList.add("damage-flash")
        setTimeout(() => container.classList.remove("damage-flash"), 450)
    }

    if (mpEffect && mpEffect < 0) {
        container.classList.remove("magic-flash")
        void container.offsetWidth
        container.classList.add("magic-flash")
        setTimeout(() => container.classList.remove("magic-flash"), 650)
    }
}

// Всплывающие цифры урона, лечения, маны и золота
export const showFloatingNumbers = (screenElement, { hpEffect, mpEffect, goldReward }) => {
    if (!screenElement) return

    // Убеждаемся, что у родителя задано относительное позиционирование
    if (getComputedStyle(screenElement).position === 'static') {
        screenElement.style.position = 'relative'
    }

    const items = []
    if (hpEffect && hpEffect < 0) items.push({ text: `${hpEffect} HP`, type: 'damage' })
    if (hpEffect && hpEffect > 0) items.push({ text: `+${hpEffect} HP`, type: 'heal' })
    if (mpEffect && mpEffect < 0) items.push({ text: `${mpEffect} MP`, type: 'mana' })
    if (mpEffect && mpEffect > 0) items.push({ text: `+${mpEffect} MP`, type: 'mana' })
    if (goldReward && goldReward > 0) items.push({ text: `+${goldReward} 💰`, type: 'gold' })

    items.forEach((item, idx) => {
        setTimeout(() => {
            const badge = document.createElement('div')
            badge.className = `floating-stat ${item.type}`
            badge.textContent = item.text
            screenElement.appendChild(badge)

            setTimeout(() => badge.remove(), 1200)
        }, idx * 250) // сдвиг по времени, если цифр несколько
    })
}

// Плавная смена картинки комнаты (fade-in)
export const changeRoomImage = (imgElement, newSrc) => {
    if (!imgElement) return

    imgElement.classList.remove("room-fade-in")
    void imgElement.offsetWidth
    imgElement.src = newSrc
    imgElement.classList.add("room-fade-in")
}

// Установка иконки черепа на вкладку браузера
const setSkullFavicon = () => {
    const canvas = document.createElement('canvas')
    canvas.width = 64
    canvas.height = 64
    const ctx = canvas.getContext('2d')
    ctx.font = '52px serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('💀', 32, 36)

    let link = document.querySelector("link[rel~='icon']")
    if (!link) {
        link = document.createElement('link')
        link.rel = 'icon'
        document.head.appendChild(link)
    }
    link.href = canvas.toDataURL('image/png')
}
setSkullFavicon()
