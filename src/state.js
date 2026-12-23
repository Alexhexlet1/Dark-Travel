//класс состояния героя из здоровья, маны, золота и методы для изменения этого
export class Hero {
    constructor() {
        this.reset()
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
    }
}

//класс для отслеживания собранного лута в подземелье
export class LootTracker {
    constructor() {
        this.reset()
    }

    collect(lootId) {
        if (this.collected.includes(lootId)) return false
        
        this.collected.push(lootId)
        return true
    }

    reset() {
        this.collected = []
    }
}

//экземпляр класса инвентаря, есть дефолтные значения, сброс до них и использование, если в текущей игре еще остались ингридиенты
export class Backpack {
    constructor() {
        this.reset()
    }

    usePotion(type) {
        if (this[type] > 0) {
            this[type] -= 1
            return true
        }
        return false
    }

    addPotion(type, amount = 1) {
        this[type] += amount
    }

    equip(slot, itemName) {
        this.equipment[slot] = itemName
    }

    addKey(keyType) {
        this.keys[keyType] = true
    }

    reset() {
        this.hpPotions = 2
        this.mpPotions = 1
        this.equipment = {
            weapon: "⚔️ Ржавый меч",
            armor: "🛡️ Обноски",
            amulet: null
        }
        this.keys = {
            crypt: false,
            blood: false,
            vine: false
        }
    }
}

//устаналивает уровень сложности по дфеолту средний, но можно поменять на сложный
export class GameConfig {
    constructor() {
        this.currentDifficulty = "normal"
    }

    setDifficulty(value) {
        this.currentDifficulty = value
    }
}
