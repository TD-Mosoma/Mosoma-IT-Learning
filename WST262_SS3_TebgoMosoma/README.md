Mosoma IT Learning 

Overview:
Mosoma IT Learning is an online learning platform that is a full-stack web application designed to provide high-quality IT courses to learners. It features responsive design, dynamic course content, and seamless backend integration.

Technologies Used:
- Frontend: HTML  
- Backend: Flask (Python), Node.js, CSS (Bootsrap), JavaScript
- Tools & Libraries: Fetch API, Bootstrap for styling, Flask for server-side rendering  

Features:
**Responsive Design:** Built with Bootstrap to ensure a mobile-friendly experience.  
**Dynamic Course Listings:** Courses are fetched dynamically from a backend.  
**Form Submission:** Contact form submits inquiries to the Flask backend.  
**Testimonials:** Users can submit feedback, stored via a Node.js API.  
**Navigation & Layout:** Reusable templates (`base.html`) for a consistent structure.  

Setup Instructions:
1. Install Dependencies
2. Ensure Python and Node.js are installed.
3. (Flask set-up)
    pip install flask

Folder Structure:
WST262_SS3_TebogoMosoma/
|-- Backend/ 
|-- |-- static/         
│-- |-- |-- images/     
│-- |-- |-- style.css   
│-- |-- |-- script.js   
|-- |-- templates/      
│-- |-- |-- base.html
│-- |-- |-- index.html
│-- |-- |-- courses.html
│-- |-- |-- contact.html
│-- |-- |--about.html
|-- |-- app.py          
|-- Node/           
│-- |-- server.js
|-- Frontend/
|-- |-- index.html
|-- |-- about.html
|-- |-- contact.html
|-- |-- courses.html
|-- README.md       

Credits:
This project is built using open-source tools such as Flask, Bootstrap, and Node.js.