# Node Todo API

A REST API for todos, built with Express, MongoDB (Mongoose) and Joi validation.

![Node.js](https://img.shields.io/badge/Node.js-18%2B-339933) ![Express](https://img.shields.io/badge/Express-4-000000) ![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose%208-47A248)

## Getting started

You need Node.js 18 or later and a running MongoDB server.

```bash
git clone https://github.com/m7amdelbana/node-todo-app.git
cd node-todo-app
npm install
npm start
```

The API listens on <http://localhost:8000>.

## Configuration

| Variable | Default |
| --- | --- |
| `PORT` | `8000` |
| `MONGODB_URI` | `mongodb://127.0.0.1:27017/tododb` |

`.env.example` lists both. With Node.js 20.6 or later you can copy it to `.env` and run `node --env-file=.env app.js`.

## Endpoints

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/todos` | List all todos |
| `GET` | `/api/todos/:id` | Get one todo |
| `POST` | `/api/todos` | Create a todo |
| `PUT` | `/api/todos/:id` | Update a todo |
| `DELETE` | `/api/todos/:id` | Delete a todo |

`title` and `task` are required for `POST` and `PUT`. `completed` is optional.

```bash
curl -X POST http://localhost:8000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Groceries", "task": "Buy milk"}'
```

Invalid input returns `400`, and an unknown ID returns `404`.

## Project structure

```text
app.js             Express setup, error handling and startup
config/index.js    Environment configuration
models/todo.js     Mongoose model and Joi validation
routes/todos.js    CRUD routes
```

## Limitations

The API has no authentication. Add it before exposing the service publicly.

## Author

**Mohamed Elbana** · [GitHub](https://github.com/m7amdelbana) · [LinkedIn](https://www.linkedin.com/in/mohamed-elbana-a5a214ab)

Questions and suggestions are welcome: please open an issue.
