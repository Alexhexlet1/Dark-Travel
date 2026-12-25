// Звуковой синтезатор на Web Audio API (заглушка до прихода композитора)
let audioCtx = null

const playFile = (path, vol = 0.6) => {
    try {
        const audio = new Audio(path)
        audio.volume = vol
        audio.play()
    } catch (e) {}
}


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

    // Вариант 2: Россыпь монет по камню (Diablo / Darkest Dungeon)
    coin() {
        const drops = [
            { freq: 1850, delay: 0.00, dur: 0.18 },
            { freq: 2400, delay: 0.04, dur: 0.15 },
            { freq: 1620, delay: 0.09, dur: 0.22 },
            { freq: 2950, delay: 0.13, dur: 0.14 },
            { freq: 2100, delay: 0.19, dur: 0.28 },
            { freq: 3200, delay: 0.24, dur: 0.32 }
        ]
        drops.forEach(d => {
            playTone(d.freq, 'sine', d.dur, d.delay, 0.12)
            playTone(d.freq * 1.41, 'triangle', d.dur * 0.6, d.delay, 0.05)
        })
    },

    // Таинственный звук ключа (переливающийся минорный аккорд с хрустальным эхом)
    key() {
        const notes = [587.33, 698.46, 880.00, 1174.66, 1396.91] // Ре-минорный перелив вверх
        notes.forEach((freq, i) => {
            const delay = i * 0.065
            playTone(freq, 'sine', 0.45, delay, 0.12)
            playTone(freq * 2, 'triangle', 0.25, delay + 0.02, 0.04) // высокий мистический отзвук
        })
    },

    // Зловещий звук амулета (глубокий гул бездны + тревожный тритон)
    amulet() {
        // Низкий давящий бас
        playTone(65.41, 'sawtooth', 0.9, 0, 0.18, 48)
        playTone(98.00, 'triangle', 0.85, 0.05, 0.15, 73.42)
        // Зловещий диссонанс (тритон)
        playTone(277.18, 'sine', 0.75, 0.12, 0.10, 261.63)
        playTone(392.00, 'sawtooth', 0.65, 0.15, 0.06, 369.99)
    },

    // Обычный предмет / склянка
    item() {
        playTone(440, 'sine', 0.14, 0, 0.14, 660)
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

    // Тяжелый удар при получении урона (лязг/хруст + глубокий низкий толчок)
    damage() {
        // 1. Глубокий тяжелый басовый удар (отдача в тело)
        playTone(110, 'sine', 0.35, 0, 0.32, 32)
        // 2. Грубый рычащий обертон удара
        playTone(85, 'sawtooth', 0.25, 0, 0.20, 38)
        // 3. Короткий резкий металлический/костяной щелчок в момент контакта
        playTone(420, 'square', 0.06, 0, 0.14, 95)
        // 4. Глухое эхо от удара с микрозадержкой
        playTone(65, 'triangle', 0.30, 0.05, 0.18, 28)
    },

    // Удар молнии (резкий электрический разряд + треск искр + раскат грома)
    magic() {
        // 1. Мгновенный высокочастотный пробой электрической дуги
        playTone(2200, 'sawtooth', 0.14, 0, 0.18, 180)
        playTone(1450, 'square', 0.18, 0.02, 0.12, 110)

        // 2. Яркий треск электрических искр
        playNoise(0.28, 0, 0.26, 2800)

        // 3. Глухой раскат грома вдогонку за вспышкой
        playNoise(0.65, 0.08, 0.30, 320)
        playTone(85, 'sine', 0.55, 0.08, 0.25, 32)
    },

    // Зловещий смех монстров при встрече («Ха-ха-ха-ха!»)
    enemyAppear(roomKey) {
        if (roomKey === 'crypt') {
            // Страж Склепа: сухой костяной хохот (4 нисходящих «слога»)
            const laughs = [320, 280, 240, 190]
            laughs.forEach((freq, i) => {
                const delay = i * 0.14
                playTone(freq, 'sawtooth', 0.11, delay, 0.14, freq * 0.72)
                playTone(freq * 1.5, 'square', 0.08, delay, 0.06, freq * 1.1)
            })
        } else if (roomKey === 'tower') {
            // Нетопырь: высокий визгливый смех в темноте
            const laughs = [980, 880, 780, 660, 540]
            laughs.forEach((freq, i) => {
                const delay = i * 0.11
                playTone(freq, 'sawtooth', 0.09, delay, 0.11, freq * 0.65)
                playTone(freq * 1.8, 'sine', 0.08, delay, 0.06, freq * 1.2)
            })
        } else if (roomKey === 'vineMonster') {
            // Винный монстр: низкий гулкий утробный хохот из бочки
            const laughs = [165, 145, 125, 105]
            laughs.forEach((freq, i) => {
                const delay = i * 0.17
                playTone(freq, 'sawtooth', 0.14, delay, 0.22, freq * 0.68)
                playNoise(0.12, delay, 0.08, 450)
            })
        }
    },

    // Предсмертный крик и вопль монстров при поражении
    enemyDeath(winRoomKey) {
        if (winRoomKey === 'cryptWin') {
            // Страж Склепа: хриплый вопль и рассыпающиеся кости
            playTone(460, 'sawtooth', 0.55, 0, 0.18, 75)
            playTone(310, 'square', 0.45, 0.04, 0.12, 55)
            playNoise(0.4, 0.1, 0.15, 900)
        } else if (winRoomKey === 'towerWin') {
            // Нетопырь: пронзительный предсмертный визг, обрывающийся вниз
            playTone(1750, 'sawtooth', 0.65, 0, 0.16, 180)
            playTone(1320, 'sine', 0.6, 0.02, 0.14, 140)
            playNoise(0.45, 0.05, 0.12, 1800)
        } else if (winRoomKey === 'vineWin') {
            // Винный монстр: тяжелый рев агонии и треск лопнувшей бочки
            playTone(220, 'sawtooth', 0.7, 0, 0.24, 38)
            playTone(150, 'square', 0.65, 0.05, 0.18, 32)
            playNoise(0.55, 0.05, 0.22, 600)
        }
    },

    // Воспроизводит массив звуков строго по очереди с паузой (stepMs в миллисекундах)
    sequence(steps) {
        let currentDelay = 0
        steps.forEach((step) => {
            if (!step || !step.fn) return
            setTimeout(() => step.fn(), currentDelay)
            currentDelay += (step.wait || 450)
        })
    }

}

// Генератор шума для эффектов грома, искр и ветра
const playNoise = (duration, delay = 0, vol = 0.2, filterFreq = 1000) => {
    try {
        const ctx = getContext()
        const startTime = ctx.currentTime + delay
        const bufferSize = ctx.sampleRate * duration
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate)
        const data = buffer.getChannelData(0)

        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1
        }

        const noise = ctx.createBufferSource()
        noise.buffer = buffer

        const filter = ctx.createBiquadFilter()
        filter.type = 'bandpass'
        filter.frequency.setValueAtTime(filterFreq, startTime)
        filter.frequency.exponentialRampToValueAtTime(120, startTime + duration)

        const gain = ctx.createGain()
        gain.gain.setValueAtTime(vol, startTime)
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration)

        noise.connect(filter)
        filter.connect(gain)
        gain.connect(ctx.destination)

        noise.start(startTime)
        noise.stop(startTime + duration)
    } catch (e) {}
}
