const express = require('express');
const fs = require('fs');

const app = express();
app.use(express.json());

app.get('/testimonials', (req, res) => {
    const testimonials = JSON.parse(fs.readFileSync('data.json'));
    res.json(testimonials);
});

app.post('/submit-testimonial', (req, res) => {
    const newTestimonial = req.body;
    const testimonials = JSON.parse(fs.readFileSync('data.json'));
    testimonials.push(newTestimonial);
    fs.writeFileSync('data.json', JSON.stringify(testimonials));
    res.json({ message: "Testimonial added!" });
});

// Rotating testimonials
  const testimonials = [
    "“Amazing courses, very practical!” – Tebogo M.",
    "“Flexible schedule made it so easy to learn.” – Lerato L.",
    "“The instructors are top-notch!” – Benjamin M.",
  ];
  
  let current = 0;
  const container = document.getElementById('testimonial-container');
  
  function showTestimonial() {
    container.textContent = testimonials[current];
    current = (current + 1) % testimonials.length;
  }
  
  showTestimonial(); // Initial
  setInterval(showTestimonial, 4000); // Rotate every 4 seconds

app.listen(3000, () => console.log("Node.js Server Running on Port 3000"));
