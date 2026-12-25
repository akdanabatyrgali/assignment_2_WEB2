const express = require("express");

const tasksRouter = require("./routes/tasks.routes");

const requestId = require("./middleware/requestId");
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");
const errorHandler = require("./middleware/errorHandler");
const methodNotAllowed = require("./middleware/methodNotAllowed");

const app = express();

app.use(requestId);
app.use(logger);
app.use(express.json({ strict: false }));

app.route("/")
    .head(methodNotAllowed(["GET"]))
    .get((req, res) => {
        res.status(200).json({
            name: "Akdana Batyrgali",
            group: "SE-2534",
            variant: 0,
            resource: "tasks",
            endpoints: [
                "GET /",
                "GET /api/tasks",
                "GET /api/tasks?status=todo",
                "GET /api/tasks/:id",
                "POST /api/tasks",
                "PUT /api/tasks/:id",
                "PATCH /api/tasks/:id",
                "DELETE /api/tasks/:id"
            ]
        });
    })
    .all(methodNotAllowed(["GET"]));

app.use("/api/tasks", tasksRouter);

app.use(notFound);
app.use(errorHandler);

module.exports = app;