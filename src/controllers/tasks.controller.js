const model = require("../models/tasks.model");

function missing(res) {
    return res.status(404).json({
        error: {
            status: 404,
            message: "Task not found"
        }
    });
}

async function getAll(req, res) {
    const tasks = await model.findAll(req.query.status);

    res.status(200).json({
        count: tasks.length,
        data: tasks
    });
}

async function getOne(req, res) {
    const task = await model.findById(req.params.id);

    if (!task) {
        return missing(res);
    }

    res.status(200).json({ data: task });
}

async function create(req, res) {
    const task = await model.create(req.body);

    res.set("Location", `/api/tasks/${task.id}`);

    res.status(201).json({ data: task });
}

async function replace(req, res) {
    const task = await model.update(
        req.params.id, req.body, false
    );

    if (!task) {
        return missing(res);
    }

    res.status(200).json({ data: task });
}

async function patch(req, res) {
    const task = await model.update(
        req.params.id, req.body, true
    );

    if (!task) {
        return missing(res);
    }

    res.status(200).json({ data: task });
}

async function remove(req, res) {
    const deleted = await model.remove(req.params.id);

    if (!deleted) {
        return missing(res);
    }

    res.status(204).end();
}

module.exports = {
    getAll,
    getOne,
    create,
    replace,
    patch,
    remove
};