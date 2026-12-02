// ---------- 1. YOUR RESULTS (rename these!) ----------
// Add or remove letters as needed. Every letter used in section 2 must exist here.
const results = {
  A: "67!",
  B: "420!",
  C: "69!",
  D: "222!",
};

// ---------- 2. WHICH RESULT EACH ANSWER POINTS TO ----------
// Format: button id -> result letter. Change these to match how you want scoring to work.
const answerPoints = {
  q1a1: "A", q1a2: "B",
  q2a1: "A", q2a2: "B", q2a3: "C", q2a4: "D",
  q3a1: "A", q3a2: "B", q3a3: "C",
  q4a1: "A", q4a2: "B", q4a3: "C", q4a4: "D",
  q5a1: "A", q5a2: "B", q5a3: "C", q5a4: "D",
  q6a1: "A", q6a2: "B", q6a3: "C", q6a4: "D",
};

// ---------- 3. QUIZ LOGIC (you shouldn't need to edit below) ----------
let scores = {};
let answered = 0;

const questions = document.querySelectorAll(".question");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restart");

function resetScores() {
  scores = {};
  for (const key in results) {
    scores[key] = 0;
  }
  answered = 0;
}
resetScores();

// Give every answer button a click listener, whatever buttons exist in the HTML.
questions.forEach(function (question) {
  const buttons = question.querySelectorAll("button");

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      const key = answerPoints[button.id];
      if (key) {
        scores[key] += 1;
      }
      answered += 1;

      // Lock this question so it can't be answered twice.
      buttons.forEach(function (b) {
        b.disabled = true;
      });

      // Show the result once every question has been answered.
      if (answered === questions.length) {
        showResult();
      }
    });
  });
});

function showResult() {
  let best = 0;
  for (const key in scores) {
    if (scores[key] > best) {
      best = scores[key];
    }
  }
  // If there's a tie, show every tied result.
  const winners = Object.keys(scores).filter(function (key) {
    return scores[key] === best;
  });
  const text = winners.map(function (key) {
    return results[key];
  }).join(" and ");

  resultEl.innerHTML = "Your gaytattoo score is... " + text;
}

restartBtn.addEventListener("click", function () {
  resetScores();
  resultEl.innerHTML = "Your gaytattoo score is...";
  document.querySelectorAll(".question button").forEach(function (b) {
    b.disabled = false;
  });
});