// Import required modules
const http = require('http');
const fs = require('fs');
const path = require('path');

// The path to our "database"
const usersFilePath = path.join(__dirname, 'users.json');

// Helper function to read the users file
const readUsers = (callback) => {
    fs.readFile(usersFilePath, 'utf8', (err, data) => {
        if (err) {
            // If the file doesn't exist, start with an empty array
            if (err.code === 'ENOENT') {
                return callback(null, []);
            }
            return callback(err);
        }
        try {
            const users = JSON.parse(data);
            callback(null, users);
        } catch (parseError) {
            callback(parseError);
        }
    });
};

// Helper function to write to the users file
const writeUsers = (users, callback) => {
    fs.writeFile(usersFilePath, JSON.stringify(users, null, 2), 'utf8', (err) => {
        callback(err);
    });
};

// Create the HTTP Server
const server = http.createServer((req, res) => {
    // --- Serve the HTML page for the root URL ---
    if (req.url === '/' && req.method === 'GET') {
        fs.readFile(path.join(__dirname, 'index.html'), (err, content) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Server Error');
                return;
            }
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content);
        });
    }
    // --- Handle Signup Request ---
    else if (req.url === '/signup' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const { username, password } = JSON.parse(body);

            if (!username || !password) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ message: 'Username and password are required.' }));
            }

            readUsers((err, users) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ message: 'Error reading user data.' }));
                }

                const userExists = users.find(user => user.username === username);
                if (userExists) {
                    res.writeHead(409, { 'Content-Type': 'application/json' }); // 409 Conflict
                    return res.end(JSON.stringify({ message: 'User already exists.' }));
                }

                users.push({ username, password });

                writeUsers(users, (err) => {
                    if (err) {
                        res.writeHead(500, { 'Content-Type': 'application/json' });
                        return res.end(JSON.stringify({ message: 'Error saving new user.' }));
                    }
                    res.writeHead(201, { 'Content-Type': 'application/json' }); // 201 Created
                    res.end(JSON.stringify({ message: 'Signup successful!' }));
                });
            });
        });
    }
    // --- Handle Login Request ---
    else if (req.url === '/login' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => {
            body += chunk.toString();
        });
        req.on('end', () => {
            const { username, password } = JSON.parse(body);

             if (!username || !password) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                return res.end(JSON.stringify({ message: 'Username and password are required.' }));
            }

            readUsers((err, users) => {
                if (err) {
                    res.writeHead(500, { 'Content-Type': 'application/json' });
                    return res.end(JSON.stringify({ message: 'Error reading user data.' }));
                }

                const foundUser = users.find(user => user.username === username && user.password === password);

                if (foundUser) {
                    res.writeHead(200, { 'Content-Type': 'application/json' });
                    res.end(JSON.stringify({ message: `Login successful! Welcome, ${username}!` }));
                } else {
                    res.writeHead(401, { 'Content-Type': 'application/json' }); // 401 Unauthorized
                    res.end(JSON.stringify({ message: 'Invalid username or password.' }));
                }
            });
        });
    }
    // --- Handle Not Found ---
    else {
        res.writeHead(44, { 'Content-Type': 'text/plain' });
        res.end('Not Found');
    }
});

// Start the server on port 3000
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Gatekeeper server running at http://localhost:${PORT}`);
});

