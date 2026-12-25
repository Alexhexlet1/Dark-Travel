export class TorchLighting {
    constructor(imgElement) {
        this.wrapper = imgElement?.parentElement
        this.embers = []
        this.init()
    }

    init() {
        if (!this.wrapper || this.wrapper.querySelector('.torch-ember')) return

        this.wrapper.style.position = 'relative'
        this.wrapper.style.overflow = 'hidden'

        // Создаём 8 плавающих угольков поверх картинки
        for (let i = 0; i < 8; i++) {
            const ember = document.createElement('span')
            ember.className = 'torch-ember'
            ember.style.left = `${12 + Math.random() * 76}%`
            ember.style.animationDuration = `${3.2 + Math.random() * 3.5}s`
            ember.style.animationDelay = `${Math.random() * 4}s`
            this.wrapper.appendChild(ember)
            this.embers.push(ember)
        }
    }

    // Меняем только цвет самих искр в зале Темного Шута, картинку не трогаем
    updateRoom(roomKey) {
        const isJester = roomKey === 'darkJester'
        this.embers.forEach((ember) => {
            ember.classList.toggle('jester-ember', isJester)
        })
    }
}
