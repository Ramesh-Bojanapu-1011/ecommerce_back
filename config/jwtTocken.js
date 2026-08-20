const jwt = require('jsonwebtoken');

/**
 * The function `generate_Token` generates a JWT token with the provided `id` using a secret key and
 * sets an expiration time of 1 day.
 * @param id - The `id` parameter is typically a unique identifier for a user or entity in your system.
 * It is used to generate a JSON Web Token (JWT) that can be used for authentication and authorization
 * purposes.
 * @returns A JSON Web Token (JWT) is being returned by the `generate_Token` function. The JWT is
 * signed with the provided `id` and a secret key stored in the environment variable `jwt_secret`, and
 * it has an expiration time of 1 day.
 * to find more about jwt visit https://jwt.io/introduction
 * to create jwt token visit https://jwt.io/
 * to create jwt secret key run this command in terminal node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
 */

const jwtSecret = require('crypto').randomBytes(64).toString('hex');

const generate_Token = (id) => {
  return jwt.sign({ id }, jwtSecret, { expiresIn: '1d' });
};
module.exports = { generate_Token };
