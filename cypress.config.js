const { defineConfig } = require("cypress");
const mysql = require("mysql2"); // use mysql2 instead of mysql

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        queryDb: (query) => {
          return queryTestDb(query, config);
        },
      });
    },
    env: {
      db: {
        host: "127.0.0.1",
        user: "root",
        password: "admin",
        database: "hr",
        port: 3306,
        ssl: false,
        allowPublicKeyRetrieval: true
      }
    },
  },
});

function queryTestDb(query, config) {
  const connection = mysql.createConnection(config.env.db);
  return new Promise((resolve, reject) => {
    connection.query(query, (error, results) => {
      connection.end();
      if (error) {
        return reject(error);
      }
      resolve(results);
    });
  });
}
