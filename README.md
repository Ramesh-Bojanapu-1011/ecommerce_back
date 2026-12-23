# E-Commerce Backend API

A REST API for an e-commerce application built with Node.js, Express, MongoDB, Mongoose, and JWT authentication.

## Features

- User registration, login, logout, refresh tokens, and password reset
- User profiles, blocking, and admin role management
- Product CRUD operations
- Shopping cart and wishlist operations
- Blog CRUD operations, likes, and dislikes
- JWT authentication and admin authorization middleware
- Password hashing with bcrypt
- CORS, request logging, and centralized error handling

## Technology Stack

- Node.js
- Express.js
- MongoDB and Mongoose
- JSON Web Tokens
- bcrypt
- Nodemailer
- cookie-parser
- dotenv
- Morgan
- Prettier

## Project Structure

```text
ecommerce_back/
├── config/
│   ├── dbconnect.js
│   ├── jwtTocken.js
│   └── RefreshTocan.js
├── contoller/
│   ├── blogcontroler.js
│   ├── emailcontroler.js
│   ├── productcontroler.js
│   └── usrecontrol.js
├── middlewares/
│   ├── authmiddleware.js
│   └── errorhandler.js
├── models/
│   ├── blogmodel.js
│   ├── productmodel.js
│   └── usermodel.js
├── routes/
│   ├── authroute.js
│   ├── blogroute.js
│   └── projuctroute.js
├── utils/
│   └── validatemongodgid.js
├── index.js
├── package.json
└── README.md
```

## Prerequisites

- Node.js 20 or newer
- npm
- MongoDB Community Server or a MongoDB Atlas connection string

## Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Ramesh-Bojanapu-1011/ecommerce_back.git
   cd ecommerce_back
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root:

   ```env
   PORT=4000
   MONGO_URI=mongodb://127.0.0.1:27017/ecommerce
   jwt_sckrit=replace-with-a-long-random-secret
   FRONTEND_URL=http://localhost:3000
   ```

4. Generate a JWT secret:

   ```bash
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

   Copy the generated value to `jwt_sckrit`. Never commit `.env` or credentials to source control.

5. Start the development server:

   ```bash
   npm start
   ```

The API listens on `http://localhost:4000` unless `PORT` is set.

## Root Endpoint

```http
GET /
```

Returns the status and links to the main user, product, and blog collections.

## API Endpoints

### Users

Base path: `/api/user`

| Method   | Endpoint                       | Access              | Description                                 |
| -------- | ------------------------------ | ------------------- | ------------------------------------------- |
| `POST`   | `/register`                    | Public              | Register a user                             |
| `POST`   | `/login`                       | Public              | Login and receive a JWT                     |
| `GET`    | `/logout`                      | Public              | Clear the refresh-token cookie              |
| `GET`    | `/refresh`                     | Public              | Use the refresh-token cookie to issue a JWT |
| `POST`   | `/forgot-password`             | Public              | Send a password-reset token                 |
| `POST`   | `/reset-password-token/:token` | Public              | Reset a password                            |
| `GET`    | `/all_users`                   | Public              | Get all users                               |
| `GET`    | `/get-user-details/:id`        | Public              | Get one user                                |
| `PUT`    | `/update-user/:id`             | -                   | Update a user                               |
| `DELETE` | `/delete/:id`                  | Public              | Delete a user                               |
| `POST`   | `/update-password`             | Authenticated       | Change the current user's password          |
| `POST`   | `/user-type/:id`               | Authenticated admin | Get user details through an admin route     |
| `POST`   | `/block-user/:id`              | Authenticated admin | Block a user                                |
| `POST`   | `/unblock-user/:id`            | Authenticated admin | Unblock a user                              |

### Products

Base path: `/api/product`

