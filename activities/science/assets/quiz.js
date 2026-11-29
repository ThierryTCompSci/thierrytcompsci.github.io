"use strict";

const setName = document.body.dataset.set;
const lessons = lessonData[setName];
const form = document.querySelector("#exercise-form");
const lessonList = document.querySelector("#lesson-list");
const lessonNav = document.querySelector("#lesson-nav");
const scoreBox = document.querySelector("#score");
const mobileStatus = document.querySelector("#mobile-status");
const progressText = document.querySelector("#progress-text");
const progressBar = document.querySelector("#progress");
const storageKey = `combustion-practice:v1:${setName}`;

function node(tag, { className, text, ...attributes } = {}, children = []) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
  element.append(...children);
  return element;
}

function questionControls(question, id) {
  if (question.type === "choice" || question.type === "multi") {
    const type = question.type === "choice" ? "radio" : "checkbox";
    const controls = question.options.map((option, index) => node("input", {
      type, name: id, value: index, "aria-describedby": `${id}-feedback`
    }));
    const options = controls.map((input, index) => node("label", { className: "option" }, [
      input, node("span", { text: question.options[index] })
    ]));
    return { group: node("div", { className: "options" }, options), controls };
  }
  if (question.type === "match") {
    const controls = question.fields.map((field, index) => node("select", {
      name: `${id}-${index}`, "aria-describedby": `${id}-feedback`
    }, [
      node("option", { value: "", text: "Choose an answer" }),
      ...field.options.map((option, optionIndex) => node("option", { value: optionIndex, text: option }))
    ]));
    const rows = question.fields.map((field, index) => node("label", { className: "match-row" }, [
      node("span", { text: field.label }), controls[index]
    ]));
    return { group: node("div", { className: "match-grid" }, rows), controls };
  }

  const input = node("input", {
    type: "text", name: id, inputmode: question.type === "number" ? "decimal" : "text",
    autocomplete: "off", spellcheck: "false", maxlength: "90", "aria-describedby": `${id}-feedback`
  });
  return {
    group: node("label", { className: "entry" }, [node("span", { text: question.label }), input]),
    controls: [input]
  };
}

function questionVisual(visual) {
  const image = node("img", {
    src: visual.src, alt: visual.alt, loading: "lazy",
    className: visual.caption ? "graph" : "symbol"
  });
  const figure = node("figure", { className: "question-visual" }, [image]);
  if (visual.caption) figure.append(node("figcaption", { text: visual.caption }));
  return figure;
}

function questionTable(table) {
  const header = node("tr", {}, table.headers.map(text => node("th", { scope: "col", text })));
  const rows = table.rows.map(row => node("tr", {}, row.map(text => node("td", { text }))));
  return node("table", { className: "question-table" }, [
    node("caption", { text: table.caption }),
    node("thead", {}, [header]),
    node("tbody", {}, rows)
  ]);
}

function renderQuestion(question, number, section) {
  const id = `question-${number}`;
  const labelId = `${id}-label`;
  const body = node("div", { role: "group", "aria-labelledby": labelId });
  body.append(node("h3", { id: labelId, className: "question-title", text: question.prompt }));
  if (question.visual) body.append(questionVisual(question.visual));
  if (question.table) body.append(questionTable(question.table));
  const { group, controls } = questionControls(question, id);
  const feedback = node("div", { id: `${id}-feedback`, className: "feedback", hidden: "" });
  body.append(group, feedback);
  const item = node("div", { id, className: "quiz-item" }, [
    node("span", { className: "question-index", text: `${number}.`, "aria-hidden": "true" }), body
  ]);
  section.append(item);
  return { id, question, controls, feedback, item };
}

const items = [];
for (const lesson of lessons) {
  const sectionId = `lesson-${lesson.number}`;
  const headingId = `${sectionId}-title`;
  const heading = node("header", { className: "lesson-head" }, [
    node("span", { className: "lesson-index", text: lesson.number, "aria-hidden": "true" }),
    node("h2", { id: headingId, text: lesson.title })
  ]);
  const section = node("section", { className: "lesson", id: sectionId, "aria-labelledby": headingId }, [heading]);
  for (const question of lesson.questions) {
    items.push(renderQuestion(question, items.length + 1, section));
  }
  lessonList.append(section);
  const link = node("a", { href: `#${sectionId}` }, [
    node("span", { text: lesson.number }), document.createTextNode(lesson.title)
  ]);
  lessonNav.append(node("li", {}, [link]));
}

