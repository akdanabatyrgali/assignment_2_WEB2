const model = require("../models/tasks.model");

function validate(req, res, next) {
    const partial = req.method === "PATCH";

    const errors = model.validate(req.body, partial);

    if (errors.length > 0) {
        return res.status(400).json({
            error: {
                status: 400,
                message: "Validation failed",
                details: errors
            }
        });
    }

    next();
}

module.exports = validate;