const express = require('express');
const { resolve } = require('path');
const fs = require('fs');
const cookieParser = require('cookie-parser');

const app = express();
const port = 3010;

app.use(express.static('static'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const handleSignIn = (req, res) => {
  const username = req?.params?.username || req.body.username;
  const password = req.body.password;

  // Read users.json
  const usersData = fs.readFileSync(resolve(__dirname, 'users.json'), 'utf8');
  const users = JSON.parse(usersData);

  // Find the user
  const user = users.find((u) => u.user === username);

  // Check if user exists and password matches
  if (user && user.pass === password) {
    // Set session cookie
    res.cookie('session', username, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
    // Redirect to user page on success
    res.redirect(`/user/${username}`);
  } else {
    // Redirect back to index on failed authentication
    res.redirect('/?login=failed');
  }
};


app.get('/', (req, res) => {
  res.sendFile(resolve(__dirname, 'pages/index.html'));
});

app.post('/users/:username', handleSignIn);

app.post('/users', handleSignIn);

app.get('/user/:username', (req, res) => {
  const username = req.params.username;
  const sessionUser = req.cookies.session;

  // Check if user is authenticated via session cookie
  if (!sessionUser || sessionUser !== username) {
    return res.redirect('/');
  }

  // Read users.json
  const usersData = fs.readFileSync(resolve(__dirname, 'users.json'), 'utf8');
  const users = JSON.parse(usersData);

  // Find the user
  const user = users.find((u) => u.user === username);

  if (user) {
    // Load user.html and replace placeholder with user's name
    let userHTML = fs.readFileSync(
      resolve(__dirname, 'pages/user.html'),
      'utf8'
    );
    userHTML = userHTML.replace(/{{username}}/g, user.name);
    res.send(userHTML);
  } else {
    // Redirect to index if user not found
    res.redirect('/');
  }
});

app.get('/user', (req, res) => {
    res.redirect('/');
})

app.listen(port, () => {
  console.log(`Example app listening at http://localhost:${port}`);
});
