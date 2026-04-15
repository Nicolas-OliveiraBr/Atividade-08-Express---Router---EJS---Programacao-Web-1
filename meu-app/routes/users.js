var express = require('express');
var router = express.Router();

router.get('/', function(req, res, next) {
  res.redirect('/users/signup');
});

router.get('/signin', function(req, res, next) {
  res.render('index', { title: 'Signin Route' })
})

router.get('/signup', function(req, res) {
  res.render('index', { title: 'Signup Route' })
})

router.get('/:id', function(req, res, next) {
  const userId = req.params.id
  res.render('index', { title: `User ${userId} Route`});
});

module.exports = router;
