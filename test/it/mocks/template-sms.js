const { faker } = require('@faker-js/faker');

module.exports = () => ({
  name: `node-sdk: ${faker.lorem.word().substring(0, 49)}`,
  type: faker.lorem.word().substring(0, 49),
  template: 'Your fake verification code is ${code}.',
  translations: {
    fr: 'Votre code ${org.name}: ${code}.'
  }
});
