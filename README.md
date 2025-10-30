# 🚀 Cypress + MySQL + DBeaver Setup Guide

<div align="center">

![Cypress](https://img.shields.io/badge/Cypress-Testing-17202C?style=for-the-badge&logo=cypress&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?style=for-the-badge&logo=mysql&logoColor=white)
![DBeaver](https://img.shields.io/badge/DBeaver-SQL_Client-382923?style=for-the-badge&logo=dbeaver&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)

**Complete guide to connect Cypress with MySQL database for automated testing**

[Prerequisites](#️⃣-install-prerequisites) • [Database Setup](#️⃣-create-a-database-in-mysql) • [Cypress Setup](#️⃣-set-up-cypress-project) • [Testing](#️⃣-create-cypress-test)

</div>

---

## 📖 Overview

This guide walks you through installing **Cypress**, **MySQL**, and **DBeaver**, then connecting Cypress to MySQL using the `mysql2` package. Perfect for beginners who want to integrate database testing into their automation framework.

---

## 1️⃣ Install Prerequisites

### 📦 Install Node.js & npm

1. Download and install **Node.js** (includes npm) from:  
   🔗 [https://nodejs.org/en/download/](https://nodejs.org/en/download/)

2. Verify installation:
   ```bash
   node -v
   npm -v
   ```

### 🗄️ Install MySQL Server

1. Download **MySQL Community Server**:  
   🔗 [https://dev.mysql.com/downloads/mysql/](https://dev.mysql.com/downloads/mysql/)

2. Choose **default configuration** during installation and remember the **root password**

3. Verify installation:
   ```bash
   mysql --version
   ```

### 🔧 Install DBeaver

Download **DBeaver Community Edition**:  
🔗 [https://dbeaver.io/download/](https://dbeaver.io/download/)

---

## 2️⃣ Create a Database in MySQL

Open **MySQL command line** or **MySQL Workbench** and run:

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
```

✅ **Database Created!** You now have a `sampledb` with sample user data.

---

## 3️⃣ Connect MySQL to DBeaver

Follow these steps to connect DBeaver to your MySQL database:

| Step | Action |
|------|--------|
| 1️⃣ | Open **DBeaver** → Click **New Database Connection** |
| 2️⃣ | Select **MySQL** → Click **Next** |
| 3️⃣ | Configure connection settings ⬇️ |

### 🔌 Connection Settings

```
Host:     localhost
Port:     3306
Database: sampledb
Username: root
Password: your_mysql_password
```

4️⃣ Click **Test Connection** → **Finish**

🎉 **Success!** You're now connected to MySQL via DBeaver.

---

## 4️⃣ Set Up Cypress Project

### 📁 Create New Project

```bash
# Create new project folder
mkdir cypress-mysql-demo && cd cypress-mysql-demo

# Initialize npm
npm init -y

# Install Cypress
npm install cypress --save-dev

# Install mysql2 package
npm install mysql2 --save
```

### 🚀 Open Cypress

```bash
npx cypress open
```

This will create the default Cypress folder structure.

---

## 5️⃣ Create Cypress DB Task

Edit `cypress.config.js` to add MySQL connection:

```javascript
const { defineConfig } = require("cypress");
const mysql = require("mysql2/promise");

async function queryTestDb(query, config) {
  const connection = await mysql.createConnection(config.env.db);
  const [rows] = await connection.execute(query);
  await connection.end();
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
        password: "your_password",      // ⚠️ Replace with your MySQL password
        database: "sampledb"
      }
    }
  }
});
```

⚠️ **Important:** Replace `your_password` with your actual MySQL root password.

---

## 6️⃣ Create Cypress Test

Create a new test file: `cypress/e2e/dbTest.cy.js`

```javascript
describe('MySQL Database Test', () => {
  
  it('Fetches data from MySQL database', () => {
    cy.task('queryDb', 'SELECT * FROM users').then((result) => {
      expect(result).to.have.length.greaterThan(0);
      cy.log('Database Results:', JSON.stringify(result));
      
      // Additional assertions
      expect(result[0]).to.have.property('name');
      expect(result[0]).to.have.property('email');
    });
  });

  it('Verifies specific user data', () => {
    cy.task('queryDb', "SELECT * FROM users WHERE name='Alice'").then((result) => {
      expect(result).to.have.length(1);
      expect(result[0].email).to.equal('alice@example.com');
    });
  });

  it('Counts total users', () => {
    cy.task('queryDb', 'SELECT COUNT(*) as total FROM users').then((result) => {
      expect(result[0].total).to.be.greaterThan(0);
      cy.log(`Total Users: ${result[0].total}`);
    });
  });

});
```

### ▶️ Run Test

```bash
# Run in headless mode
npx cypress run --spec "cypress/e2e/dbTest.cy.js"

# Run in interactive mode
npx cypress open
```

---

## 7️⃣ Troubleshooting

### 🔴 Common Errors & Solutions

| Error | Solution |
|-------|----------|
| **ER_ACCESS_DENIED_ERROR** | ❌ Check MySQL username/password in `cypress.config.js` |
| **ECONNREFUSED** | ❌ Ensure MySQL service is running: `sudo systemctl start mysql` |
| **Module not found: mysql2** | ❌ Run: `npm install mysql2` |
| **ER_BAD_DB_ERROR** | ❌ Database doesn't exist. Create it: `CREATE DATABASE sampledb;` |
| **Timeout errors** | ❌ Increase timeout in Cypress config: `defaultCommandTimeout: 10000` |

### 🔍 Debug Tips

```javascript
// Add logging to see connection details
cy.task('queryDb', 'SELECT * FROM users').then((result) => {
  console.log('Query Result:', result);
  cy.log(JSON.stringify(result, null, 2));
});
```

---

## 📊 Project Structure

```
cypress-mysql-demo/
 ┣ 📂 cypress/
 ┃ ┣ 📂 e2e/
 ┃ ┃ ┗ 📄 dbTest.cy.js           # Database test cases
 ┃ ┣ 📂 fixtures/
 ┃ ┣ 📂 support/
 ┃ ┗ 📂 screenshots/
 ┣ 📄 cypress.config.js           # Cypress + MySQL configuration
 ┣ 📄 package.json
 ┗ 📄 README.md
```

---

## 🎯 Advanced Usage

### 💾 Insert Data Before Test

```javascript
it('Inserts and verifies new user', () => {
  const insertQuery = "INSERT INTO users (name, email) VALUES ('Charlie', 'charlie@example.com')";
  
  cy.task('queryDb', insertQuery).then(() => {
    cy.task('queryDb', "SELECT * FROM users WHERE name='Charlie'").then((result) => {
      expect(result[0].name).to.equal('Charlie');
    });
  });
});
```

### 🔄 Update Data in Test

```javascript
it('Updates user email', () => {
  cy.task('queryDb', "UPDATE users SET email='newemail@example.com' WHERE name='Alice'").then(() => {
    cy.task('queryDb', "SELECT * FROM users WHERE name='Alice'").then((result) => {
      expect(result[0].email).to.equal('newemail@example.com');
    });
  });
});
```

### 🗑️ Delete Data After Test

```javascript
afterEach(() => {
  cy.task('queryDb', "DELETE FROM users WHERE name='Charlie'");
});
```

---

## 🔐 Security Best Practices

⚠️ **Never commit database credentials to version control!**

### Use Environment Variables

1. Install dotenv:
   ```bash
   npm install dotenv --save
   ```

2. Create `.env` file:
   ```
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   DB_NAME=sampledb
   ```

3. Update `cypress.config.js`:
   ```javascript
   require('dotenv').config();
   
   env: {
     db: {
       host: process.env.DB_HOST,
       user: process.env.DB_USER,
       password: process.env.DB_PASSWORD,
       database: process.env.DB_NAME
     }
   }
   ```

4. Add `.env` to `.gitignore`

---

## 🎓 What You've Learned

✅ Installed and configured Cypress with MySQL  
✅ Connected DBeaver as a database client  
✅ Created database queries within Cypress tests  
✅ Executed automated database testing  
✅ Implemented best practices for database testing

---

## 📚 Additional Resources

🔗 [**Cypress Documentation**](https://docs.cypress.io/)  
🔗 [**MySQL Documentation**](https://dev.mysql.com/doc/)  
🔗 [**DBeaver Documentation**](https://dbeaver.com/docs/)  
🔗 [**mysql2 npm Package**](https://www.npmjs.com/package/mysql2)

---

## 👨‍💻 Author

<div align="center">

**Saran Kumar**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/sarankumar)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/sarankumar)

*Built with ❤️ for Database Testing Automation*

---

⭐ **If you find this guide helpful, please give it a star!** ⭐

</div>

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">

**Made with ☕ & 💻**

🚀 Happy Testing! 🚀

</div>
