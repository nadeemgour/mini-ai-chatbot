
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class User extends Model {
        static associate(models) {
            User.hasMany(models.Conversation, {
                foreignKey: 'userId',
                as: 'conversations'
            });
        }
    }

    User.init(
        {
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },

            email: {
                type: DataTypes.STRING(150),
                allowNull: false,
                unique: true
            },

            password: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true
        }
    );

    User.associate = (models) => {
        User.hasMany(models.Document, {
            foreignKey: 'userId',
            as: 'documents',
        });
    };

    return User;
};
