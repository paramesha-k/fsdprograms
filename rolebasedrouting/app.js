var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');

var app = express();

// view engine setup
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'jade');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Role-based middleware
function checkRole(role) {
    return (req, res, next) => {
        if (req.query.role === role) {
            next();
        } else {
            res.send("Access Denied");
        }
    };
}

// Home Route
app.get("/", (req, res) => {
    res.send("Welcome to Home Page");
});

// Admin Route
app.get("/admin", checkRole("admin"), (req, res) => {
    res.send("Welcome Admin");
});

// User Route
app.get("/user", checkRole("user"), (req, res) => {
    res.send("Welcome User");
});


//http://localhost:3000/	                Welcome to Home Page
//http://localhost:3000/admin?role=admin	Welcome Admin
//http://localhost:3000/admin?role=user	  Access Denied
//http://localhost:3000/user?role=user	  Welcome User
//http://localhost:3000/user?role=admin	  Access Denied




app.use('/', indexRouter);
app.use('/users', usersRouter);

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;
