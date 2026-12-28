'use strict';

module.exports = (sequelize, DataTypes) => {
    const Document = sequelize.define(
        'Document',
        {
            id: {
                type: DataTypes.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },

            userId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },

            originalName: {
                type: DataTypes.STRING(255),
                allowNull: false,
            },

            filePath: {
                type: DataTypes.STRING(500),
                allowNull: false,
            },

            mimeType: {
                type: DataTypes.STRING(100),
                allowNull: false,
            },

            fileSize: {
                type: DataTypes.BIGINT,
                allowNull: false,
            },

            status: {
                type: DataTypes.ENUM(
                    'pending',
                    'processing',
                    'completed',
                    'failed'
                ),
                allowNull: false,
                defaultValue: 'pending',
            },
        },
        {
            tableName: 'documents',
            timestamps: true,
        }
    );

    Document.associate = (models) => {
        Document.belongsTo(models.User, {
            foreignKey: 'userId',
            as: 'user',
        });
    };

    return Document;
};