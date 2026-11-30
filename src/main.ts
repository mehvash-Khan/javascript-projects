
type Question = {
  id: number;
  text: string;
  options: string[];
  correctIndex: number;
};

const questions: Question[] = [
  {
    id: 1,
    text: 'What does console.log("10" + 5) print?',
    options: ["15", '"105"', "5", "An error"],
    correctIndex: 1,
  },
  {
    id: 2,
    text: "Which array method returns only the items that pass a test?",
    options: ["map", "find", "filter", "forEach"],
    correctIndex: 2,
  },
  {
    id: 3,
    text: "What does event.stopPropagation() do?",
    options: [
      "Prevents the page from reloading",
      "Stops the event bubbling up to parent elements",
      "Removes the event listener",
      "Cancels a fetch request",
    ],
    correctIndex: 1,
  },
  {
    id: 4,
    text: 'In what order does this print? console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C");',
    options: ["A, B, C", "A, C, B", "B, A, C", "C, B, A"],
    correctIndex: 1,
  },
  {
    id: 5,
    text: "What type does response.json() return in TypeScript if you don't add a type?",
    options: ["object", "unknown", "any", "string"],
    correctIndex: 2,
  },
];



let bestScore= document.getElementById('best-score')
let quiz: any = document.getElementById('quiz-screen')
let timer = document.getElementById('timer')
let start: Element = document.querySelector('#start')
console.log(timer?.textContent)

let time = timer?.textContent
console.log(time)

