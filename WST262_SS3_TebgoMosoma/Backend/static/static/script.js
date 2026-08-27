document.addEventListener("DOMContentLoaded", function() {
    const courses = [
        {
            title: "Web Development",
            description: "Learn to build websites using HTML, CSS, and JavaScript.",
            duration: "6 weeks",
            mode: "Self-paced",
            prerequisites: "Basic computer literacy",
            image: "Image 1.jfif"
        },
        {
            title: "Cybersecurity",
            description: "Master essential skills to protect networks and systems.",
            duration: "8 weeks",
            mode: "Instructor-led",
            prerequisites: "Networking fundamentals",
            image: "Image 2.jfif"
        },
        {
            title: "Data Science",
            description: "Analyze and visualize data using Python and R.",
            duration: "10 weeks",
            mode: "Self-paced",
            prerequisites: "Basic math & programming",
            image: "Image 3.jfif"
        }
    ];

    const coursesContainer = document.getElementById("courses-container");

    courses.forEach((course, index) => {
        const courseCard = document.createElement("div");
        courseCard.classList.add("col-md-4");

        courseCard.innerHTML = `
            <div class="card">
                <img src="${course.image}" class="card-img-top" alt="${course.title}">
                <div class="card-body text-center">
                    <h5 class="card-title">${course.title}</h5>
                    <p class="card-text">${course.description}</p>
                    <button class="btn btn-primary" onclick="showCourseDetails(${index})">View Details</button>
                </div>
            </div>
        `;

        coursesContainer.appendChild(courseCard);
    });
});

function showCourseDetails(index) {
    const courses = [
        {
            title: "Web Development",
            description: "Learn to build websites using HTML, CSS, and JavaScript.",
            duration: "6 weeks",
            mode: "Self-paced",
            prerequisites: "Basic computer literacy",
            image: "Image 1.jfif"
        },
        {
            title: "Cybersecurity",
            description: "Master essential skills to protect networks and systems.",
            duration: "8 weeks",
            mode: "Instructor-led",
            prerequisites: "Networking fundamentals",
            image: "Image 2.jfif"
        },
        {
            title: "Data Science",
            description: "Analyze and visualize data using Python and R.",
            duration: "10 weeks",
            mode: "Self-paced",
            prerequisites: "Basic math & programming",
            image: "Image 3.jfif"
        }
    ];

    document.getElementById("modalTitle").innerText = courses[index].title;
    document.getElementById("modalContent").innerHTML = `
        <p>${courses[index].description}</p>
        <p><strong>Duration:</strong> ${courses[index].duration}</p>
        <p><strong>Mode:</strong> ${courses[index].mode}</p>
        <p><strong>Prerequisites:</strong> ${courses[index].prerequisites}</p>
    `;
    
    new bootstrap.Modal(document.getElementById("courseModal")).show();
}

document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        message: document.getElementById("message").value
    };

    fetch("http://localhost:5000/submit-form", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
    })
    .then(response => response.json())
    .then(data => {
        document.getElementById("responseMessage").innerText = data.message;
        document.getElementById("contactForm").reset();
    })
    .catch(error => console.error("Error submitting form:", error));
});
