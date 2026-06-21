// const { Pool } = require('pg');

// const pool = new Pool({
//     host: 'localhost',
//     user: 'postgres',
//     database: 'postgres',
//     password: '123456',
//     port: 5432,
// });

// const insertUser = async (userName, userRole) => {
//     const client = await pool.connect();

//     try {
//         await client.query(
//             `INSERT INTO "users" ("name", "role")  
//              VALUES ($1, $2)`, [userName, userRole]
//         );

//         return true;
//     } catch (error) {
//         console.error(error.stack);
//         return false;
//     } finally {
//         client.release();
//     }
// };

// insertUser('tharik', 'manager').then(result => {
//     if (result) {
//         console.log('User inserted');
//     }
// }).catch(error => {
//     console.error('Error:', error.message);
// }).finally(() => {
//     pool.end();
// });


const { Pool } = require('pg');
const fs = require('fs');
const csv = require('csv-parser');
const pool = new Pool({
    host: 'localhost',
    user: 'postgres',
    database: 'postgres',
    password: '123456',
    port: 5432,
});
const insertUser = async (userName, userRole) => {
    const client = await pool.connect();
    try {
        await client.query(
            `INSERT INTO "users" ("name", "role")  
             VALUES ($1, $2)`, [userName, userRole]
        );
        console.log(`Inserting user with name: ${userName} and role: ${userRole}`);
        return true;
    } catch (error) {
        console.error(error.stack);
        return false;
    } finally {
        client.release();
    }
};

const processCSV = async (filePath) => {
    const stream = fs.createReadStream(filePath);
    return new Promise((resolve, reject) => {
        stream
            .pipe(csv())
            .on('data', async (row) => {
                try {
                    const userName = row.name;
                    const userRole = row.role;
                    const result = await insertUser(userName, userRole);
                    if (result) {
                        console.log(`User "${userName}" Inserted Successfully`);
                    } else {
                        console.log(`Failed to insert user "${userName}"`);
                    }
                } catch (error) {
                    console.error('Error processing row:', row);
                    console.error('Error:', error.message);
                }
            })
            .on('end', () => {
                resolve();
            })
            .on('error', (error) => {
                reject(error);
            });
    });
};
const csvFilePath = 'D:\\sample-csv-files\\csv-1.csv';
processCSV(csvFilePath)
    .then(() => {
        console.log('CSV file processing complete.');
    })
    .catch((error) => {
        console.error('Error processing CSV file:', error.message);
    })
    .finally(() => {
        pool.end();
    });
