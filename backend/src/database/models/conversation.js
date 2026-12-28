
'use strict';

const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
    class Conversation extends Model {
        static associate(models) {
            Conversation.belongsTo(models.User, {
                foreignKey: 'userId',
                as: 'user'
            });

            Conversation.hasMany(models.Message, {
                foreignKey: 'conversationId',
                as: 'messages'
            });
        }
    }

    Conversation.init(
        {
            userId: {
                type: DataTypes.INTEGER,
                allowNull: false
            },

            title: {
                type: DataTypes.STRING(255),
                allowNull: false,
                defaultValue: 'New Conversation'
            },
            summary: {
                type: DataTypes.TEXT,
                allowNull: true,
            },

            summaryThroughMessageId: {
                type: DataTypes.INTEGER,
                allowNull: true,
            },
        },
        {
            sequelize,
            modelName: 'Conversation',
            tableName: 'conversations',
            timestamps: true
        }
    );

    return Conversation;
};
