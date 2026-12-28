
const { faker } = require('@faker-js/faker');

const buildUser = (overrides = {}) => ({
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    password: 'admin@1234',
    ...overrides
});

module.exports = buildUser;
