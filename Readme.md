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

*   **AdminAPI** (`/admin-api`): Handles operations restricted to administrators.
    *   `PUT /users/block`: Deactivates a user account, preventing them from logging in.
    *   `PUT /users/unblock`: Reactivates a previously blocked user account.
*   **AuthorAPI** (`/author-api`): Provides endpoints for content creators.
    *   `POST /users`: Registers a new author in the system.
    *   `POST /articles`: Creates a new blog article.
    *   `GET /articles/:authorId`: Retrieves all articles written by a specific author.
    *   `PUT /articles`: Edits the content or title of an existing article.
    *   `DELETE /articles`: Performs a soft delete on an article (marks it as inactive without permanently removing it from the database).
*   **UserAPI** (`/user-api`): Manages regular user operations and interactions.
    *   `POST /users`: Registers a new regular user.
    *   `GET /articles`: Retrieves all published articles available on the platform.
    *   `POST /articles`: Allows a user to post a comment on a specific article.
*   **Common-API** (`/common-api`): Contains shared endpoints accessible by Admin, Author, and User roles.
    *   `POST /login`: Authenticates credentials and issues an HTTP-only cookie containing the JWT.
    *   `GET /logout`: Clears the JWT cookie to end the user session securely.
    *   `PUT /change-password`: Allows an authenticated user to securely update their password.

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