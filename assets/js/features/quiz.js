// quiz: the "Find your way" quiz on /clients (layouts/clients.html). The questions and
// all results are in the HTML; this only reads the checked answers and shows the first
// result whose data-quiz-when matches ("question:answer|answer ..."; empty = always).
// Without JavaScript the quiz stays hidden; the two path cards explain both ways.

const matches = (when, answers) =>
  when
    .split(/\s+/)
    .filter(Boolean)
    .every((condition) => {
      const [question, allowed = ""] = condition.split(":");
      return allowed.split("|").includes(answers[question]);
    });

const quiz = (form) => {
  const inputs = [...form.querySelectorAll("[data-quiz-input]")];
  const questions = [...new Set(inputs.map((input) => input.dataset.quizInput))];
  const results = [...form.querySelectorAll("[data-quiz-result]")];
  const restart = form.querySelector("[data-quiz-restart]");

  const update = () => {
    const answers = {};
    inputs.forEach((input) => {
      if (input.checked) answers[input.dataset.quizInput] = input.value;
    });
    const complete = questions.every((question) => question in answers);
    const pick = complete
      ? results.find((result) => matches(result.dataset.quizWhen || "", answers))
      : undefined;
    results.forEach((result) => {
      result.hidden = result !== pick;
    });
    form.dataset.quizState = pick ? pick.dataset.quizResult : "";
    if (restart) restart.hidden = Object.keys(answers).length === 0;
  };

  form.addEventListener("change", update);
  form.addEventListener("submit", (event) => event.preventDefault());
  restart?.addEventListener("click", () => {
    form.reset();
    update();
    inputs[0]?.focus();
  });
  form.hidden = false;
  // The browser may restore checked answers when coming back to the page.
  update();
};

document.querySelectorAll("[data-quiz]").forEach(quiz);
