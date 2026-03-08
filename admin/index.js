const AdminJS = require('adminjs');
const AdminJSExpress = require('@adminjs/express');
const mongoose = require('mongoose');
const User = require('../src/models/user.model'); // Example

AdminJS.registerAdapter(require('@adminjs/mongoose'));

const adminJs = new AdminJS({
  databases: [mongoose],
  rootPath: '/admin',
});

const router = AdminJSExpress.buildRouter(adminJs);

module.exports = router;