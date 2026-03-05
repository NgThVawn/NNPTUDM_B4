var express = require('express');
var router = express.Router();

router.get('/', function (req, res) {
  res.send({
    message: 'NNPTUDM_B4 API is running',
    endpoints: {
      users: '/api/v1/users',
      roles: '/api/v1/roles'
    }
  })
});

module.exports = router;
