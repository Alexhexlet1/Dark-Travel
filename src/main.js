import { dungeonMap } from './rooms.js'
import { Hero, Backpack, GameConfig } from './state.js'
import { domQuestions } from './questions.js'
import { initInventory } from './inventory.js'
import { initNavigation } from './navigation.js'

const hpBar = document.getElementById('hp-bar')
const mpBar = document.getElementById('mp-bar')
const goldVal = document.getElementById('gold-val')
const locationImg = document.getElementById('location-img')
const storyText = document.getElementById('story-text')
const actionButtons = document.getElementById('action-buttons')
const logContainer = document.getElementById('log-container')

let player = new Hero()
let inventory = new Backpack()
const gameStore = new GameConfig()
let availableQuestions = [...domQuestions]

const bgMusic = new Audio('./audio/mainTheme.mp3')
bgMusic.loop = true
bgMusic.volume = 0.4

const updateUI = () => {
    player.modifyHp(0)
    player.modifyMp(0)

    hpBar.style.width = player.hp + '%'
    mpBar.style.width = player.mp + '%'
    goldVal.textContent = player.gold

    if (player.hp <= 0) {
        gameOver()
    }
}

const pushToLog = (message, type = "normal") => {
    const row = document.createElement('p')
    row.classList.add('log-row')
    if (type !== "normal") row.classList.add(type)
    
    row.textContent = `[${new Date().toLocaleTimeString()}] ${message}`
    logContainer.appendChild(row)
    logContainer.scrollTop = logContainer.scrollHeight
}

const goToRoom = (roomKey) => {
    player.currentRoom = roomKey
    const room = dungeonMap[roomKey]

    storyText.textContent = room.text
    locationImg.src = room.img

    actionButtons.innerHTML = ""

    room.buttons.forEach((btnData, index) => {
        const button = document.createElement('button')
        button.classList.add('btn')
        button.textContent = btnData.text
        button.dataset.index = index 
        actionButtons.appendChild(button)
    })
}

const gameOver = () => {
    //bgMusic.pause()
    storyText.textContent = "Вы погибли в темных глубинах коридора... Ваше приключение окончено."
    actionButtons.innerHTML = '<button class="btn" id="retry-btn">Воскреснуть</button>'
    pushToLog("Вы испустили дух...", "damage")
    
    document.getElementById('retry-btn').addEventListener('click', () => {
        resetGame()
        document.getElementById("game-page").classList.add("hidden")
        document.getElementById("landing-page").classList.remove("hidden")
        document.getElementById("nav-play-btn").classList.remove("active")
        document.getElementById("nav-main-btn").classList.add("active")
    })
}

const resetGame = () => {
    player.reset()
    inventory.reset()
    
    document.getElementById('potion-hp').textContent = `🧪 Зелье ОЗ (${inventory.hpPotions})`
    document.getElementById('potion-mp').textContent = `🧪 Зелье ОМ (${inventory.mpPotions})`
    
    updateUI()
    goToRoom("start")
    logContainer.innerHTML = '<p class="log-row system">Вы восстали из пепла и вошли в склеп...</p>'
}

actionButtons.addEventListener('click', (event) => {
    if (!event.target.classList.contains('btn')) return

    const btnIndex = event.target.dataset.index
    const currentRoomData = dungeonMap[player.currentRoom]
    const clickedButton = currentRoomData.buttons[btnIndex]

    const executeAction = () => {
        if (clickedButton.hpEffect) player.modifyHp(clickedButton.hpEffect)
        if (clickedButton.mpEffect) player.modifyMp(clickedButton.mpEffect)
        
        let rewarded = false
        if (typeof clickedButton.goldReward === 'number' && clickedButton.lootId) {
            if (!player.collectedLoots.includes(clickedButton.lootId)) {
                player.modifyGold(clickedButton.goldReward)
                player.collectedLoots.push(clickedButton.lootId)
                rewarded = true
            }
        }

        let logType = "normal"
        if (clickedButton.hpEffect && clickedButton.hpEffect < 0) logType = "damage"
        if (rewarded) logType = "system"
        
        if (clickedButton.action === "loot" && !rewarded) {
            pushToLog("Здесь больше ничего нет.", "normal")
        } else {
            pushToLog(clickedButton.log, logType)
        }

        if (clickedButton.action === "move") {
            goToRoom(clickedButton.target)
        } else if (clickedButton.action === "reset") {
            resetGame()
            document.getElementById("game-page").classList.add("hidden")
            document.getElementById("landing-page").classList.remove("hidden")
            document.getElementById("nav-play-btn").classList.remove("active")
            document.getElementById("nav-main-btn").classList.add("active")
        }

        updateUI()
    }

    const isBackBtn = clickedButton.text.toLowerCase().includes("назад")

    if (gameStore.currentDifficulty === "nikita" && clickedButton.action !== "reset" && !isBackBtn) {
        const quizModal = document.getElementById("quiz-modal")
        const quizQuestion = document.getElementById("quiz-question")
        const quizAnswers = document.getElementById("quiz-answers")
        
        if (availableQuestions.length === 0) {
            availableQuestions = [...domQuestions] // Если все 100 вопросов кончились, обновляем пул
        }

        const randomIdx = Math.floor(Math.random() * availableQuestions.length) //Стандартный рандомайзер для игр
        const randomQ = availableQuestions[randomIdx]
        availableQuestions.splice(randomIdx, 1) // Удаляем этот вопрос, чтобы он больше не выпал. Метод .splice(x,y) удаляет в массиве 'y' количество элементов, начиная с индекса 'x'
        
        quizQuestion.textContent = randomQ.q
        quizAnswers.innerHTML = ""
        quizModal.classList.remove("hidden")

        randomQ.a.forEach((answerText, idx) => {
            const ansBtn = document.createElement("button")
            ansBtn.classList.add("btn")
            ansBtn.textContent = answerText
            ansBtn.dataset.answerIndex = idx
            
            ansBtn.addEventListener("click", (e) => {
                quizModal.classList.add("hidden")
                const chosenIdx = Number(e.target.dataset.answerIndex)
                
                if (chosenIdx === randomQ.right) {
                    pushToLog("Правильный ответ! Никита подтверждает ваши знания DOM.", "system")
                    executeAction()
                } else {
                    pushToLog("Неверно! Вы забыли базу DOM, ловушка наносит колоссальный урон (-50 HP).", "damage")
                    player.modifyHp(-50)
                    updateUI()
                }
            })
            quizAnswers.appendChild(ansBtn)
        })
    } else {
        executeAction()
    }
})

initInventory(player, inventory, updateUI, pushToLog)
initNavigation(gameStore, resetGame, updateUI, goToRoom, pushToLog, bgMusic)
