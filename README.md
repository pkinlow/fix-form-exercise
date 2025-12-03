# Fix Form Exercise

This is a simple [ExpressJS](https://expressjs.com/) application that displays a sign-in page and a user dashboard page after successful authentication.

## Overview

The application allows users to:
- Sign in with a username and password
- View a personalized dashboard page after authentication
- Log out and return to the sign-in page

## Installation

1. **Clone or download** the project to your local machine

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to `http://localhost:3010`

## Test Credentials

You can use any of the following credentials to test the application:

| Username   | Password |
|------------|----------|
| spiderman  | peter    |
| superman   | clark    |
| batman     | bruce    |

---

## Exercise

### Instructions

Review the codebase for this application. Your task is to:

1. **Identify issues** in this application
2. **Rank the issues** from most critical to least critical
3. **Explain why** each issue is a problem and what the potential impact could be
4. **Propose solutions** for how you would fix each issue

### Files to Review

- `index.js` - Express server and route handlers
- `pages/index.html` - Sign-in page
- `pages/user.html` - User dashboard page
- `users.json` - User data storage