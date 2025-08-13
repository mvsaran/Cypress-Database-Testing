# Cypress + MySQL + DBeaver Setup Guide

This guide walks you through installing Cypress, MySQL, and DBeaver, then connecting Cypress to MySQL using the `mysql2` package. Perfect for beginners.

## 1️⃣ Install Prerequisites

### Install Node.js & npm
Download and install Node.js (includes npm) from:
https://nodejs.org/en/download/

Verify installation:

node -v
npm -v

### Install MySQL Server
Download MySQL Community Server:
https://dev.mysql.com/downloads/mysql/

Choose default configuration during installation and remember the **root** password.

Verify installation:
mysql --version

### Install DBeaver
Download DBeaver Community Edition:
https://dbeaver.io/download/

## 2️⃣ Create a Database in MySQL

Open MySQL command line or Workbench:
```sql
CREATE DATABASE sampledb;
USE sampledb;
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100),
    email VARCHAR(100)
);
INSERT INTO users (name, email) VALUES
('Alice', 'alice@example.com'),
('Bob', 'bob@example.com');

## 3️⃣ Connect MySQL to DBeaver

1. Open DBeaver → Click **New Database Connection**
2. Select **MySQL** → Click **Next**
3. Host: `localhost` | Port: `3306` | Database: `sampledb`
4. Username: `root` | Password: *your password*
5. Click **Test Connection** → **Finish**

## 4️⃣ Set Up Cypress Project

# Create new project
mkdir cypress-mysql-demo && cd cypress-mysql-demo

# Initialize npm
npm init -y

# Install Cypress
npm install cypress --save-dev

# Install mysql2
npm install mysql2 --save

Open Cypress for the first time:

npx cypress open

## 5️⃣ Create Cypress DB Task

Edit `cypress.config.js`:

const { defineConfig } = require("cypress");
const mysql = require("mysql2/promise");

async function queryTestDb(query, config) {
  const connection = await mysql.createConnection(config.env.db);
  const [rows] = await connection.execute(query);
  return rows;
}

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on("task", {
        queryDb: (query) => queryTestDb(query, config)
      });
      return config;
    },
    env: {
      db: {
        host: "localhost",
        user: "root",
        password: "your_password",
        database: "sampledb"
      }
    }
  }
});
```

## 6️⃣ Create Cypress Test

Inside `cypress/e2e/dbTest.cy.js`:
```javascript
describe('MySQL Database Test', () => {
  it('Fetches data from MySQL', () => {
    cy.task('queryDb', 'SELECT * FROM users').then((result) => {
      expect(result).to.have.length.greaterThan(0);
      cy.log(JSON.stringify(result));
    });
  });
});
```

Run test:

npx cypress run --spec "cypress/e2e/dbTest.cy.js"
```

---

## 7️⃣ Troubleshooting

- **ER_ACCESS_DENIED_ERROR** → Check MySQL username/password
- **ECONNREFUSED** → Ensure MySQL service is running
- **Module not found: mysql2** → Run `npm install mysql2`

---

✅ You now have Cypress connected to MySQL, with queries running in tests!
