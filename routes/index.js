var express = require('express');
var router = express.Router();

const appname = 'Cambongo news';

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Home', appname: appname, stylepage: 'home' });
});

router.get('/about', function(req, res) {
  res.render('about', {title: 'About', appname: appname});
});

router.get('/news', function(req, res) {
  res.render('news', {title: 'News', appname: appname, stylepage: 'home'});
});

module.exports = router;
