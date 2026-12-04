const hpBar = document.getElementById('hp-bar')
const mpBar = document.getElementById('mp-bar')
const goldVal = document.getElementById('gold-val')
const locationImg = document.getElementById('location-img')
const storyText = document.getElementById('story-text')
const actionButtons = document.getElementById('action-buttons')
const logContainer = document.getElementById('log-container')

const updateUI = () => {
    player.hp = Math.max(0, Math.min(100, player.hp))
    player.mp = Math.max(0, Math.min(100, player.mp))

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
    storyText.textContent = "Вы погибли в темных глубинах коридора... Ваше приключение окончено."
    actionButtons.innerHTML = '<button class="btn" id="retry-btn">Воскреснуть</button>'
    pushToLog("Вы испустили дух...", "damage")
    
    document.getElementById('retry-btn').addEventListener('click', resetGame)
}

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
    logContainer.innerHTML = '<p class="log-row system">Вы восстали из пепла и вошли в склеп...</p>'

    document.getElementById("game-page").classList.add("hidden")
    document.getElementById("landing-page").classList.remove("hidden")
    document.getElementById("nav-play-btn").classList.remove("active")
    document.getElementById("nav-main-btn").classList.add("active")
}

actionButtons.addEventListener('click', (event) => {
    if (!event.target.classList.contains('btn')) return

    const btnIndex = event.target.dataset.index
    const currentRoomData = dungeonMap[player.currentRoom]
    const clickedButton = currentRoomData.buttons[btnIndex]

    const executeAction = () => {
        if (clickedButton.hpEffect) player.hp += clickedButton.hpEffect
        if (clickedButton.mpEffect) player.mp += clickedButton.mpEffect
        if (clickedButton.goldReward) {
            player.gold += clickedButton.goldReward
            clickedButton.goldReward = 0 
        }

        let logType = "normal"
        if (clickedButton.hpEffect && clickedButton.hpEffect < 0) logType = "damage"
        if (clickedButton.goldReward > 0) logType = "system"
        
        pushToLog(clickedButton.log, logType)

        if (clickedButton.action === "move") {
            goToRoom(clickedButton.target)
        } else if (clickedButton.action === "reset") {
            resetGame()
        }

        updateUI()
    }

    if (currentDifficulty === "nikita" && clickedButton.action !== "reset") {
        const quizModal = document.getElementById("quiz-modal")
        const quizQuestion = document.getElementById("quiz-question")
        const quizAnswers = document.getElementById("quiz-answers")
        
        const randomQ = domQuestions[Math.floor(Math.random() * domQuestions.length)]
        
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
                    player.hp -= 50
                    updateUI()
                }
            })
            quizAnswers.appendChild(ansBtn)
        })
    } else {
        executeAction()
    }
})
