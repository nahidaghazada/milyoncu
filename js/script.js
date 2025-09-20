const questionElement = document.querySelector('#sual')
const answersList = document.querySelector('#answer')
const numberElement = document.querySelector('#number')

let questionCount = 0
let questionsData = []
let questionIndex = []
let correctCount = 0
let wrongCount = 0
let index = null

fetch('https://milyoncu-data.vercel.app/sual')
    .then(res => res.json())
    .then(data => {
        questionsData.push(...data)
        showNextQuestion()
    })


function nextQuestion() {
    let list = []
    for (let i = 0; i < questionsData.length; i++) {
        if (!questionIndex.includes(i)) {
            list.push(i);
        }
    }
    let randomIndex = Math.floor(Math.random() * list.length)
    let selectIndex = list[randomIndex]
    questionIndex.push(selectIndex)
    return selectIndex
}

function showNextQuestion() {
    if (questionCount >= 10) {
        questionElement.textContent = 'Oyun Bitdi! Nəticələriniz:';
        numberElement.textContent = '';
        answersList.innerHTML = `
            <li style="background:#ddd; color:black; padding:10px; margin-bottom:5px;">Düzgün cavablar: ${correctCount}</li>
            <li style="background:#ddd; color:black; padding:10px; margin-bottom:5px;">Yanlış cavablar: ${wrongCount}</li>
            <li style="background:#4444cc; color:white; padding:10px; cursor:pointer; text-align:center;" onclick="location.reload()">Yenidən Oyna</li>
        `
        return
    }
    questionCount++
    numberElement.textContent = `Sual: ${questionCount} / 10`

    index = nextQuestion()
    const question = questionsData[index]

    questionElement.textContent = question.s
    questionElement.style.color = 'black'

    answersList.innerHTML = ''

    for (let i = 0; i < question.c.length; i++) {
        answersList.innerHTML += `<li id="opt${i}" onclick="answerClick(${i})" style="cursor:pointer; user-select:none; background:white; color:black; padding:10px; margin-bottom:5px;">${question.c[i]}</li>`
    }
}

function answerClick(selectIndex) {
    const option = document.getElementById(`opt${selectIndex}`)
    if (option.classList.contains('clicked')) return

    option.classList.add('clicked')
    const correctIndex = questionsData[index].d

    if (selectIndex === correctIndex) {
        correctCount++
        option.style.backgroundColor = '#a0e7a0'
        option.style.color = '#004400'
    } else {
        wrongCount++;
        option.style.backgroundColor = '#f5a3a3'
        option.style.color = '#660000'
    }

    for (let i = 0; i < questionsData[index].c.length; i++) {
        const opt = document.getElementById(`opt${i}`)
        opt.onclick = null
        opt.style.cursor = 'default'
    }

    setTimeout(showNextQuestion, 1500)
}