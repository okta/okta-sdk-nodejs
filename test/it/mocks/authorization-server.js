const { faker } = require('@faker-js/faker');

module.exports = () => ({
  name: faker.lorem.words().substring(0, 99),
  description: faker.lorem.word(),
  audiences: [
    'https://api.resource.com'
  ]
});
