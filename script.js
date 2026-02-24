let num1 = 0;
let num2 = 0;
let score = 0;
let questionNumber = 1;
let maxNumber = 10;
let operation = "+";
function setGrade() {
const gradeSelect = document.getElementById("grade");
if (!gradeSelect)
return;
const grade = Number(gradeSelect.value);
if (grade === 1) {
maxNumber = 10;
operation = "+";
}
else if (grade === 2) {
maxNumber = 20;
operation = "+";
}
else if (grade === 3) {
maxNumber = 30;
operation = "-";
}
else if (grade === 4) {
maxNumber = 50;
operation = "*";
}
else {
maxNumber = 100;
operation = "/";
}
resetGame();
}
function generateQuestion() {
num1 = Math.floor(Math.random() * maxNumber) + 1;
num2 = Math.floor(Math.random() * maxNumber) + 1;
if (operation === "/") {
num1 = num1 * num2; // ensures division has whole number result
}
const question = document.getElementById("question");
const answer = document.getElementById("answer");
if (question)
question.textContent = `Solve: ${num1} ${operation} ${num2}`;
if (answer)
answer.value = "";
}
function checkAnswer() {
const answer = document.getElementById("answer");
const feedback = document.getElementById("feedback");
const scoreElement = document.getElementById("score");
const questionCount = document.getElementById("questionCount");
if (!answer || !feedback || !scoreElement || !questionCount)
return;
const userAnswer = Number(answer.value);
let correctAnswer = 0;
if (operation === "+")
correctAnswer = num1 + num2;
else if (operation === "-")
correctAnswer = num1 - num2;
else if (operation === "*")
correctAnswer = num1 * num2;
else if (operation === "/")
correctAnswer = num1 / num2;
if (userAnswer === correctAnswer) {
score += 10;
feedback.textContent = "✅ Correct! +10 points!";
}
else {
score -= 5;
feedback.textContent = `❌ Wrong! The answer was ${correctAnswer}`;
}
questionNumber++;
scoreElement.textContent = `Score: ${score}`;
questionCount.textContent = `Question: ${questionNumber}`;
setTimeout(generateQuestion, 1000);
}
function resetGame() {
score = 0;
questionNumber = 1;
const scoreElement = document.getElementById("score");
const questionCount = document.getElementById("questionCount");
const feedback = document.getElementById("feedback");
const answer = document.getElementById("answer");
if (scoreElement)
scoreElement.textContent = "Score: 0";
if (questionCount)
questionCount.textContent = "Question: 1";
if (feedback)
feedback.textContent = "";
if (answer)
answer.value = "";
generateQuestion();
}
window.onload = generateQuestion;

