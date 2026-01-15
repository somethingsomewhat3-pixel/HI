const questions = [
  {
    text: "If I fail once, that means…",
    options: [
      { text: "I’m not capable", next: "restart" },
      { text: "Others will judge me", next: "restart" },
      { text: "This attempt didn’t work", next: 1 }
    ]
  },
  {
    text: "After failing, what actually ends?",
    options: [
      { text: "My future", next: "restart" },
      { text: "My chances forever", next: "restart" },
      { text: "One attempt", next: 2 }
    ]
  },
  {
    text: "Failure mainly means…",
    options: [
      { text: "I’m behind others", next: "restart" },
      { text: "I made a terrible mistake", next: "restart" },
      { text: "I learned what didn’t work", next: 3 }
    ]
  },
  {
    text: "If someone else fails, you usually think…",
    options: [
      { text: "They are weak", next: "restart" },
      { text: "They won’t succeed", next: "restart" },
      { text: "They can try again", next: 4 }
    ]
  },
  {
    text: "What is truly lost when you fail?",
    options: [
      { text: "Respect", next: "restart" },
      { text: "Self-worth", next: "restart" },
      { text: "Time already spent", next: 5 }
    ]
  },
  {
    text: "Most successful people failed because…",
    options: [
      { text: "They weren’t talented", next: "restart" },
      { text: "They were careless", next: "restart" },
      { text: "They were testing and learning", next: 6 }
    ]
  },
  {
    text: "Failure feels heavy because…",
    options: [
      { text: "It defines me", next: "restart" },
      { text: "It proves I’m not enough", next: "restart" },
      { text: "I give it meaning", next: 7 }
    ]
  },
  {
    text: "If you fail today, tomorrow you still have…",
    options: [
      { text: "Less value", next: "restart" },
      { text: "Less ability", next: "restart" },
      { text: "The ability to act", next: 8 }
    ]
  },
  {
    text: "Failure becomes dangerous when…",
    options: [
      { text: "Others see it", next: "restart" },
      { text: "It hurts emotionally", next: "restart" },
      { text: "You stop trying", next: 9 }
    ]
  },
  {
    text: "What always continues after failure?",
    options: [
      { text: "Judgment", next: "restart" },
      { text: "Regret", next: "restart" },
      { text: "Time and opportunity", next: 10 }
    ]
  },
  {
    text: "Failing an exam means…",
    options: [
      { text: "I’m not smart", next: "restart" },
      { text: "My life is ruined", next: "restart" },
      { text: "I need another attempt or path", next: 11 }
    ]
  },
  {
    text: "The real damage of failure is…",
    options: [
      { text: "Embarrassment", next: "restart" },
      { text: "Disappointment", next: "restart" },
      { text: "Quitting", next: 12 }
    ]
  },
  {
    text: "Failure hurts most when…",
    options: [
      { text: "Others expected more", next: "restart" },
      { text: "It surprises me", next: "restart" },
      { text: "I link it to who I am", next: 13 }
    ]
  },
  {
    text: "Failure helps when…",
    options: [
      { text: "It’s avoided", next: "restart" },
      { text: "It’s hidden", next: "restart" },
      { text: "It’s examined", next: 14 }
    ]
  },
  {
    text: "What does failure remove?",
    options: [
      { text: "All chances", next: "restart" },
      { text: "My worth", next: "restart" },
      { text: "One method", next: 15 }
    ]
  },
  {
    text: "Most fear of failure comes from…",
    options: [
      { text: "Reality", next: "restart" },
      { text: "Facts", next: "restart" },
      { text: "Imagination", next: 16 }
    ]
  },
  {
    text: "If failure truly ended things, then…",
    options: [
      { text: "Only lucky people succeed", next: "restart" },
      { text: "Most people would fail forever", next: "restart" },
      { text: "Progress wouldn’t exist", next: 17 }
    ]
  },
  {
    text: "What matters more than avoiding failure?",
    options: [
      { text: "Looking capable", next: "restart" },
      { text: "Avoiding discomfort", next: "restart" },
      { text: "Continuing action", next: 18 }
    ]
  },
  {
    text: "Failure becomes final only when…",
    options: [
      { text: "Others judge it", next: "restart" },
      { text: "It feels painful", next: "restart" },
      { text: "You decide to stop", next: 19 }
    ]
  },
  {
    text: "After everything, failure really is…",
    options: [
      { text: "An ending", next: "restart" },
      { text: "A permanent mark", next: "restart" },
      { text: "A restart point", next: "end" }
    ]
  }
];

let current = 0;
let lastOrder = "";

const app = document.getElementById("app");
const content = document.getElementById("content");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

/* Fisher–Yates shuffle */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function loadQuestion() {
  content.classList.remove("end");

  app.classList.remove("fade");
  void app.offsetWidth;
  app.classList.add("fade");

  questionEl.textContent = questions[current].text;
  optionsEl.innerHTML = "";

  let shuffled, order;
  do {
    shuffled = shuffle([...questions[current].options]);
    order = shuffled.map(o => o.text).join("|");
  } while (order === lastOrder);

  lastOrder = order;

  shuffled.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option.text;
    btn.onclick = () => handleAnswer(option.next);
    optionsEl.appendChild(btn);
  });
}

function handleAnswer(next) {
  if (next === "restart") {
    current = 0;
  } else if (next === "end") {
    content.classList.add("end");

    questionEl.innerHTML =
      "Always passing the test isn’t the goal, Khanna. Becoming a CA is.<br><br>" +
      "Each exam is a battle. Becoming a CA is the war. Losing some battles is part of winning the war, Khanna.";

    optionsEl.innerHTML = "";
    return;
  } else {
    current = next;
  }
  loadQuestion();
}

loadQuestion();
