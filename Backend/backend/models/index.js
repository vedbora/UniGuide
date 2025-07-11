const sequelize = require('../config/config');
const { DataTypes } = require('sequelize');
const UserModel = require('./user.model');

const db = {};
db.sequelize = sequelize;
db.User = UserModel(sequelize, DataTypes);

module.exports = db;