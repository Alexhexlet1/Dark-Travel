// Звуковой синтезатор на Web Audio API (заглушка до прихода композитора)
let audioCtx = null

const getContext = () => {
    if (!audioCtx) {
        const AudioContext = window.AudioContext || window.webkitAudioContext
        audioCtx = new AudioContext()
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume()
    }
    return audioCtx
}

// Базовый генератор ноты с затуханием
const playTone = (freq, type, duration, delay = 0, vol = 0.15, slideTo = null) => {
    try {
        const ctx = getContext()
        const startTime = ctx.currentTime + delay
        const osc = ctx.createOscillator()
        const gain = ctx.createGain()

        osc.type = type
        osc.frequency.setValueAtTime(freq, startTime)
        if (slideTo) {
            osc.frequency.exponentialRampToValueAtTime(slideTo, startTime + duration)
        }

        gain.gain.setValueAtTime(vol, startTime)
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration)

        osc.connect(gain)
        gain.connect(ctx.destination)

        osc.start(startTime)
        osc.stop(startTime + duration)
    } catch (e) {
        // Игнорируем, если браузер заблокировал звук до первого клика
    }
}

export const SFX = {
    // Глухой металлический клик кнопки
    click() {
        playTone(190, 'triangle', 0.06, 0, 0.1, 70)
    },

    // Звон золотых монет
    coin() {
        playTone(987, 'sine', 0.12, 0, 0.14)
        playTone(1318, 'sine', 0.25, 0.07, 0.14)
    },

    // Подбор ключа (металлический перезвон)
    key() {
        playTone(660, 'triangle', 0.1, 0, 0.15)
        playTone(880, 'triangle', 0.12, 0.08, 0.15)
        playTone(1320, 'sine', 0.25, 0.16, 0.15)
    },

    // Подбор склянки / экипировки
    item() {
        playTone(440, 'sine', 0.12, 0, 0.14, 660)
    },

    // Бульканье зелья при лечении / восстановлении маны
    potion() {
        playTone(300, 'sine', 0.08, 0, 0.15, 520)
        playTone(380, 'sine', 0.08, 0.09, 0.15, 650)
        playTone(460, 'sine', 0.14, 0.18, 0.15, 780)
    },

    // Скрежет замка при открытии двери ключом
    unlock() {
        playTone(140, 'sawtooth', 0.14, 0, 0.16, 90)
        playTone(220, 'square', 0.12, 0.14, 0.12, 310)
    },

    // Ошибка / дверь заперта / нет маны
    locked() {
        playTone(110, 'sawtooth', 0.12, 0, 0.16, 85)
        playTone(95, 'sawtooth', 0.16, 0.13, 0.16, 70)
    },

    // Получение урона героем
    damage() {
        playTone(130, 'sawtooth', 0.25, 0, 0.22, 42)
    },

    // Применение магии
    magic() {
        playTone(320, 'sine', 0.35, 0, 0.16, 880)
        playTone(480, 'triangle', 0.35, 0.05, 0.12, 1120)
    },

    // Уникальные звуки появления врагов
    enemyAppear(roomKey) {
        if (roomKey === 'crypt') {
            // Страж Склепа: сухой костяной перестук
            playTone(280, 'square', 0.05, 0, 0.12, 140)
            playTone(340, 'square', 0.05, 0.08, 0.12, 160)
            playTone(220, 'square', 0.08, 0.16, 0.12, 90)
        } else if (roomKey === 'tower') {
            // Нетопырь: высокий ультразвуковой визг
            playTone(1650, 'sawtooth', 0.18, 0, 0.1, 950)
            playTone(1850, 'sawtooth', 0.22, 0.14, 0.1, 800)
        } else if (roomKey === 'vineMonster') {
            // Винный монстр: низкий булькающий рык
            playTone(95, 'sawtooth', 0.3, 0, 0.2, 55)
            playTone(180, 'sine', 0.15, 0.1, 0.14, 340)
        }
    },

    // Звук гибели врагов при переходе в комнату победы
    enemyDeath(winRoomKey) {
        if (winRoomKey === 'cryptWin') {
            // Рассыпающиеся кости скелета
            playTone(320, 'square', 0.06, 0, 0.14, 120)
            playTone(250, 'square', 0.06, 0.07, 0.14, 90)
            playTone(180, 'square', 0.08, 0.14, 0.14, 60)
            playTone(120, 'square', 0.12, 0.21, 0.14, 40)
        } else if (winRoomKey === 'towerWin') {
            // Падающий визг нетопыря
            playTone(1400, 'sawtooth', 0.45, 0, 0.13, 220)
        } else if (winRoomKey === 'vineWin') {
            // Разрушение бочки и шипение
            playTone(130, 'sawtooth', 0.35, 0, 0.2, 35)
            playTone(500, 'sine', 0.25, 0.15, 0.1, 150)
        }
    }
}
    