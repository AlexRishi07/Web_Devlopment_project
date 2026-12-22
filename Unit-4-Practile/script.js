const calculateBtn = document.getElementById("calculate-btn");
const resetBtn = document.getElementById("reset-btn");
const form = document.getElementById("marks-form");
const errorEl = document.getElementById("error-message");
const resultCard = document.getElementById("result-card");

const subjectFields = [
  { id: "sub-math", label: "Mathematics" },
  { id: "sub-physics", label: "Physics" },
  { id: "sub-cs", label: "Computer Science" },
  { id: "sub-english", label: "English" },
  { id: "sub-web", label: "Web Development" }
];

function getGrade(percentage) {
  if (percentage >= 90) {
    return "A+";
  } else if (percentage >= 80) {
    return "A";
  } else if (percentage >= 70) {
    return "B+";
  } else if (percentage >= 60) {
    return "B";
  } else if (percentage >= 50) {
    return "C";
  } else if (percentage >= 40) {
    return "D";
  } else {
    return "F";
  }
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.hidden = false;
  resultCard.hidden = true;
}

function calculateMarksAndPercentage(marksList) {
  const total = marksList.reduce((sum, score) => sum + score, 0);
  const maxTotal = marksList.length * 100;
  const percentage = (total / maxTotal) * 100;
  return { total, maxTotal, percentage };
}

function handleCalculate() {
  const studentName = document.getElementById("student-name").value.trim();

  if (studentName === "") {
    showError("Please enter the student's name.");
    return;
  }

  const marks = [];
  for (const field of subjectFields) {
    const rawValue = document.getElementById(field.id).value.trim();
    if (rawValue === "") {
      showError(`Please enter marks for ${field.label}.`);
      return;
    }

    const score = Number(rawValue);
    if (Number.isNaN(score) || score < 0 || score > 100) {
      showError(`Invalid marks for ${field.label}. Please enter a number between 0 and 100.`);
      return;
    }

    marks.push(score);
  }

  errorEl.hidden = true;

  const { total, maxTotal, percentage } = calculateMarksAndPercentage(marks);
  const grade = getGrade(percentage);
  const hasFailedSubject = marks.some((score) => score < 40);
  const passed = percentage >= 40 && !hasFailedSubject;

  document.getElementById("out-name").textContent = studentName;
  document.getElementById("out-total").textContent = `${total} / ${maxTotal}`;
  document.getElementById("out-percentage").textContent = `${percentage.toFixed(2)}%`;
  document.getElementById("out-grade").textContent = grade;

  const statusEl = document.getElementById("out-status");
  if (passed) {
    statusEl.textContent = `Status: PASS — Great work, ${studentName}!`;
    statusEl.className = "status-banner status-pass";
  } else {
    statusEl.textContent = `Status: FAIL — ${studentName} needs at least 40% in each subject.`;
    statusEl.className = "status-banner status-fail";
  }

  resultCard.hidden = false;
}

function handleReset() {
  form.reset();
  errorEl.hidden = true;
  errorEl.textContent = "";
  resultCard.hidden = true;
}

calculateBtn.addEventListener("click", handleCalculate);
resetBtn.addEventListener("click", handleReset);
