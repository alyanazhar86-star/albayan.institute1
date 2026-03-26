
AOS.init();

(function () {
    emailjs.init("jHWc-bGY4WNjiU3Gp"); // 🔥 Replace
})();

document.getElementById("contact-form")
    .addEventListener("submit", function (event) {
        event.preventDefault();
        emailjs.sendForm("service_qj0a3fd", "template_6fupbwl", this)
            .then(function () {
                alert("Message Sent Successfully ✅");
            }, function (error) {
                alert("Failed to Send ❌");
            });
    });
