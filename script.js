function submitQuestion() {
const q = document.getElementById("questionInput").value;
if (q.trim() === "") return alert("Please type a question.");
alert("Thank you! We received your question: " + q);
}


function sendSuggestion() {
const s = document.getElementById("suggestionInput").value;
if (s.trim() === "") return alert("Suggestion cannot be empty.");
alert("Thank you for your feedback!");
}


function showQR() {
alert("QR Code Placeholder");
}


function startSurvey() {
alert("Survey Placeholder");
}