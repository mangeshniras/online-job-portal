document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let error = document.getElementById("error");

    if (email === "" || password === "") {
        error.innerText = "Please fill all fields!";
    } else {
        error.innerText = "";
        
        // Redirect to home page
        window.location.href = "index.html";
    }
});


// home page search job filter js

function filterJobs() {
    let input = document.getElementById("searchInput").value.toLowerCase();
    let jobs = document.getElementsByClassName("job-card");

    for (let i = 0; i < jobs.length; i++) {
        let job = jobs[i];

        if (input === "") {
            job.style.display = "block";
        } 
        else if (job.classList.contains(input)) {
            job.style.display = "block";
        } 
        else {
            job.style.display = "none";
        }
    }
}


// popup js

function openPopup() {
    document.getElementById("applyPopup").style.display = "flex";
}

function closePopup() {
    document.getElementById("applyPopup").style.display = "none";
}

function submitForm(event) {
    event.preventDefault();

    alert("Application Submitted Successfully!");

    closePopup();
}