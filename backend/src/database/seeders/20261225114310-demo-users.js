
'use strict';

const bcrypt = require('bcryptjs');
const buildUser = require('../factories/user.factory');

module.exports = {
    async up(queryInterface) {
        const users = [
            buildUser({
                name: 'Demo User',
                email: 'demo@example.com'
            }),
            buildUser({
                name: 'Admin',
                email: 'admin@gmail.com'
            })
        ];

        const hashedUsers = await Promise.all(
            users.map(async (user) => ({
                ...user,
                password: await bcrypt.hash(user.password, 12),
                createdAt: new Date(),
                updatedAt: new Date()
            }))
        );

        await queryInterface.bulkInsert('users', hashedUsers);
    },

    async down(queryInterface) {
        await queryInterface.bulkDelete('users', {
            email: [
                'demo@example.com',
                'admin@gmail.com'
            ]
        });
    }
};
