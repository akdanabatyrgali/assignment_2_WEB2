const express = require("express");

const controller = require("../controllers/tasks.controller");
const validate = require("../middleware/validate");
const methodNotAllowed = require("../middleware/methodNotAllowed");

const router = express.Router();

router.route("/")
    .head(methodNotAllowed(["GET", "POST"]))
    .get(controller.getAll)
    .post(validate, controller.create)
    .all(methodNotAllowed(["GET", "POST"]));

router.route("/:id")
    .head(methodNotAllowed(["GET", "PUT", "PATCH", "DELETE"]))
    .get(controller.getOne)
    .put(validate, controller.replace)
    .patch(validate, controller.patch)
    .delete(controller.remove)
    .all(methodNotAllowed(["GET", "PUT", "PATCH", "DELETE"]));

module.exports = router;