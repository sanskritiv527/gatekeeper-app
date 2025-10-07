Code Academy - Gatekeeper App
This project is a simple user authentication system created with Node.js. It serves as a "Gatekeeper" for a learning portal, allowing new students to sign up and existing students to log in.

The application uses the built-in http and fs (File System) modules of Node.js and does not require any external libraries. User data is stored in a simple users.json file.

Features
User Signup: New users can register with a username and password.

User Login: Existing users can log in to access the portal.

Simple Frontend: An index.html file provides a basic interface to interact with the backend.

File Structure
index.js: The main server file that handles all the logic for requests and responses.

index.html: The frontend page with forms for signing up and logging in.

users.json: A simple file that acts as the database to store user credentials.

package.json: Contains project metadata and defines the start script.

README.md: This file!

Project Structure
Here is a visual representation of the folder structure:

gatekeeper-app/
├── 📄 index.html      # Frontend user interface
├── 📄 index.js        # Main Node.js server logic
├── 📄 package.json    # Project metadata and scripts
├── 📄 users.json      # Simple file-based database
└── 📄 README.md        # Project explanation and instructions

How to Run the Project
Prerequisites: Make sure you have Node.js installed on your computer.

Download Files: Place all the project files (index.js, index.html, users.json, package.json) into a single folder named gatekeeper-app.

Start the Server: Open your terminal or command prompt, navigate to the project folder, and run the following command:

node index.js

Access the App: Open your web browser and go to http://localhost:3000. You will see the signup and login forms.

Important Security Note
For this educational project, passwords are stored in plain text in the users.json file. This is not secure and should never be done in a real-world application. In a production environment, you should always "hash" and "salt" passwords using a library like bcrypt.