const prepositionExercises = [
  {
    title: "Exercise 1. Choose the correct preposition",
    type: "choice",
    questions: [
      { text: "I'm interested ___ photography.", options: ["in", "on", "at"], answer: "in" },
      { text: "She is good ___ math.", options: ["in", "on", "at"], answer: "at" },
      { text: "We arrived ___ London yesterday.", options: ["in", "on", "at"], answer: "in" },
      { text: "The book is ___ the table.", options: ["in", "on", "at"], answer: "on" },
      { text: "He was born ___ 2010.", options: ["in", "on", "at"], answer: "in" }
    ]
  },
  {
    title: "Exercise 2. Fill in: in, on, at",
    type: "fill",
    questions: [
      { text: "The meeting is ___ Monday.", answer: "on" },
      { text: "I'll see you ___ the morning.", answer: "in" },
      { text: "She lives ___ 25 Baker Street.", answer: "at" },
      { text: "There is a picture ___ the wall.", answer: "on" },
      { text: "We usually go to the beach ___ summer.", answer: "in" }
    ]
  },
  {
    title: "Exercise 3. Choose the correct preposition",
    type: "choice",
    questions: [
      { text: "I go to school ___ bus.", options: ["by", "with", "on"], answer: "by" },
      { text: "She is waiting ___ the bus.", options: ["for", "at", "to"], answer: "for" },
      { text: "He is afraid ___ spiders.", options: ["of", "from", "with"], answer: "of" },
      { text: "Thank you ___ your help.", options: ["for", "to", "at"], answer: "for" },
      { text: "This present is ___ you.", options: ["for", "to", "with"], answer: "for" }
    ]
  }
];

const comparisonExercises = [
  {
    title: "Exercise 1. Choose the correct form",
    type: "choice",
    questions: [
      { text: "This book is ___ than that one.", options: ["interesting", "more interesting", "most interesting"], answer: "more interesting" },
      { text: "She is the ___ girl in the class.", options: ["tall", "taller", "tallest"], answer: "tallest" },
      { text: "Today is ___ than yesterday.", options: ["cold", "colder", "coldest"], answer: "colder" },
      { text: "My car is ___ than yours.", options: ["fast", "faster", "fastest"], answer: "faster" },
      { text: "This is the ___ film I've ever seen.", options: ["good", "better", "best"], answer: "best" }
    ]
  },
  {
    title: "Exercise 2. Fill in the correct form",
    type: "fill",
    questions: [
      { text: "She is the ___ (tall) girl in the class.", answer: "tallest" },
      { text: "This exercise is ___ (easy) than the previous one.", answer: "easier" },
      { text: "Today is the ___ (hot) day of the year.", answer: "hottest" },
      { text: "My bag is ___ (heavy) than yours.", answer: "heavier" },
      { text: "He is the ___ (good) student in our group.", answer: "best" }
    ]
  },
  {
    title: "Exercise 3. Choose the correct form",
    type: "choice",
    questions: [
      { text: "This test is ___ than the last one.", options: ["difficult", "more difficult", "most difficult"], answer: "more difficult" },
      { text: "She speaks English ___ than her brother.", options: ["good", "better", "best"], answer: "better" },
      { text: "It is the ___ building in the city.", options: ["tall", "taller", "tallest"], answer: "tallest" },
      { text: "This road is ___ than that one.", options: ["narrow", "narrower", "narrowest"], answer: "narrower" },
      { text: "These shoes are ___ than those.", options: ["comfortable", "more comfortable", "most comfortable"], answer: "more comfortable" }
    ]
  }
];

function normalize(value) {
  return String(value).trim().toLowerCase();
}

function renderExercise(exercise, container) {
  const card = document.createElement("article");
  card.className = "exercise";

  const title = document.createElement("h3");
  title.textContent = exercise.title;
  card.appendChild(title);

  const questions = [];

  exercise.questions.forEach((q, index) => {
    const div = document.createElement("div");
    div.className = "question";

    const label = document.createElement("label");
    label.textContent = `${index + 1}. ${q.text}`;
    div.appendChild(label);

    let control;

    if (exercise.type === "choice") {
      control = document.createElement("select");
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "— выберите —";
      control.appendChild(placeholder);

      q.options.forEach((opt) => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        control.appendChild(option);
      });
    } else {
      control = document.createElement("input");
      control.type = "text";
      control.placeholder = "введите ответ";
      control.autocomplete = "off";
    }

    control.dataset.answer = q.answer;
    div.appendChild(control);
    card.appendChild(div);
    questions.push({ div, control });
  });

  const actions = document.createElement("div");
  actions.className = "actions";

  const checkBtn = document.createElement("button");
  checkBtn.textContent = "Проверить";

  const showBtn = document.createElement("button");
  showBtn.textContent = "Показать ответы";
  showBtn.className = "secondary";

  actions.appendChild(checkBtn);
  actions.appendChild(showBtn);
  card.appendChild(actions);

  const result = document.createElement("div");
  result.className = "result";
  card.appendChild(result);

  checkBtn.addEventListener("click", () => {
    let correct = 0;

    questions.forEach(({ div, control }) => {
      const isCorrect = normalize(control.value) === normalize(control.dataset.answer);

      div.classList.toggle("correct", isCorrect);
      div.classList.toggle("incorrect", !isCorrect);

      if (isCorrect) correct++;

      removeAnswerNote(div);

      if (!isCorrect) {
        addAnswerNote(div, control.dataset.answer);
      }
    });

    result.textContent = `Правильно: ${correct} из ${questions.length}`;
    result.className = correct === questions.length ? "result ok" : "result bad";
  });

  showBtn.addEventListener("click", () => {
    questions.forEach(({ div, control }) => {
      control.value = control.dataset.answer;
      div.classList.remove("incorrect");
      div.classList.add("correct");
      removeAnswerNote(div);
    });

    result.textContent = "Ответы показаны.";
    result.className = "result";
  });

  container.appendChild(card);
}

function addAnswerNote(div, answer) {
  const note = document.createElement("span");
  note.className = "answer-note";
  note.textContent = `Правильный ответ: ${answer}`;
  div.appendChild(note);
}

function removeAnswerNote(div) {
  const note = div.querySelector(".answer-note");
  if (note) note.remove();
}

const prepositionsContainer = document.getElementById("prepositions-exercises");
const comparisonContainer = document.getElementById("comparison-exercises");

prepositionExercises.forEach((ex) => renderExercise(ex, prepositionsContainer));
comparisonExercises.forEach((ex) => renderExercise(ex, comparisonContainer));
