function sendEmail(event) {
    event.preventDefault();
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var text = document.getElementById("message").value + " - " + name + " (" + email + ")";
    window.location.href = "mailto:jerbichaima81@gmail.com?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(text);
}