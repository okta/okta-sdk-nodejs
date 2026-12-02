const { faker } = require('@faker-js/faker');

module.exports = () => ({
  primary: {
    name: faker.person.firstName(),
    title: 'Manager',
    description: 'Manager link property',
    type: 'USER'
  },
  associated: {
    name: faker.person.firstName(),
    title: 'Subordinate',
    description: 'Subordinate link property',
    type: 'USER'
  }
});
