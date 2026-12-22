// Fetch student details from student.json when deployed on GitHub Pages
fetch("student.json")
    .then(response => response.json())
    .then(data => {
        document.getElementById("student-name").textContent = data.name;
        document.getElementById("student-tagline").textContent = data.tagline;
        document.getElementById("student-about").textContent = data.about;
        document.getElementById("student-email").textContent = data.email;

        const githubLink = document.getElementById("student-github");
        githubLink.href = data.github;
        githubLink.textContent = data.github;

        const skillsList = document.getElementById("skills-list");
        skillsList.innerHTML = "";
        data.skills.forEach(skill => {
            const li = document.createElement("li");
            li.textContent = skill;
            skillsList.appendChild(li);
        });
    })
    .catch(error => {
        console.log("Using default HTML content:", error);
    });
