const correctSound = new Audio('https://www.soundjay.com/buttons/sounds/button-3.mp3');
const wrongSound = new Audio('https://www.soundjay.com/buttons/sounds/button-10.mp3');

let score = 0;
let current = 0;

const questionText = document.getElementById('question-text');
const answersDiv = document.getElementById('answers');
const resultDiv = document.getElementById('result');
const shareDiv = document.getElementById('share');

function showQuestion() {
  if(current >= questions.length){
    showResult();
    return;
  }
  const q = questions[current];
  questionText.textContent = q.text;
  answersDiv.innerHTML = '';
  
  q.answers.forEach(ans => {
    const btn = document.createElement('button');
    btn.textContent = ans;
    btn.addEventListener('click', () => {
      if(ans === q.correct) { score++; correctSound.play(); }
      else { wrongSound.play(); }
      current++;
      showQuestion();
    });
    answersDiv.appendChild(btn);
  });
}

function showResult() {
  if(score <= questions.length*0.33) resultDiv.textContent = 'حاول مرة أخرى! 😅';
  else if(score <= questions.length*0.66) resultDiv.textContent = 'جيد! أنت متوسط الذكاء 😎';
  else resultDiv.textContent = 'ممتاز! أنت عبقري 🎉🔥';

  if(shareDiv) shareDiv.style.display = 'block';
}

showQuestion();

