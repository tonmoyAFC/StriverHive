# StriverHive

StriverHive is a JavaScript project for managing user accounts and tasks. The backend uses Node.js, Express, and MongoDB through Mongoose.

## API

| Area | Routes |
| --- | --- |
| Accounts | `POST /users/register`, `POST /users/login` |
| Tasks | `GET /tasks`, `POST /tasks`, `GET /tasks/:id`, `PUT /tasks/:id`, `DELETE /tasks/:id` |

## Run the backend locally

Install Node.js and npm, and have a MongoDB instance available. Configure a local `server/.env` with your own values.

```dotenv
MONGO_URI=mongodb://127.0.0.1:27017/striverhive
JWT_SECRET=replace-with-a-generated-local-secret
PORT=5000
```

Keep these values local. Use a database dedicated to development.

```sh
cd server
npm ci
npm start
```

The API listens on port 5000 by default. To check that it is responding, try registering a test account or calling the login endpoint with a test account.

## Frontend availability

The `client` entry points to a separate Git commit. This repository currently provides no submodule URL, so the instructions above cover the backend only.
