function answerQuestion() {
    let q = document.getElementById("questionInput").value.toLowerCase();
    let answer = "";
    
    if (q.includes("hours") || q.includes("time")) {
        answer = "Curfew hours are 10:00 PM to 4:00 AM.";
    } else if (q.includes("penalty")) {
        answer = "Penalties include warning for first offense and community service for repeated violations.";
    } else if (q.trim() === "") {
        answer = "Please type a question.";
    } else {
        answer = "Thank you! Your question has been sent to the barangay for review.";
    }
    
    let box = document.getElementById("answerBox");
    box.style.display = "block";
    box.innerText = answer;
}

// Suggestion form
function submitSuggestion() {
    let text = document.getElementById("suggestionText").value;
    let result = document.getElementById("suggestResult");

    if (text.trim() === "") {
        result.style.display = "block";
        result.innerText = "Please enter a suggestion before submitting.";
        return;
    }

    result.style.display = "block";
    result.innerText = "Thank you! Your suggestion has been recorded.";
    document.getElementById("suggestionText").value = "";
}

// Poll feature
function submitPoll() {
    let poll = document.getElementById("pollSelect").value;
    let result = document.getElementById("pollResult");

    if (!poll) {
        result.style.display = "block";
        result.innerText = "Please select an answer.";
        return;
    }

    result.style.display = "block";
    result.innerText = "Your answer: " + poll + ". Thank you for participating!";
}