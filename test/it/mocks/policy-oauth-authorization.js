const { faker } = require('@faker-js/faker');

module.exports = () => ({
  type: 'OAUTH_AUTHORIZATION_POLICY',
  status: 'ACTIVE',
  name: faker.lorem.word(),
  description: faker.lorem.word(),
  priority: 1,
  conditions: {
    clients: {
      include: [
        'ALL_CLIENTS'
      ]
    }
  }
});
