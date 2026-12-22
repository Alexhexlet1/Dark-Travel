import { domQuestions } from './questions.js'

export class QuizManager {
    //присваиваем экземпляру класса массив объектов из вопросов викторины
    //создаем массив доступных вопросов, который будем использовать, чтобы избегать повторов
    constructor() {
        this.allQuestions = domQuestions
        this.availableQuestions = [...this.allQuestions]

        //создаем переменные модального окна, вопроса и ответов
        this.quizModal = document.getElementById("quiz-modal")
        this.quizQuestion = document.getElementById("quiz-question")
        this.quizAnswers = document.getElementById("quiz-answers")
    }

    //возвращает объект вопроса (вопрос, варианты ответов, правильный ответ) из файла questions.js
    //проверяет не пустой ли список вопросов текущий и если пустой, то обновляет его
    //после выбора вопроса удаляет его из массива доступных вопросов в текущем экземпляре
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
    // На вход получает две функции из main.js, первая выполняется в случае правильного ответа, вторая в случае неправильного
    showQuiz(onCorrect, onWrong) {
        //берем рандомный вопрос методом нашего класса
        const randomQ = this.getRandomQuestion()

        //заполняем текст вопроса, убирает предыдущие ответы пролшого вопроса и убираем класс модального окна "скрытое"
        this.quizQuestion.textContent = randomQ.q
        this.quizAnswers.innerHTML = ""
        this.quizModal.classList.remove("hidden")

        randomQ.a.forEach((answerText, idx) => {
            //создаем html-тег с названием button, даем ему класс btn
            const ansBtn = document.createElement("button")
            ansBtn.classList.add("btn")
            ansBtn.textContent = answerText
            
            //вешаем на каждую кнопку сразу обработчик клика
            ansBtn.addEventListener("click", () => {
                this.quizModal.classList.add("hidden")

                if (idx === randomQ.right) {
                    onCorrect()
                } else {
                    onWrong()
                }
            })

            //после создания каждой кнопки и добавления обработчика событий добавяляем ее в модальное окно в область вариантов ответов
            this.quizAnswers.appendChild(ansBtn)
        })
    }
}
