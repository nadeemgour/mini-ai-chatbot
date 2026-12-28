
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Message extends Model {
        static associate(models) {
            Message.belongsTo(models.Conversation, {
                foreignKey: 'conversationId',
                as: 'conversation'
            });
        }
    }

    Message.init(
        {
            conversationId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            role: {
                type: DataTypes.ENUM('user', 'assistant', 'system'),
                allowNull: false
            },

            content: {
                type: DataTypes.TEXT,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Message',
            tableName: 'messages',
            timestamps: true
        }
    );

    return Message;
};
