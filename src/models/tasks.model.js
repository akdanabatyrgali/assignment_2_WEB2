const fs = require("node:fs/promises");
const path = require("node:path");
const { randomUUID } = require("node:crypto");

const filePath = path.join(__dirname, "../../data/tasks.json");

const fields = ["title", "description", "status", "dueDate"];
const statuses = ["todo", "in-progress", "done"];

async function readAll() {
    try {
        const data = await fs.readFile(filePath, "utf8");
        return JSON.parse(data);
    } catch (err) {
        if (err.code === "ENOENT") {
            await fs.mkdir(path.dirname(filePath), { recursive: true });
            await writeAll([]);
            return [];
        }
        throw err;
    }
}

async function writeAll(tasks) {
    await fs.writeFile(filePath, JSON.stringify(tasks, null, 2));
}

function pickFields(body) {
    const result = {};

    for (const field of fields) {
        if (Object.hasOwn(body, field)) {
            result[field] = body[field];
        }
    }

    return result;
}

function validate(body, partial = false) {
    const errors = [];

    if (!body || typeof body !== "object" || Array.isArray(body)) {
        return ["Body must be a JSON object"];
    }

    if (!partial || Object.hasOwn(body, "title")) {
        if (!Object.hasOwn(body, "title")) {
            errors.push("title is required");
        } else if (
            typeof body.title !== "string" ||
            body.title.trim().length === 0 ||
            body.title.length > 100
        ) {
            errors.push("title must be a string of 1-100 characters");
        }
    }

    if (!partial || Object.hasOwn(body, "status")) {
        if (!Object.hasOwn(body, "status")) {
            errors.push("status is required");
        } else if (!statuses.includes(body.status)) {
            errors.push("status must be one of: todo, in-progress, done");
        }
    }

    if (
        Object.hasOwn(body, "description") &&
        typeof body.description !== "string"
    ) {
        errors.push("description must be a string");
    }

    if (Object.hasOwn(body, "dueDate")) {
        const date = body.dueDate;

        if (
            typeof date !== "string" ||
            !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
            Number.isNaN(Date.parse(date)) ||
            new Date(date).toISOString().slice(0, 10) !== date
        ) {
            errors.push("dueDate must be a valid date in YYYY-MM-DD format");
        }
    }

    return errors;
}

async function findAll(status) {
    const tasks = await readAll();

    if (typeof status === "string") {
        return tasks.filter(task =>
            task.status.toLowerCase() === status.toLowerCase()
        );
    }

    return tasks;
}

async function findById(id) {
    const tasks = await readAll();
    return tasks.find(task => task.id === id);
}

async function create(body) {
    const tasks = await readAll();
    const now = new Date().toISOString();

    const task = {
        id: randomUUID(),
        ...pickFields(body),
        createdAt: now,
        updatedAt: now
    };

    tasks.push(task);
    await writeAll(tasks);

    return task;
}

async function update(id, body, partial = false) {
    const tasks = await readAll();
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return null;
    }

    const oldTask = tasks[index];

    tasks[index] = {
        ...(partial ? oldTask : {}),
        ...pickFields(body),
        id: oldTask.id,
        createdAt: oldTask.createdAt,
        updatedAt: new Date().toISOString()
    };

    await writeAll(tasks);

    return tasks[index];
}

async function remove(id) {
    const tasks = await readAll();
    const index = tasks.findIndex(task => task.id === id);

    if (index === -1) {
        return false;
    }

    tasks.splice(index, 1);
    await writeAll(tasks);

    return true;
}

module.exports = {
    validate,
    findAll,
    findById,
    create,
    update,
    remove
};