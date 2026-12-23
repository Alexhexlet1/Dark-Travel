const logContainer = document.getElementById('log-container')

export const pushToLog = (message, type = "normal") => {
    if (!logContainer) return // страховка, если элемента нет

    const row = document.createElement('p')
    row.classList.add('log-row')
    if (type !== "normal") row.classList.add(type)
    
    row.textContent = `[${new Date().toLocaleTimeString()}] ${message}`
    logContainer.appendChild(row)

    // Ограничиваем историю 50 последними сообщениями
    while (logContainer.children.length > 50) {
        logContainer.firstElementChild.remove()
    }

    logContainer.scrollTop = logContainer.scrollHeight
}

export const clearLog = (initialMessage = "") => {
    if (!logContainer) return

    if (initialMessage) {
        logContainer.innerHTML = `<p class="log-row system">${initialMessage}</p>`
    } else {
        logContainer.innerHTML = ""
    }
}