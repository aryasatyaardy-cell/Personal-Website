const WelcomeObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('WelcomeShown');
            entry.target.classList.remove('HiddenWelcome');
        } else {
            entry.target.classList.add('HiddenWelcome');
            entry.target.classList.remove('WelcomeShown');
        }
    });
});

const WelcomeElements = document.querySelectorAll('.HiddenWelcome');
WelcomeElements.forEach((el) => WelcomeObserver.observe(el));





let DarkMode = localStorage.getItem('DarkMode');
const ThemeSwitch = document.getElementById('ThemeSwitch');

const EnableDarkMode = () => {
    document.body.classList.add('DarkMode')
    localStorage.setItem('DarkMode', 'active')
}

const DisableDarkMode = () => {
    document.body.classList.remove('DarkMode')
    localStorage.setItem('DarkMode', null)
}

if(DarkMode === "active") {
    EnableDarkMode()
}

ThemeSwitch.addEventListener("click", () => {
    DarkMode = localStorage.getItem('DarkMode')
    if (DarkMode !== "active"){
        EnableDarkMode()
    } else {
        DisableDarkMode()
    }
})

