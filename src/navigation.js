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

    const openGame = () => {
        landingPage.classList.add("hidden")
        gamePage.classList.remove("hidden")
        navMainBtn.classList.remove("active")
        if (navAboutBtn) navAboutBtn.classList.remove("active")
        navPlayBtn.classList.add("active")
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
