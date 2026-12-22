import { pushToLog } from './logger.js'
import { openMain } from './navigation.js'

const storyText = document.getElementById('story-text')
const actionButtons = document.getElementById('action-buttons')

export const gameOver = (resetGame) => {
    storyText.textContent = "Вы погибли в темных глубинах коридора... Ваше приключение окончено."
    actionButtons.innerHTML = '<button class="btn" id="retry-btn">Воскреснуть</button>'
    pushToLog("Вы испустили дух...", "damage")
    
    document.getElementById('retry-btn').addEventListener('click', () => {
        resetGame()
        openMain()
    })
}
