const { faker } = require('@faker-js/faker');

module.exports = () => ({
  name: `node-sdk: My iOS policy ${faker.lorem.word().substring(0, 49)}`,

  "platform": "IOS",
  "osVersion": {
    "minimum": "15"
  },
  "screenLockType": {
    "include":["PASSCODE", "BIOMETRIC"]
  },
});