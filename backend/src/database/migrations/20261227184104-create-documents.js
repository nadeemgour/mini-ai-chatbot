'use strict';

module.exports = {
    async up(queryInterface, Sequelize) {
        await queryInterface.createTable('documents', {
            id: {
                type: Sequelize.INTEGER,
                allowNull: false,
                autoIncrement: true,
                primaryKey: true,
            },

            userId: {
                type: Sequelize.INTEGER,
                allowNull: false,
                references: {
                    model: 'users',
                    key: 'id',
                },
                onUpdate: 'CASCADE',
                onDelete: 'CASCADE',
            },

            originalName: {
                type: Sequelize.STRING(255),
                allowNull: false,
            },

            filePath: {
                type: Sequelize.STRING(500),
                allowNull: false,
            },

            mimeType: {
                type: Sequelize.STRING(100),
                allowNull: false,
            },

            fileSize: {
                type: Sequelize.BIGINT,
                allowNull: false,
            },

            status: {
                type: Sequelize.ENUM(
                    'pending',
                    'processing',
                    'completed',
                    'failed'
                ),
                allowNull: false,
                defaultValue: 'pending',
            },

            createdAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
            },

            updatedAt: {
                type: Sequelize.DATE,
                allowNull: false,
                defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
            },
        });

        await queryInterface.addIndex('documents', ['userId']);
    },

    async down(queryInterface) {
        await queryInterface.dropTable('documents');
    },
};