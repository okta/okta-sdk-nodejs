const { faker } = require('@faker-js/faker');

module.exports = () => ({
  profile: {
    name: `node-sdk: ${faker.lorem.word().substring(0, 49)}`,
  }
});
