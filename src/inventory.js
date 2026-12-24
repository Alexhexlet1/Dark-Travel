import { pushToLog } from './logger.js'
import { SFX } from './sfx.js'

const potionHpBtn = document.getElementById('potion-hp')
const potionMpBtn = document.getElementById('potion-mp')

export const updateInventoryUI = (inventory) => {
    if (potionHpBtn) potionHpBtn.textContent = `🧪 Зелье ОЗ (${inventory.hpPotions})`
    if (potionMpBtn) potionMpBtn.textContent = `🧪 Зелье ОМ (${inventory.mpPotions})`

    const slotWeapon = document.getElementById('slot-weapon')
    const slotArmor = document.getElementById('slot-armor')
    const slotAmulet = document.getElementById('slot-amulet')

    if (slotWeapon) slotWeapon.textContent = inventory.equipment.weapon
    if (slotArmor) slotArmor.textContent = inventory.equipment.armor
    
    if (slotAmulet) {
        if (inventory.equipment.amulet) {
            slotAmulet.textContent = inventory.equipment.amulet
            slotAmulet.classList.remove('empty')
        } else {
            slotAmulet.textContent = "📿 Нет амулета"
            slotAmulet.classList.add('empty')
        }
    }

    const keySlots = {
        crypt: { el: document.getElementById('key-crypt'), label: "🪦 Ключ от кладбища" },
        blood: { el: document.getElementById('key-blood'), label: "🩸 Кровавый ключ" },
        vine: { el: document.getElementById('key-vine'), label: "🍷 Ключ от винодельни" }
    }

    Object.entries(keySlots).forEach(([keyType, data]) => {
        if (!data.el) return
        if (inventory.keys[keyType]) {
            data.el.textContent = data.label
            data.el.classList.remove('empty')
        } else {
            data.el.textContent = "🗝️ Нет ключа"
            data.el.classList.add('empty')
        }
    })
}

export const initInventory = (player, inventory, updateUI) => {
    const setupPotion = (btn, statKey, modifyStat, potionKey, label, fullMsg, useMsg, emptyMsg) => {
        //условие всего лишь проверяет наличие кнопки на странице, чтобы не выкинуло ошибку, дальше обычный слушатель события
        //если функций булет больше, то потом здесь можно ввести полиморфизм
        if (!btn) return

        btn.addEventListener('click', () => {
            if (player[statKey] === 100) {
                SFX.locked()
                pushToLog(fullMsg, "system")
                return
            }
            if (inventory.usePotion(potionKey)) {
                SFX.potion() // <-- бульканье зелья при успешном использовании
                modifyStat(30)
                btn.textContent = `🧪 ${label} (${inventory[potionKey]})`
                pushToLog(useMsg, "system")
                updateUI()
            } else {
                SFX.locked()
                pushToLog(emptyMsg, "damage")
            }
        })
    }

    setupPotion(
        potionHpBtn,
        'hp',
        (val) => player.modifyHp(val),
        'hpPotions',
        'Зелье ОЗ',
        "У вас уже максимальное здоровье!",
        "Вы выпили Зелье ОЗ и восстановили 30 здоровья.",
        "У вас закончились зелья здоровья!"
    )

    setupPotion(
        potionMpBtn,
        'mp',
        (val) => player.modifyMp(val),
        'mpPotions',
        'Зелье ОМ',
        "У вас уже вся мана полная!",
        "Вы выпили Зелье ОМ и восстановили 30 маны.",
        "У вас закончились зелья маны!"
    )
}
