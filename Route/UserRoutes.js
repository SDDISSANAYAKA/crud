const express   = require('express');
const router    = express.Router();
//insert model
const User = require('../Model/UserModel');
//Insert User Controllers
const userController = require('../Controllers/UserControllers');

router.get("/", userController.getAllUsers);
router.post("/", userController.addUsers);

//export
module.exports = router;