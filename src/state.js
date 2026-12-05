export class Hero {
    constructor() {
        this.hp = 100
        this.mp = 80
        this.gold = 150
        this.currentRoom = "start"
        this.collectedLoots = []
    }

    modifyHp(amount) {
        this.hp = Math.max(0, Math.min(100, this.hp + amount))
    }

    modifyMp(amount) {
        this.mp = Math.max(0, Math.min(100, this.mp + amount))
    }

    modifyGold(amount) {
        this.gold = Math.max(0, this.gold + amount)
    }

    reset() {
        this.hp = 100
        this.mp = 80
        this.gold = 150
        this.currentRoom = "start"
        this.collectedLoots = []
    }
}

export class Backpack {
    constructor() {
        this.hpPotions = 2
        this.mpPotions = 1
    }

    usePotion(type) {
        if (this[type] > 0) {
            this[type]--
            return true
        }
        return false
    }

    reset() {
        this.hpPotions = 2
        this.mpPotions = 1
    }
}

export class GameConfig {
    constructor() {
        this.currentDifficulty = "normal"
    }

    setDifficulty(value) {
        this.currentDifficulty = value
    }
}
