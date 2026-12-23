import { pushToLog } from './logger.js'
import { bgMusic } from './audio.js'

const landingPage = document.getElementById("landing-page")
const gamePage = document.getElementById("game-page")
const navMainBtn = document.getElementById("nav-main-btn")
const navPlayBtn = document.getElementById("nav-play-btn")
const navAboutBtn = document.getElementById("nav-about-btn")
const navCreditsBtn = document.getElementById("nav-credits-btn")

export const openMain = () => {
    gamePage.classList.add("hidden")
    landingPage.classList.remove("hidden")
    navPlayBtn.classList.remove("active")
    navMainBtn.classList.add("active")
    if (navAboutBtn) navAboutBtn.classList.remove("active")
    if (navCreditsBtn) navCreditsBtn.classList.remove("hidden")
}

export const initNavigation = (gameStore, resetGame, updateUI, goToRoom) => {
    const guideModal = document.getElementById("guide-modal")
    const aboutModal = document.getElementById("about-modal")
    const kishModal = document.getElementById("kish-modal")
    const creditsOverlay = document.getElementById("credits-overlay")

    const navGuideBtn = document.getElementById("nav-guide-btn")
    const heroStartBtn = document.getElementById("hero-start-btn")
    const closeGuideBtn = document.getElementById("close-guide-btn")
    const closeAboutBtn = document.getElementById("close-about-btn")
    const closeKishBtn = document.getElementById("close-kish-btn")

    const chapterModal = document.getElementById("chapter-modal")
    const closeChapterBtn = document.getElementById("close-chapter-btn")

    if (closeChapterBtn && chapterModal) {
        closeChapterBtn.addEventListener("click", () => chapterModal.classList.add("hidden"))
    }
    
    const diffButtons = document.querySelectorAll(".diff-btn")
    const diffIndicator = document.getElementById("difficulty-indicator")

    const header = document.querySelector("header")
    const footer = document.querySelector("footer")

    diffButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            diffButtons.forEach(b => b.classList.remove("active"))
            btn.classList.add("active")
            gameStore.setDifficulty(btn.dataset.diff)
        })
    })

    const openGame = () => {
        if (gameStore.currentDifficulty === "easy") {
            alert("Ха! Слабакам здесь не место! В Darkest Corridor легкие приключения недоступны. Настоящие герои выбирают хардкор. Возвращайся, когда перестанешь бояться шорохов в темноте!")
            return
        }
        
        bgMusic.play()

        landingPage.classList.add("hidden")
        gamePage.classList.remove("hidden")
        navMainBtn.classList.remove("active")
        if (navAboutBtn) navAboutBtn.classList.remove("active")
        if (navCreditsBtn) navCreditsBtn.classList.add("hidden")
        navPlayBtn.classList.add("active")
        
        resetGame()

        if (gameStore.currentDifficulty === "normal") {
            diffIndicator.textContent = "Сложность: Нормальная"
        }
        
        if (gameStore.currentDifficulty === "nikita") {
            diffIndicator.textContent = "Сложность: Я — Никита"
            
            pushToLog("Запуск протокола 'Я — Никита'...", "system")
            pushToLog("Сканирование структуры страниц колледжа...", "system")
            pushToLog("И заставлял страдать... Ловушки активированы!", "damage")
            pushToLog("ПОДКЛЮЧЕН МОДУЛЬ 'ПРОКЛЯТЫЙ СТАРЫЙ DOM' v19.80", "damage")

            if (kishModal) {
                kishModal.classList.remove("hidden")
            }
        }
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

    if (closeKishBtn && kishModal) {
        closeKishBtn.addEventListener("click", () => kishModal.classList.add("hidden"))
    }

    // Открытие титров:
    if (navCreditsBtn && creditsOverlay) {
        navCreditsBtn.addEventListener("click", () => {
            const crawl = creditsOverlay.querySelector(".credits-crawl")
            if (crawl) {
                crawl.style.animation = "none"
                crawl.offsetHeight
                crawl.style.animation = ""
            }
        
            // Прячем интерфейс главного экрана, оставляя только фон
            if (landingPage) landingPage.classList.add("hidden")
            if (header) header.classList.add("hidden")
            if (footer) footer.classList.add("hidden")
        
            creditsOverlay.classList.remove("hidden")
        })
    }

    // Закрытие титров по клику в любое место:
    if (creditsOverlay) {
        creditsOverlay.addEventListener("click", () => {
            creditsOverlay.classList.add("hidden")
        
            // Возвращаем главный экран и меню обратно
            if (landingPage) landingPage.classList.remove("hidden")
            if (header) header.classList.remove("hidden")
            if (footer) footer.classList.remove("hidden")
        })
    }

    window.addEventListener("click", (e) => {
        if (e.target === guideModal) guideModal.classList.add("hidden")
        if (e.target === aboutModal) aboutModal.classList.add("hidden")
        if (e.target === kishModal) kishModal.classList.add("hidden")
        if (e.target === chapterModal) chapterModal.classList.add("hidden")
    })

    updateUI()
    goToRoom("start")
}
