# ⚙️ QuickHire Backend

The robust API powering the QuickHire platform, handling authentication, job management, and application processing.

## 🛠 Tech Stack

* **Runtime**: [Node.js](https://nodejs.org/)
* **Framework**: [Express.js](https://expressjs.com/)
* **Language**: [TypeScript](https://www.typescriptlang.org/)
* **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
* **Authentication**: [JSON Web Tokens (JWT)](https://jwt.io/)
* **Validation**: [Zod](https://zod.dev/)

## 🔒 Security Features

* **JWT Authentication**: Secure login with role-based access control (RBAC).
* **Password Hashing**: Bcrypt for secure user credential storage.
* **CORS**: Configured for secure cross-origin requests from the frontend.
* **Admin Verification**: Strict validation for job creation and deletion endpoints.

## 📡 API Endpoints (Core)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/login` | User login & token generation | Public |
| `GET` | `/api/auth/admin-info` | Get current admin profile info | Admin |
| `GET` | `/api/jobs` | Retrieve all job listings | Public |
| `GET` | `/api/jobs/:id` | Get specific job details | Public |
| `POST` | `/api/jobs` | Create a new job listing | Admin |
| `DELETE` | `/api/jobs/:id` | Remove a job listing | Admin |
| `POST` | `/api/applications` | Apply for job | Public |


## 🚀 Getting Started

1.  **Clone the repository**:
    ```bash
    git clone [https://github.com/I-am-MoRsHeD/qtec-quickhire-backend](https://github.com/I-am-MoRsHeD/qtec-quickhire-backend)
    cd qtec-quickhire-backend
    ```

2.  **Install dependencies**:
    ```bash
    pnpm install
    ```

3. **Configure Environment**:
    Create a `.env` file:
    ```env
    PORT=5000
    MONGO_URI=your_mongodb_connection_string
    NODE_ENV=development
    BCRYPT_SALT_ROUNDS=salt rounds for hashed password

    #jwt
    JWT_ACCESS_SECRET=your_super_secret_key
    JWT_ACCESS_EXPIRES=expires
    JWT_REFRESH_SECRET=secret
    JWT_REFRESH_EXPIRES=expires

    #super admin credentials
    DEFAULT_ADMIN_EMAIL=admin_email
    DEFAULT_ADMIN_PASSWORD=password for admin

    # origins
    ORIGINS=frontend urls (e.g. url1, url2)
    ```

4. **Start the server**:
    ```bash
    pnpm dev
    ``` 

## 🛠 Development Commands

* `pnpm dev`: Starts the server in development mode with hot-reload (Nodemon).
* `pnpm build`: Compiles TypeScript to JavaScript.
* `pnpm start`: Runs the production build.