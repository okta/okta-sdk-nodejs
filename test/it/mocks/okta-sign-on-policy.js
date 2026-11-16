const { faker } = require('@faker-js/faker');

module.exports = () => ({
  type: 'OKTA_SIGN_ON',
  name: `node-sdk: ${faker.lorem.word().substring(0, 49)}`,
  description: faker.lorem.word(),
  conditions: {
    people: {
      groups: {
        include: []
      }
    }
  },
  _links: {
    self: {
      hints: {
        allow: [
          'GET',
          'PUT',
          'DELETE'
        ]
      }
    },
    active: {
      hints: {
        allow: [
          'POST'
        ]
      }
    },
    deactivate: {
      hints: {
        allow: [
          'POST'
        ]
      }
    },
    rules: {
      hints: {
        allow: [
          'GET',
          'POST',
          'PUT',
          'DELETE'
        ]
      }
    }
  }
});
