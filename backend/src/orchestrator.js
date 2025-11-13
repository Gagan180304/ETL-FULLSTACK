const { extractUsers } = require('./extract/users');
const { loadUsers } = require('./load/users');

async function runETL() {
  console.log('Starting ETL...');
  const users = await extractUsers();

  if (users.length === 0) {
    console.log('No new data found.');
    return;
  }

  await loadUsers(users);  // This writes to dim_users
  console.log('ETL completed.');
}

module.exports = { runETL };
