var studentRouter = require('./students');
var loggingMiddleware = require('../../middleware/loggin');
var express = require('express');
var router = express.Router();


router.use(loggingMiddleware);
router.use('/students', studentRouter);
//router.use('/marks', marksRouter);
module.exports = router;