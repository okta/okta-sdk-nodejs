const { faker } = require('@faker-js/faker');

module.exports = () => {
  const email = faker.internet.email();
  return {
    profile: {
      firstName: faker.lorem.word(),
      lastName: faker.lorem.word(),
      email,
      login: email
    }
  };
};
