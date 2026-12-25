import { dungeonMap } from './rooms.js'
import { initInventory, updateInventoryUI } from './inventory.js'
import { QuizManager } from './quiz.js'
import { pushToLog, clearLog } from './logger.js'
import { gameOver } from './gameover.js'
import { Hero, Backpack, GameConfig, LootTracker } from './state.js'
import { initNavigation, openMain } from './navigation.js'
import { renderStoryText, playActionEffect, showFloatingNumbers, changeRoomImage } from './effects.js'
import { SFX } from './sfx.js'

export class Game {
    constructor() {
        this.hpBar = document.getElementById('hp-bar')
        this.mpBar = document.getElementById('mp-bar')
        this.goldVal = document.getElementById('gold-val')
        this.locationImg = document.getElementById('location-img')
        this.storyText = document.getElementById('story-text')
        this.actionButtons = document.getElementById('action-buttons')
        this.gameContainer = document.querySelector('.game-container') //эффекты
       
        this.player = new Hero() //создает объект состояния игрока: здоровье, мана, золото
        this.inventory = new Backpack() //создает объект инвентаря: алхимические ингридиенты и т.д.
        this.gameStore = new GameConfig() //устаналивает нормальный режим сложности и есть метод для изменения сложности в файле state.js
        this.quiz = new QuizManager() //создаем объект викторины для высокого уровня сложности
        this.lootTracker = new LootTracker() //отслеживает собранный лут в локациях
    }

    init() {
        this.bindEvents()
        initInventory(this.player, this.inventory, () => this.updateUI())
        initNavigation(
            this.gameStore, 
            () => this.reset(), 
            () => this.updateUI(), 
            (roomKey) => this.goToRoom(roomKey)
        )
    }

    updateUI() {
        //просто страховка на случай, если вышли со здоровьем и маной за пределы шкал, можно убрать из текущей версии
        this.player.modifyHp(0)
        this.player.modifyMp(0)

        this.hpBar.style.width = this.player.hp + '%'
        this.mpBar.style.width = this.player.mp + '%'
        this.goldVal.textContent = this.player.gold

        if (this.player.hp <= 0) {
            gameOver(() => this.reset())
        }
    }

    goToRoom(roomKey) {
        let room = dungeonMap[roomKey]

        // Если в комнате есть босс и он уже повержен — сразу показываем комнату после боя
        if (room.bossId && this.lootTracker.collected.includes(room.bossId)) {
            roomKey = room.clearedTarget
            room = dungeonMap[roomKey]
        }

        // Если игрок только что попал в комнату победы над боссом — запоминаем это
        if (roomKey === "cryptWin") this.lootTracker.collect("crypt_boss")
        if (roomKey === "towerWin") this.lootTracker.collect("tower_boss")
        if (roomKey === "vineWin") this.lootTracker.collect("vine_boss")


        this.player.currentRoom = roomKey
        renderStoryText(this.storyText, room.text) //печать текста
        changeRoomImage(this.locationImg, room.img)

        // Если в комнате живой босс — он смеется через 350 мс после входа
        if (room.bossId) {
            setTimeout(() => SFX.enemyAppear(roomKey), 350)
        }

        this.actionButtons.innerHTML = ""

        room.buttons.forEach((btnData, index) => {
            const button = document.createElement('button')
            button.classList.add('btn')
            button.textContent = btnData.text
            button.dataset.index = index 
            this.actionButtons.appendChild(button)
        })
    }

    reset() {
        this.player.reset()
        this.inventory.reset()
        this.lootTracker.reset()
        
        updateInventoryUI(this.inventory)
        
        this.updateUI()
        this.goToRoom("start")
        clearLog("Вы восстали из пепла и вошли в склеп...")
    }

