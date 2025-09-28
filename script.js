// 🍽 Carousel
let slideIndex = 0;
const slides = document.querySelector('.slides');
document.querySelector('.next').onclick = () => {
  slideIndex = (slideIndex + 1) % 3;
  slides.style.transform = `translateX(-${slideIndex * 100}%)`;
};
document.querySelector('.prev').onclick = () => {
  slideIndex = (slideIndex + 2) % 3;
  slides.style.transform = `translateX(-${slideIndex * 100}%)`;
};

// 🎯 Quiz
const quizData = [
  { q: "Capital of France?", opts: ["Berlin","Paris","Rome"], a:1 },
  { q: "Largest planet?", opts: ["Jupiter","Mars","Venus"], a:0 },
  { q: "2 + 2 ?", opts: ["3","4","5"], a:1 }
];
let curr = 0, score = 0;
const qText = document.getElementById('qtext');
const choices = document.getElementById('choices');
const scoreEl = document.getElementById('score');
const nextBtn = document.getElementById('nextBtn');

function loadQuiz() {
  choices.innerHTML = '';
  qText.textContent = quizData[curr].q;
  quizData[curr].opts.forEach((o,i) => {
    const btn = document.createElement('button');
    btn.textContent = o; btn.className = 'choice-btn';
    btn.onclick = () => {
      btn.classList.add(i === quizData[curr].a ? 'correct' : 'wrong');
      if (i === quizData[curr].a) score++;
      Array.from(choices.children).forEach(b=>b.disabled = true);
      scoreEl.textContent = `Score: ${score}/${curr+1}`;
      nextBtn.style.display = 'inline-block';
    };
    choices.appendChild(btn);
  });
  nextBtn.style.display = 'none';
}
nextBtn.onclick = () => {
  curr++;
  if (curr < quizData.length) loadQuiz();
  else {
    qText.textContent = "Quiz Complete!";
    choices.innerHTML = '';
    scoreEl.textContent = `Final Score: ${score}/${quizData.length}`;
    nextBtn.style.display = 'none';
  }
};
loadQuiz();

// 😂 Fetch random joke
const jokeText = document.getElementById('jokeText');
document.getElementById('jokeBtn').onclick = async () => {
  jokeText.textContent = 'Loading joke...';
  try {
    const res = await fetch('https://icanhazdadjoke.com/', {
      headers: { Accept: 'application/json' }
    });
    const data = await res.json();
    jokeText.textContent = data.joke;
  } catch(err) {
    jokeText.textContent = 'Failed to fetch joke.';
  }
};