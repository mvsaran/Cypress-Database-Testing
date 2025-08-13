/// <reference types="cypress" />

describe('Database Test - HR Employees', () => {
    it("should query the employees table", () => {
        cy.task("queryDb", "SELECT * FROM employees").then((dbResult) => {
            // dbResult is the array of rows returned from the DB
            expect(dbResult).to.be.an('array');

            // Get the first record
            const firstRecord = dbResult[0];
            expect(firstRecord).to.have.property('EMPLOYEE_ID');
            expect(firstRecord).to.have.property('FIRST_NAME');

            // If you want the values as an array:
            const valuesArray = Object.values(firstRecord);
            cy.log('First row values:', JSON.stringify(valuesArray));
                // Add console logs for better visibility in terminal output
                console.log('DB Result:', dbResult);
                console.log('First Record:', firstRecord);
                console.log('First row values:', valuesArray);
                console.log('Test completed successfully.');
        });
    });
});
