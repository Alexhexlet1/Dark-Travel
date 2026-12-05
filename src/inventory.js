export const initInventory = (player, inventory, updateUI, pushToLog) => {
    const potionHpBtn = document.getElementById('potion-hp')
    const potionMpBtn = document.getElementById('potion-mp')

    if (potionHpBtn) {
        potionHpBtn.addEventListener('click', () => {
            if (player.hp === 100) {
                pushToLog("У вас уже максимальное здоровье!", "system")
                return
            }
            if (inventory.usePotion('hpPotions')) {
                player.modifyHp(30)
                potionHpBtn.textContent = `🧪 Зелье ОЗ (${inventory.hpPotions})`
                pushToLog("Вы выпили Зелье ОЗ и восстановили 30 здоровья.", "system")
                updateUI()
            } else {
                pushToLog("У вас закончились зелья здоровья!", "damage")
            }
        })
    }

    if (potionMpBtn) {
        potionMpBtn.addEventListener('click', () => {
            if (player.mp === 100) {
                pushToLog("У вас уже вся мана полная!", "system")
                return
            }
            if (inventory.usePotion('mpPotions')) {
                player.modifyMp(30)
                potionMpBtn.textContent = `🧪 Зелье ОМ (${inventory.mpPotions})`
                pushToLog("Вы выпили Зелье ОМ и восстановили 30 маны.", "system")
                updateUI()
            } else {
                pushToLog("У вас закончились зелья маны!", "damage")
            }
        })
    }
}
