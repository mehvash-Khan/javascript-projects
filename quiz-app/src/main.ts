import {  questions } from './types'

let bestScore= document.getElementById('best-score')
let quiz: HTMLElement |  null = document.getElementById('quiz-screen')
let option: HTMLElement |  null = document.getElementById('options')
let timer: HTMLElement |  null = document.getElementById('timer')

let  resultScreen: HTMLElement |  null = document.getElementById('result-screen')
let questionElement :HTMLElement |  null = document.querySelector('#question-text')
let restartButton: HTMLElement |  null = document.querySelector('#restart-btn')
let index = 0;
let bScore: string = JSON.parse(localStorage.getItem("score")) ?? "0"


let scoreElement: HTMLElement |  null = document.querySelector('#score-text')
let score = 0;




let timerID: number = 0;
function startTimer(){
  let time = Number(timer?.textContent)
  timerID= setInterval(()=>{
    if(!time){
      timer.textContent = "TIME UP"
      endQuiz();
      
    }
    time = time - 1;
    timer.textContent = ""+time
  },1000)

}

function render(){
  bestScore.textContent = bScore
  startQuiz();


}

render();


function showAnswers(i: number){

  let answerList = document.createElement('div')
  answerList.id = "answers" + i
  option.textContent = ""
  let next = document.createElement('button')
  next.textContent = "Next"

  if(!questions[i]) {
    endQuiz();
    return;
  }
  questions[i].options.forEach((o)=>{
  
  let br = document.createElement('br')
  questionElement.textContent = questions[i].text;
  let label = document.createElement('label')
  
  let radio = document.createElement('input')
  label.textContent = o
  radio.type = "radio"
  radio.name = "choice"
  radio.textContent = o
  radio.value = o
  label.prepend(radio)
  answerList.append(label)
  answerList.append(br)
  answerList.append(br)
  })

  answerList.append(next)
  option.append(answerList)

  next.addEventListener("click",()=>{

    let selectedValue: HTMLInputElement = document.querySelector('input[type="radio"]:checked');

    if(!selectedValue){
      return;
    }
    let answerindex = questions[i].options.indexOf(selectedValue.value)

  let correctAnswer = questions[i].options[questions[i].correctIndex]
    if (questions[i].correctIndex === answerindex ){
        score = score +1 ;
    }
    
  
    index = index+1;
     showAnswers(index);
   })

}

function startQuiz(){
  try{
  if (!quiz) throw new Error("Missing #quiz-screen");
  quiz.hidden = false;
  
  resultScreen.hidden = true;
  score = 0;
  timer.textContent = "15"
  index = 0;
  clearInterval(timerID)
  startTimer();
  showAnswers(index);
  }
  catch(e){
    console.log(e)
  }
 
}

function endQuiz(){
  clearInterval(timerID)
    questionElement.textContent = "END OF QUIZ"
    if(score>Number(bScore)){ 
      localStorage.setItem("score",JSON.stringify(score))
      bScore = JSON.parse(localStorage.getItem("score"))
    }
    bestScore.textContent = bScore
    scoreElement.textContent = "Your Score - "+score;
    quiz.hidden = true;
    resultScreen.hidden = false;
    return 
}


restartButton.addEventListener("click",()=>{
  console.log("play again")
  render();
  })