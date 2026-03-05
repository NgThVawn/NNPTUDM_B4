var express = require('express');
var router = express.Router();
let { dataUsers, dataRoles } = require('../utils/data')

router.get('/', function (req, res) {
  let result = dataUsers.filter(function (e) {
    return !e.isDeleted;
  })
  res.send(result)
});

router.get('/:username', function (req, res) {
  let username = req.params.username;
  let result = dataUsers.filter(function (e) {
    return e.username == username && !e.isDeleted;
  })
  if (result.length) {
    res.send(result[0])
  } else {
    res.status(404).send({
      message: "USERNAME NOT FOUND"
    })
  }
});

router.post('/', function (req, res) {
  let roleId = req.body.roleId;
  let getRole = dataRoles.find(function (e) {
    return e.id == roleId && !e.isDeleted;
  })

  if (!getRole) {
    res.status(404).send({
      message: "ROLE ID NOT FOUND"
    })
    return
  }

  let usernameExists = dataUsers.find(function (e) {
    return e.username == req.body.username && !e.isDeleted;
  })

  if (usernameExists) {
    res.status(400).send({
      message: "USERNAME ALREADY EXISTS"
    })
    return
  }

  let newUser = {
    username: req.body.username,
    password: req.body.password,
    email: req.body.email,
    fullName: req.body.fullName,
    avatarUrl: req.body.avatarUrl,
    status: req.body.status,
    loginCount: req.body.loginCount || 0,
    role: {
      id: getRole.id,
      name: getRole.name,
      description: getRole.description
    },
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now())
  }

  dataUsers.push(newUser)
  res.send(newUser)
})

router.put('/:username', function (req, res) {
  let username = req.params.username;
  let result = dataUsers.filter(function (e) {
    return e.username == username && !e.isDeleted;
  })

  if (!result.length) {
    res.status(404).send({
      message: "USERNAME NOT FOUND"
    })
    return
  }

  result = result[0]

  if (req.body.roleId) {
    let getRole = dataRoles.find(function (e) {
      return e.id == req.body.roleId && !e.isDeleted;
    })

    if (!getRole) {
      res.status(404).send({
        message: "ROLE ID NOT FOUND"
      })
      return
    }

    result.role = {
      id: getRole.id,
      name: getRole.name,
      description: getRole.description
    }
  }

  let keys = Object.keys(req.body);
  for (const key of keys) {
    if (key !== 'roleId' && result[key] !== undefined) {
      result[key] = req.body[key]
    }
  }
  result.updatedAt = new Date(Date.now())
  res.send(result)
})

router.delete('/:username', function (req, res) {
  let username = req.params.username;
  let result = dataUsers.filter(function (e) {
    return e.username == username && !e.isDeleted;
  })

  if (result.length) {
    result = result[0];
    result.isDeleted = true;
    result.updatedAt = new Date(Date.now())
    res.send(result)
  } else {
    res.status(404).send({
      message: "USERNAME NOT FOUND"
    })
  }
});

module.exports = router;
