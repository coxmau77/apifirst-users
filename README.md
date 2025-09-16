# Users API

A full-stack application for managing users with authentication, authorization, and an admin panel. Built with Node.js, Express, MongoDB, and vanilla JavaScript.

## Features

- User registration and login
- JWT-based authentication
- Role-based authorization (user, admin, super)
- Admin panel for user management
- API-first design with OpenAPI specification
- Secure backend with helmet and input sanitization

## Architecture

### Backend

- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (jsonwebtoken)
- **Security:** Helmet, express-mongo-sanitize
- **Validation:** express-openapi-validator

### Frontend

- **Technology:** Vanilla JavaScript, HTML5, CSS3
- **Pages:** Signup, Signin, Admin Panel
- **Styling:** Custom CSS with variables

### API

- **Specification:** OpenAPI 3.0 (openapi.yaml)
- **Endpoints:** Auth, Users, Admin

## Installation

1. **Clone the repository:**

   ```bash
   git clone <repository-url>
   cd apifirst-users
   ```

2. **Backend Setup:**

   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your MongoDB URI and JWT secret
   ```

3. **Database:**

   - Ensure MongoDB is running locally or update MONGODB_URI in .env

4. **Frontend:**
   - No build required, static files in frontend/

## Usage

### Development

1. **Start Backend:**

   ```bash
   cd backend
   npm run dev
   ```

   Server runs on http://localhost:3000

2. **Frontend:**
   - Open `frontend/pages/signup.html` in browser
   - Or serve the frontend directory with a static server

### Production

1. **Build Backend:**

   ```bash
   cd backend
   npm run start
   ```

2. **Serve Frontend:**
   - Use a web server like Nginx or Apache to serve frontend/

## API Endpoints

### Authentication

- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login user

### Users

- `GET /users/profile` - Get user profile (authenticated)

### Admin (requires admin/super role)

- `GET /admin/users` - List all users
- `POST /admin/users` - Create user
- `PUT /admin/users/:id` - Update user
- `DELETE /admin/users/:id` - Delete user (super only)

## Environment Variables

- `PORT` - Server port (default: 3000)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - Secret key for JWT signing

## Security

- Password hashing with bcrypt
- JWT tokens for session management
- Helmet for security headers
- Input sanitization with express-mongo-sanitize
- Role-based access control

## Project Structure

```
apifirst-users/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   └── routes/
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── pages/
│   ├── scripts/
│   └── styles/
├── openapi.yaml
├── README.md
└── .gitignore
```

## Contributing

1. Follow the roadmap in `gemini.md`
2. Commit changes with descriptive messages
3. Test thoroughly before committing

## License

ISC
