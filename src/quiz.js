import { domQuestions } from './questions.js'

export class QuizManager {
    constructor() {
        this.allQuestions = domQuestions
        this.availableQuestions = [...this.allQuestions]
    }

    getRandomQuestion() {
        if (this.availableQuestions.length === 0) {
            this.availableQuestions = [...this.allQuestions]
        }
        const idx = Math.floor(Math.random() * this.availableQuestions.length)
        const question = this.availableQuestions[idx]
        this.availableQuestions.splice(idx, 1)
        return question
    }

    // Новый метод, который берёт на себя ВСЮ работу с HTML-окном
    showQuiz(onCorrect, onWrong) {
        const quizModal = document.getElementById("quiz-modal")
        const quizQuestion = document.getElementById("quiz-question")
        const quizAnswers = document.getElementById("quiz-answers")

        const randomQ = this.getRandomQuestion()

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

                // Проверяем ответ и вызываем нужную функцию, которую нам передал main.js
                if (chosenIdx === randomQ.right) {
                    onCorrect()
                } else {
                    onWrong()
                }
            })
            quizAnswers.appendChild(ansBtn)
        })
    }
}