    bindEvents() {
        this.actionButtons.addEventListener('click', (event) => {
            if (!event.target.classList.contains('btn')) return

            const btnIndex = event.target.dataset.index
            const currentRoomData = dungeonMap[this.player.currentRoom]
            const clickedButton = currentRoomData.buttons[btnIndex]

            // Проверка на закрытую дверь (требуется ключ в инвентаре)
            if (clickedButton.requiredKey && !this.inventory.keys[clickedButton.requiredKey]) {
                pushToLog(clickedButton.lockedLog || "Дверь заперта. Нужен подходящий ключ.", "damage")
                return
            }

            // Проверка на нехватку маны (если кнопка тратит ману)
            if (clickedButton.mpEffect && clickedButton.mpEffect < 0) {
                const manaCost = Math.abs(clickedButton.mpEffect)
                if (this.player.mp < manaCost) {
                    pushToLog(`Недостаточно маны! Требуется ${manaCost} MP (у вас ${this.player.mp} MP).`, "damage")
                    return
                }
            }

            // Проверка на требование предмета в экипировке (например, Амулета)
            if (clickedButton.requiredEquip) {
                const { slot, name, lockedLog } = clickedButton.requiredEquip
                if (this.inventory.equipment[slot] !== name) {
                    pushToLog(lockedLog || `Для этого действия требуется: ${name}.`, "damage")
                    return
                }

            // Проверка на закрытую дверь
            if (clickedButton.requiredKey && !this.inventory.keys[clickedButton.requiredKey]) {
                SFX.locked()
                pushToLog(clickedButton.lockedLog || "Дверь заперта. Нужен подходящий ключ.", "damage")
                return
            }

            // Проверка на нехватку маны
            if (clickedButton.mpEffect && clickedButton.mpEffect < 0) {
                const manaCost = Math.abs(clickedButton.mpEffect)
                if (this.player.mp < manaCost) {
                    SFX.locked()
                    pushToLog(`Недостаточно маны! Требуется ${manaCost} MP (у вас ${this.player.mp} MP).`, "damage")
                    return
                }
            }

            // Проверка на требование экипировки
            if (clickedButton.requiredEquip) {
                const { slot, name, lockedLog } = clickedButton.requiredEquip
                if (this.inventory.equipment[slot] !== name) {
                    SFX.locked()
                    pushToLog(lockedLog || `Для этого действия требуется: ${name}.`, "damage")
                     return
                }
            }

            SFX.click()
            }

            const executeAction = () => {
                let rewarded = false

                if (clickedButton.action === "loot" && clickedButton.lootId) {
                    if (this.lootTracker.collect(clickedButton.lootId)) {
                        rewarded = true
                        if (typeof clickedButton.goldReward === 'number') {
                            this.player.modifyGold(clickedButton.goldReward)
                        }
                        if (clickedButton.potionReward) {
                            this.inventory.addPotion(clickedButton.potionReward, 1)
                            updateInventoryUI(this.inventory)
                        }
                        if (clickedButton.equipReward) {
                            this.inventory.equip(clickedButton.equipReward.slot, clickedButton.equipReward.name)
                            updateInventoryUI(this.inventory)
                        }
                        if (clickedButton.keyReward) {
                            this.inventory.addKey(clickedButton.keyReward)
                            updateInventoryUI(this.inventory)
                        }
                        if (clickedButton.hpEffect) this.player.modifyHp(clickedButton.hpEffect)
                        if (clickedButton.mpEffect) this.player.modifyMp(clickedButton.mpEffect)
                    }
                } else {
                    if (clickedButton.hpEffect) this.player.modifyHp(clickedButton.hpEffect)
                    if (clickedButton.mpEffect) this.player.modifyMp(clickedButton.mpEffect)
                }

                //вызов эффектов
                // Собираем строгую очередь звуков, чтобы они не смешивались
                const soundQueue = []

                // 1. Сначала звук самого действия (открытие замка, удар или молния)
                if (clickedButton.requiredKey) {
                    soundQueue.push({ fn: () => SFX.unlock(), wait: 400 })
                }
                if (clickedButton.hpEffect && clickedButton.hpEffect < 0) {
                    soundQueue.push({ fn: () => SFX.damage(), wait: 450 })
                }
                if (clickedButton.mpEffect && clickedButton.mpEffect < 0) {
                    soundQueue.push({ fn: () => SFX.magic(), wait: 650 })
                }

                // 2. Затем реакция цели: если переход в комнату победы — крик смерти босса
                if (clickedButton.action === "move" && ["cryptWin", "towerWin", "vineWin"].includes(clickedButton.target)) {
                    soundQueue.push({ fn: () => SFX.enemyDeath(clickedButton.target), wait: 650 })
                }

                // 3. Затем полученные награды строго по очереди (с паузой 550 мс между вещами)
                if (rewarded) {
                    if (clickedButton.keyReward) {
                        soundQueue.push({ fn: () => SFX.key(), wait: 550 })
                    }
                    if (clickedButton.equipReward) {
                        soundQueue.push({ fn: () => SFX.amulet(), wait: 750 })
                    }
                    if (clickedButton.potionReward) {
                        soundQueue.push({ fn: () => SFX.item(), wait: 450 })
                    }
                    if (clickedButton.goldReward) {
                        soundQueue.push({ fn: () => SFX.coin(), wait: 500 })
                    }
                }

                SFX.sequence(soundQueue)


                if (clickedButton.action !== "loot" || rewarded) {
                    showFloatingNumbers(this.locationImg.parentElement, {
                        hpEffect: clickedButton.hpEffect,
                        mpEffect: clickedButton.mpEffect,
                        goldReward: rewarded ? clickedButton.goldReward : 0
                    })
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
                    this.goToRoom(clickedButton.target)
                } else if (clickedButton.action === "reset") {
                    this.reset()
                    openMain()
                } else if (clickedButton.action === "chapter_end") {
                    const chapterModal = document.getElementById("chapter-modal")
                    if (chapterModal) chapterModal.classList.remove("hidden")
                }

                this.updateUI()
            }


            const isBackBtn = clickedButton.text.toLowerCase().includes("назад")

            //Если игра на высоком уровне сложности и нажата кнопка, кроме кнопок ведущих назад, то активируется викторина из quiz.js
            if (this.gameStore.currentDifficulty === "nikita" && clickedButton.action !== "reset" && !isBackBtn) {
                this.quiz.showQuiz(
                    () => {
                        pushToLog("Правильный ответ! Никита подтверждает ваши знания DOM.", "system")
                        executeAction()
                        //правильный ответ и переход в следующую локацию или успешное действие на текущей лоакации
                    },
                    () => {
                        pushToLog("Неверно! Вы забыли базу DOM, ловушка наносит колоссальный урон (-50 HP).", "damage")
                        this.player.modifyHp(-50)
                        this.updateUI()
                        //неправильный ответ и урон здоровью и обновление пользовательского интерфейса
                    }
                )
            } else {
                executeAction()
                //переход в другую локацию на среднем уровне сложности
            }
        })
    }
}
