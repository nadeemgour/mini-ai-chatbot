
'use strict';

const { Sequelize, DataTypes } = require('sequelize');

const sequelize = require('../config/connection');

const db = {};

db.User = require('./user')(sequelize, DataTypes);
db.Conversation = require('./conversation')(sequelize, DataTypes);
db.Message = require('./message')(sequelize, DataTypes);
db.Document = require('./document')(sequelize, DataTypes);
 
Object.values(db).forEach((model) => {
    if (typeof model.associate === 'function') {
        model.associate(db);
    }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