| Method   | Endpoint                      | Access              | Description                        |
| -------- | ----------------------------- | ------------------- | ---------------------------------- |
| `GET`    | `/all`                        | Public              | Get all products                   |
| `GET`    | `/getproduct/:id`             | Public              | Get a product                      |
| `POST`   | `/create_product`             | Authenticated admin | Create a product                   |
| `PUT`    | `/update/:id`                 | Authenticated admin | Update a product                   |
| `DELETE` | `/delete/:id`                 | Authenticated admin | Delete a product                   |
| `POST`   | `/add_product_to_cart`        | Authenticated       | Add a product to the cart          |
| `POST`   | `/remove_product_from_cart`   | Authenticated       | Remove a product from the cart     |
| `POST`   | `/add_product_to_wishlist`    | Authenticated       | Add a product to the wishlist      |
| `POST`   | `/remove_product_to_wishlist` | Authenticated       | Remove a product from the wishlist |

### Blogs

Base path: `/api/blog`

| Method   | Endpoint                | Access              | Description    |
| -------- | ----------------------- | ------------------- | -------------- |
| `GET`    | `/all`                  | Public              | Get all blogs  |
| `GET`    | `/getBlogById/:id`      | Public              | Get a blog     |
| `POST`   | `/create`               | Authenticated admin | Create a blog  |
| `PUT`    | `/update/:id`           | Authenticated admin | Update a blog  |
| `DELETE` | `/deleteblog/:id`       | Authenticated admin | Delete a blog  |
| `PUT`    | `/likeblog/:blog_id`    | Authenticated       | Like a blog    |
| `PUT`    | `/dislikeblog/:blog_id` | Authenticated       | Dislike a blog |

## Authentication

Protected routes expect a bearer access token:

```http
Authorization: Bearer <access_token>
```

The login response includes `data.tocken`, the application's access token field. The refresh token is stored in an HTTP-only cookie after login.

Example login request:

```bash
curl -X POST http://localhost:4000/api/user/login \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com","password":"password"}'
```

## Data Models

### User

- `Fist_name`, `Last_name`, `email`, and `mobile`
- Hashed `password`
- `role`, defaulting to `user`
- `isBlocked`, defaulting to `false`
- Cart, address references, and wishlist
- Refresh token and password-reset fields

### Product

- `title`, `slug`, `description`, `price`
- `category`, `brand`, `quantity`, `sold`
- `image`, `color`, and `ratings`

### Blog

- `tilte`, `decription`, `catagary`, and `author`
- View count
- Likes and dislikes
- `image`

> The blog and user field names preserve the model names currently used by the application. The API may be renamed in a future refactor.

## Environment Variables

| Variable       | Required            | Description                                            |
| -------------- | ------------------- | ------------------------------------------------------ |
| `MONGO_URI`    | Yes                 | MongoDB connection string                              |
| `jwt_sckrit`   | Yes                 | Secret used to sign and verify access and refresh JWTs |
| `PORT`         | No                  | Server port; defaults to `4000`                        |
| `FRONTEND_URL` | Password reset only | Base URL used to build reset links                     |

## Available Scripts

```bash
npm start   # Start the server with nodemon
npm test    # No automated test suite is currently configured
npm run format
```

`npm run format` writes Prettier formatting and then verifies the files.

## Development Notes

- The server enables CORS for all origins. Restrict this in production.
- The password reset email implementation uses Nodemailer and currently includes service-specific credentials. Move those credentials to environment variables before deployment.
- No automated test suite is currently implemented.
- `.env` and `node_modules` should remain excluded from source control.

## Contributing

1. Create a feature branch:

   ```bash
   git checkout -b feature/my-feature
   ```

2. Make and format your changes:

   ```bash
   npm run format
   ```

3. Commit and push the branch:

   ```bash
   git add .
   git commit -m "Add my feature"
   git push origin feature/my-feature
   ```

4. Open a pull request.

## License

ISC

## Links

- [Repository](https://github.com/Ramesh-Bojanapu-1011/ecommerce_back)
- [Issues](https://github.com/Ramesh-Bojanapu-1011/ecommerce_back/issues)
