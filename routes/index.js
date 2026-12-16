var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  var places = [
    {name: 'Home', rating: 10},
    {name: 'Abuelas House', rating: 9},
    {name: 'Naguabo', rating: 7},
    {name: 'Aibonito', rating: 8},
    {name: 'Bayamon', rating: 6}
  ];
  // create a name
  var myname = "Liannette Holloway";
  res.render('index', {
     title: 'Favorite Places',
    places: places,
  myname: myname });
});

module.exports = router;
