from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/courses')
def courses():
    return render_template('courses.html')

@app.route('/contact', methods=['GET', 'POST'])
def contact():
    if request.method == 'POST':
        form_data = request.form.to_dict()
        # Store data (e.g., append to JSON file or database)
        return jsonify({"message": "Inquiry received!"})
    return render_template('contact.html')

@app.route('/submit-form', methods=['POST'])
def submit_form():
    data = request.json
    # Simulating storage (you can write this data to a database or JSON file)
    print("Received Contact Form Submission:", data)
    return jsonify({"message": "Thank you! We'll get back to you soon."})

@app.route('/about')
def about():
    return render_template('about.html')

if __name__ == '__main__':
    app.run(debug=True)
