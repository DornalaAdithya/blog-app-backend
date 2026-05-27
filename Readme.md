# Blog Platform Backend

This repository contains the backend source code for a robust, role-based blogging platform. Built with Node.js and Express, it provides a RESTful API architecture designed to handle content management securely and efficiently.

## Core Technologies and Definitions

This project leverages the following modern web technologies:

*   **Node.js**: An open-source, cross-platform JavaScript runtime environment that executes JavaScript code outside a web browser. It is used here to build the scalable server-side application.
*   **Express.js**: A minimal and flexible Node.js web application framework that provides a robust set of features for web and mobile applications. It handles routing and HTTP requests seamlessly.
*   **MongoDB**: A NoSQL, document-oriented database program. Data is stored in flexible, JSON-like documents, making it ideal for the dynamic nature of blog content.
*   **Mongoose**: An Object Data Modeling (ODM) library for MongoDB and Node.js. It manages relationships between data, provides schema validation, and is used to translate between objects in code and the representation of those objects in MongoDB.
*   **JSON Web Tokens (JWT)**: An open standard used to share security information between a client and a server. JWTs are cryptographically signed and used in this project to securely authenticate users and maintain stateless sessions.
*   **Bcrypt.js**: A cryptographic library used for password hashing. It converts plain-text passwords into secure, fixed-length hashes before they are stored in the database, protecting user credentials even if the database is compromised.

## Architecture and Structure

The application is structured to separate concerns, making the codebase maintainable and scalable.

### 1. APIs (Routes and Controllers)
The `APIs` directory contains the core business logic and routing definitions. The application implements role-based access control with distinct APIs for different user types:
*   **AdminAPI**: Handles operations restricted to administrators, such as managing users and overseeing platform content.
*   **AuthorAPI**: Provides endpoints for content creators to draft, publish, edit, and delete their own blog articles.
*   **UserAPI**: Manages regular user operations, such as registration, profile management, and interaction with published content.
*   **Common-API**: Contains shared endpoints accessible by multiple roles (e.g., public article retrieval, shared login mechanics).

### 2. Models
The `models` directory defines the data structure and schema validation rules using Mongoose.
*   **ArticleModel**: Represents the structure of a blog post, defining fields like title, content, author reference, timestamps, and status (draft/published).
*   **UserTypeModel**: Represents the user entities (Admins, Authors, Users), defining fields for credentials, roles, and profile information.

### 3. Middlewares
The `middlewares` directory contains functions that intercept incoming requests before they reach the core API logic.
*   **verifyToken**: A security middleware that intercepts requests requiring authentication. It extracts the JWT from the request headers, verifies its signature, and attaches the decoded user payload to the request object. If the token is invalid or missing, the request is rejected.
*   **checkAuthor**: An authorization middleware that ensures the authenticated user making the request possesses the 'Author' role, preventing unauthorized users from accessing content creation endpoints.

## Setup and Installation Instructions

Follow these steps to set up the project locally on your machine.

### Prerequisites
*   Node.js installed on your system.
*   MongoDB installed locally, or a connection string to a MongoDB cluster (like MongoDB Atlas).

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/DornalaAdithya/blog-app-backend.git
    cd blog-app-backend
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Configure Environment Variables:**
    Create a `.env` file in the root directory of the project and define the following variables:
    ```env
    PORT=5000
    DB_URL="your_mongodb_connection_string_here"
    SECRET_KEY="your_secure_random_string_for_jwt_signing"
    ```
    *Replace the placeholder values with your actual database URL and a strong secret key.*

4.  **Start the server:**
    ```bash
    npm start
    ```
    *Note: Ensure your MongoDB server is running if using a local database.* The server should now be running and listening for requests on the specified port.