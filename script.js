const skills = [
    { name: "HTML", level: 85 },
    { name: "CSS", level: 75 },
    { name: "JavaScript", level: 65 },
    { name: "Responsive Design", level: 70 }
];

const skillsContainer = document.getElementById("skills-container");

if (skillsContainer) {
    for (const currentSkill of skills) {
        const skillElement = document.createElement("div");
        skillElement.className = "skill";

        const label = document.createElement("div");
        label.className = "skill-label";

        const nameSpan = document.createElement("span");
        nameSpan.textContent = currentSkill.name;

        const percentSpan = document.createElement("span");
        percentSpan.textContent = currentSkill.level + "%";

        label.appendChild(nameSpan);
        label.appendChild(percentSpan);

        const bar = document.createElement("div");
        bar.className = "skill-bar";

        const fill = document.createElement("div");
        fill.className = "skill-fill";
        fill.style.width = currentSkill.level + "%";

        bar.appendChild(fill);
        skillElement.appendChild(label);
        skillElement.appendChild(bar);
        skillsContainer.appendChild(skillElement);
    }
}

const themeButton = document.getElementById("theme-toggle");

if (themeButton) {
    themeButton.addEventListener("click", function () {
        const isLightMode = document.body.classList.toggle("light-mode");
        themeButton.textContent = isLightMode ? "\u{1F319}" : "\u2600\uFE0F";
    });
}

const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("fullName").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const result = document.getElementById("form-result");

        result.replaceChildren();
        result.className = "error";

        if (!name || !email || !subject || !message) {
            result.textContent = "Please complete all fields.";
        } else if (message.length < 10) {
            result.textContent = "Your message must contain at least 10 characters.";
        } else {
            result.className = "success";
            const link = document.createElement("a");
            const body = message + "\n\n" + name + "\n" + email;
            link.href = "mailto:marjanbaha92@gmail.com?subject=" +
                encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
            link.textContent = "Open email app to send your message";
            result.appendChild(link);
        }
    });
}