function getResponse(item) {
  if (item.question.type === "choice" || item.question.type === "multi") {
    return item.controls.filter(input => input.checked).map(input => input.value);
  }
  return item.controls.map(input => input.value.trim());
}

function isAnswered(response) {
  return response.length > 0 && response.every(value => value !== "");
}

function normalise(text) {
  return text.toLowerCase().trim().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
}

function grade(question, response) {
  if (!isAnswered(response)) return "missing";
  let correct;
  switch (question.type) {
    case "choice":
      correct = Number(response[0]) === question.answer;
      break;
    case "multi":
      correct = response.length === question.answer.length
        && response.every(value => question.answer.includes(Number(value)));
      break;
    case "match":
      correct = question.fields.every((field, index) => field.answer === Number(response[index]));
      break;
    case "text":
      correct = question.answers.map(normalise).includes(normalise(response[0]));
      break;
    case "number": {
      const unit = question.label.endsWith("(g)") ? "g|grams?" : "s|seconds?";
      const pattern = new RegExp(`^([+-]?(?:\\d+(?:[.,]\\d*)?|[.,]\\d+))(?:\\s*(?:${unit}))?$`, "i");
      const value = response[0].match(pattern)?.[1];
      correct = value !== undefined && Math.abs(Number(value.replace(",", ".")) - question.answer) < 1e-9;
      break;
    }
  }
  return correct ? "correct" : "incorrect";
}

function saveResponses() {
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(items.map(getResponse)));
  } catch {
    // Practice also works when the browser disables storage.
  }
}

function restoreResponses() {
  try {
    const stored = JSON.parse(sessionStorage.getItem(storageKey));
    if (!Array.isArray(stored)) return;
    // Earlier Lessons 1–4 attempts included the removed eighth question.
    const responses = setName === "foundations" && stored.length === 16 && items.length === 15
      ? stored.filter((_, index) => index !== 7)
      : stored;
    if (responses.length !== items.length) return;
    for (const [index, item] of items.entries()) {
      const response = responses[index];
      if (!Array.isArray(response)) continue;
      for (const [fieldIndex, control] of item.controls.entries()) {
        if (control.type === "checkbox" || control.type === "radio") {
          control.checked = response.includes(control.value);
        } else if (typeof response[fieldIndex] === "string") {
          control.value = response[fieldIndex];
        }
      }
    }
  } catch {
    // Ignore missing or malformed storage.
  }
}

function answeredCount() {
  return items.filter(item => isAnswered(getResponse(item))).length;
}

function updateProgress() {
  const answered = answeredCount();
  const line = `${answered} of ${items.length} answered`;
  progressBar.value = answered;
  progressText.textContent = line;
  mobileStatus.textContent = scoreBox.hidden ? line : scoreBox.textContent;
}

function renderFeedback(item, outcome) {
  const labels = { correct: "Correct", incorrect: "Review this answer", missing: "Unanswered" };
  item.feedback.className = `feedback ${outcome}`;
  item.feedback.replaceChildren(node("strong", { text: labels[outcome] }));
  item.feedback.append(node("span", {
    text: outcome === "missing" ? "Enter an answer, then check again." : item.question.why
  }));
  item.feedback.hidden = false;
}

function recordEdit(event) {
  const container = event.target.closest(".quiz-item");
  const item = items.find(entry => entry.item === container);
  if (!item) return;
  item.feedback.hidden = true;
  if (!scoreBox.hidden) scoreBox.textContent = "Answers changed. Check again.";
  saveResponses();
  updateProgress();
}

progressBar.max = items.length;
restoreResponses();
updateProgress();
form.addEventListener("input", recordEdit);
form.addEventListener("submit", event => {
  event.preventDefault();
  let correct = 0;
  let missing = 0;
  for (const item of items) {
    const outcome = grade(item.question, getResponse(item));
    correct += Number(outcome === "correct");
    missing += Number(outcome === "missing");
    renderFeedback(item, outcome);
  }
  scoreBox.hidden = false;
  scoreBox.textContent = `${correct} of ${items.length} correct${missing ? ` · ${missing} unanswered` : ""}`;
  updateProgress();
});
