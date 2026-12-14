const openButton = document.getElementById("openButton");
const closeButton = document.getElementById("closeButton");
const secretWindow = document.getElementById("secretWindow");

openButton.addEventListener("click", function(){
    secretWindow.classList.add("show");
});

closeButton.addEventListener("click", function(){
    secretWindow.classList.remove("show");
});

const verifyButton = document.getElementById("verifyButton");
const message = document.getElementById("message");

verifyButton.addEventListener("click", function() {

    message.textContent = "SYSTEM CHECK COMPLETE. SUBJECT IS EXTREMELY SWEET.";

    verifyButton.textContent = "VERIFICATION COMPLETE";

});

const passwordInput = document.getElementById("passwordInput");
const checkButton = document.getElementById("checkButton");
const accessMessage = document.getElementById("accessMessage");

checkButton.addEventListener("click", function() {

    let password = passwordInput.value;

    if (password === "AVIATO") {

        accessMessage.textContent = "ACCESS GRANTED. WELCOME, BOO.";
        setTimeout(function(){
            window.location.href = "main.html";
        }, 1500);

    } else {

        accessMessage.textContent = "ACCESS DENIED. NICE TRY.";

    }

});
