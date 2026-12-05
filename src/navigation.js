document.addEventListener("DOMContentLoaded", () => {
    const landingPage = document.getElementById("landing-page")
    const gamePage = document.getElementById("game-page")
    const guideModal = document.getElementById("guide-modal")
    const aboutModal = document.getElementById("about-modal")

    const navMainBtn = document.getElementById("nav-main-btn")
    const navGuideBtn = document.getElementById("nav-guide-btn")
    const navAboutBtn = document.getElementById("nav-about-btn")
    const navPlayBtn = document.getElementById("nav-play-btn")
    const heroStartBtn = document.getElementById("hero-start-btn")
    const closeGuideBtn = document.getElementById("close-guide-btn")
    const closeAboutBtn = document.getElementById("close-about-btn")
    
    const diffButtons = document.querySelectorAll(".diff-btn")
    const diffIndicator = document.getElementById("difficulty-indicator")

    diffButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            diffButtons.forEach(b => b.classList.remove("active"))
            btn.classList.add("active")
            currentDifficulty = btn.dataset.diff
        })
    })

    const resetGame = () => {
        player.hp = 100
        player.mp = 80
        player.gold = 150
        inventory.hpPotions = 2
        inventory.mpPotions = 1
        
        document.getElementById('potion-hp').textContent = `🧪 Зелье ОЗ (${inventory.hpPotions})`
        document.getElementById('potion-mp').textContent = `🧪 Зелье ОМ (${inventory.mpPotions})`
        
        updateUI()
        goToRoom("start")
        document.getElementById('log-container').innerHTML = '<p class="log-row system">Вы восстали из пепла и вошли в склеп...</p>'
    }

         const openGame = () => {
        if (currentDifficulty === "easy") {
            alert("Ха! Слабакам здесь не место! В Darkest Corridor легкие приключения недоступны. Настоящие герои выбирают хардкор. Возвращайся, когда перестанешь бояться шорохов в темноте!")
            return
        }

        landingPage.classList.add("hidden")
        gamePage.classList.remove("hidden")
        navMainBtn.classList.remove("active")
        if (navAboutBtn) navAboutBtn.classList.remove("active")
        navPlayBtn.classList.add("active")
        
        if (currentDifficulty === "normal") {
            diffIndicator.textContent = "Сложность: Нормальная"
            resetGame()
        }
        
        if (currentDifficulty === "nikita") {
            diffIndicator.textContent = "Сложность: Я — Никита"
            resetGame()
            
            pushToLog("Запуск протокола 'Я — Никита'...", "system")
            pushToLog("Сканирование структуры страниц колледжа...", "system")
            pushToLog("И заставлял страдать... Ловушки активированы!", "damage")
            pushToLog("ПОДКЛЮЧЕН МОДУЛЬ 'ПРОКЛЯТЫЙ СТАРЫЙ DOM' v19.80", "damage")

            const kishModal = document.getElementById("kish-modal")
            const closeKishBtn = document.getElementById("close-kish-btn")

            if (kishModal) {
                kishModal.classList.remove("hidden")
            }

            if (closeKishBtn && kishModal) {
                closeKishBtn.addEventListener("click", () => {
                    kishModal.classList.add("hidden")
                })
            }
        }
    }

    const openMain = () => {
        gamePage.classList.add("hidden")
        landingPage.classList.remove("hidden")
        navPlayBtn.classList.remove("active")
        navMainBtn.classList.add("active")
        if (navAboutBtn) navAboutBtn.classList.remove("active")
    }

    if (heroStartBtn) heroStartBtn.addEventListener("click", openGame)
    if (navPlayBtn) navPlayBtn.addEventListener("click", openGame)
    if (navMainBtn) navMainBtn.addEventListener("click", openMain)

    if (navGuideBtn) {
        navGuideBtn.addEventListener("click", () => guideModal.classList.remove("hidden"))
    }
    if (closeGuideBtn) {
        closeGuideBtn.addEventListener("click", () => guideModal.classList.add("hidden"))
    }

    if (navAboutBtn) {
        navAboutBtn.addEventListener("click", () => aboutModal.classList.remove("hidden"))
    }
    if (closeAboutBtn) {
        closeAboutBtn.addEventListener("click", () => aboutModal.classList.add("hidden"))
    }

    window.addEventListener("click", (e) => {
        if (e.target === guideModal) guideModal.classList.add("hidden")
        if (e.target === aboutModal) aboutModal.classList.add("hidden")
    })

    updateUI()
    goToRoom("start")
})
