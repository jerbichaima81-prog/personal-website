// Correct answers, in the order of the questions
var answers = ['Keyboard', 'Monitor', 'Processor (CPU)', 'Google Chrome', 'Python', 'Connects to the internet without a cable', 'Ctrl + C', 'Excel', 'T7#mq9!Lp2', 'Windows'];

function checkQuiz(event) {
    event.preventDefault();
    var score = 0;
    var list = "";
    for (var i = 0; i < answers.length; i++) {
        var choice = document.querySelector("input[name='q" + (i + 1) + "']:checked");
        if (choice.value === answers[i]) {
            score = score + 1;
        }
        list = list + "<li>" + answers[i] + "</li>";
    }
    document.getElementById("result").innerHTML = "<h2>Your score: " + score + " / " + answers.length + "</h2><p>Correct answers:</p><ol>" + list + "</ol>";
}