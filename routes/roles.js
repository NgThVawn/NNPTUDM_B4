var express = require('express');
var router = express.Router();
let { dataRoles, dataUsers } = require('../utils/data')

function genRoleId() {
  let maxId = dataRoles.reduce(function (max, item) {
    let n = Number.parseInt(String(item.id).replace('r', ''));
    return Number.isNaN(n) ? max : Math.max(max, n)
  }, 0)
  return `r${maxId + 1}`
}

router.get('/', function (req, res) {
  let result = dataRoles.filter(function (e) {
    return !e.isDeleted;
  })
  res.send(result)
});

router.get('/:id', function (req, res) {
  let id = req.params.id;
  let result = dataRoles.filter(function (e) {
    return e.id == id && !e.isDeleted;
  })
  if (result.length) {
    res.send(result[0])
  } else {
    res.status(404).send({
      message: "ID ROLE NOT FOUND"
    })
  }
});

router.get('/:id/users', function (req, res) {
  let id = req.params.id;
  let role = dataRoles.find(function (e) {
    return e.id == id && !e.isDeleted;
  })

  if (!role) {
    res.status(404).send({
      message: "ID ROLE NOT FOUND"
    })
    return
  }

  let usersInRole = dataUsers.filter(function (e) {
    return !e.isDeleted && e.role && e.role.id == id;
  })

  res.send(usersInRole)
});

router.post('/', function (req, res) {
  let newRole = {
    id: genRoleId(),
    name: req.body.name,
    description: req.body.description,
    creationAt: new Date(Date.now()),
    updatedAt: new Date(Date.now())
  }

  dataRoles.push(newRole)
  res.send(newRole)
})

router.put('/:id', function (req, res) {
  let id = req.params.id;
  let result = dataRoles.filter(function (e) {
    return e.id == id && !e.isDeleted;
  })

  if (!result.length) {
    res.status(404).send({
      message: "ID ROLE NOT FOUND"
    })
    return
  }

  result = result[0]
  let keys = Object.keys(req.body);
  for (const key of keys) {
    if (result[key] !== undefined) {
      result[key] = req.body[key]
    }
  }

  result.updatedAt = new Date(Date.now())

  // Keep role details in users synced after role update.
  dataUsers.forEach(function (user) {
    if (!user.isDeleted && user.role && user.role.id == id) {
      user.role.name = result.name
      user.role.description = result.description
      user.updatedAt = new Date(Date.now())
    }
  })

  res.send(result)
})

router.delete('/:id', function (req, res) {
  let id = req.params.id;
  let result = dataRoles.filter(function (e) {
    return e.id == id && !e.isDeleted;
  })

  if (result.length) {
    result = result[0];
    result.isDeleted = true;
    result.updatedAt = new Date(Date.now())
    res.send(result)
  } else {
    res.status(404).send({
      message: "ID ROLE NOT FOUND"
    })
  }
})

module.exports = router;
