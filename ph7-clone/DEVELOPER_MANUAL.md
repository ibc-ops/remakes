# pH7Clone Developer Manual

## Introduction

This document provides instructions for developers on how to set up, run, and work with the pH7Clone codebase.

**IMPORTANT:** This project uses `yarn` as its package manager due to instabilities with `npm` in the development environment. It is highly recommended to use `yarn` for all dependency management.

## 1. Project Structure

The project is a monorepo with a separate backend and frontend.

```
ph7-clone/
├── server/         # Node.js, Express, Sequelize Backend
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── node_modules/ (auto-generated)
│   └── package.json
│
├── client/         # React (Vite) Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   └── ...
│   ├── node_modules/ (auto-generated)
│   └── package.json
│
├── .gitignore
├── ADMIN_MANUAL.md
├── DEVELOPER_MANUAL.md
└── USER_MANUAL.md
```

## 2. Backend Setup

The backend is a Node.js application using the Express framework and Sequelize ORM to connect to a MySQL database.

### Prerequisites

*   Node.js (v16 or later recommended)
*   Yarn package manager
*   A running MySQL database instance

### Steps

1.  **Configure Database Connection:**
    Open the `server/config/config.json` file. This file contains connection details for `development`, `test`, and `production` environments. Update the `development` section with your local MySQL database credentials:
    *   `username`: Your MySQL username.
    *   `password`: Your MySQL password.
    *   `database`: The name of the database to use. You must create this database in MySQL yourself.
    *   `host`: The host of your database (e.g., `localhost`).

2.  **Install Dependencies:**
    Navigate to the `server` directory and install the required packages using `yarn`.

    ```bash
    cd ph7-clone/server
    yarn install
    ```

3.  **Run Database Migrations (Optional - Not yet implemented):**
    Once migration files are created in the `migrations` directory, you can run them with the Sequelize CLI:
    ```bash
    npx sequelize-cli db:migrate
    ```

4.  **Run the Server:**
    Start the backend server. It will run on `http://localhost:8080` by default.

    ```bash
    # Still in the server/ directory
    yarn start
    ```

## 3. Frontend Setup

The frontend is a React application built with Vite.

### Prerequisites

*   Node.js (v16 or later recommended)
*   Yarn package manager

### Steps

1.  **Install Dependencies:**
    Navigate to the `client` directory and install the required packages using `yarn`.

    ```bash
    cd ph7-clone/client
    yarn install
    ```

2.  **Run the Frontend Development Server:**
    Start the Vite development server. It will typically run on `http://localhost:5173`.

    ```bash
    # Still in the client/ directory
    yarn dev
    ```

## 4. Running the Full Application

To run the full application, you must have both the backend and frontend servers running simultaneously in separate terminal sessions.

1.  **Terminal 1 (Backend):**
    ```bash
    cd ph7-clone/server
    yarn start
    ```
2.  **Terminal 2 (Frontend):**
    ```bash
    cd ph7-clone/client
    yarn dev
    ```

You can then access the web application by navigating to the frontend's URL (e.g., `http://localhost:5173`) in your web browser.
