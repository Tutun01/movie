
const mode = document.getElementById("mode");

    mode.addEventListener("click", function(event) {
        event.preventDefault();

        if (mode.textContent === "Dark mode") {
            enableDarkMode()
        } else {
            disableDarkMode()
        }

        function enableDarkMode() {
            mode.innerText = "Light mode";
            document.body.classList.add("dark-mode");
        }

        function disableDarkMode() {
            mode.innerText = "Dark mode";
            document.body.classList.remove("dark-mode");
        }

    })