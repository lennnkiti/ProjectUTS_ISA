// tests/helpers/db.js
const { execSync } = require('child_process');
const path = require('path');

const helperScript = path.join(__dirname, 'db_helper.php');

function resetLoginAttempts() {
  try {
    execSync(`php "${helperScript}" reset_attempts`);
  } catch (e) {}
}

function seedDefaultUsers() {
  try {
    execSync(`php "${helperScript}" seed`);
  } catch (e) {}
}

module.exports = {
  resetLoginAttempts,
  seedDefaultUsers,
};
