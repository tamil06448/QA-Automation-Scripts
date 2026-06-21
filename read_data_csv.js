// const fs = require('fs');
// const csv = require('csv-parser');

// const filePath = 'D:\\sample-csv-files\\sample-csv.csv';

// fs.createReadStream(filePath)
//   .pipe(csv())
//   .on('data', (row) => {
//     const columns = Object.keys(row);
//     const values = columns.map((col) => row[col]);

//     console.log('Columns:', columns);
//     console.log('Values:', values);
//     console.log('----------------------');
//   })
//   .on('end', () => {
//     console.log('CSV file processing complete.');
//   })
//   .on('error', (error) => {
//     console.error('Error:', error.message);
//   });

const fs = require('fs');
const { Pool } = require('pg');
const csvParse = require('csv-parse');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  database: 'postgres',
  password: '123456',
  port: 5432,
});

const tableName = 'tags';
const csvFilePath = 'D:\\sample-csv-files\\csv-2.csv';

let columns;
let insertValues = [];

const parser = csvParse.parse({ columns: true, delimiter: ',' });

fs.createReadStream(csvFilePath)
  .pipe(parser)
  .on('readable', function () {
    let record;
    while ((record = this.read())) {
      if (!columns) {
        columns = Object.keys(record);
        if (columns.some(column => column === undefined || column === null || column.trim() === '')) {
          throw new Error('One or more column names are empty.');
        }
        break;
      }

      columns.forEach(column => {
        const dataTypes = record[column].toLowerCase();

        if (column === 'Datatype' && dataTypes !== 'string') {
          throw new Error(`Invalid data type "${dataTypes}" for column "${column}". Only 'string' data type is allowed.`);
        }

        if (record[column] === undefined || record[column] === null || record[column].trim() === '') {
          throw new Error(`Empty value for column "${column}".`);
        }
      });

      const values = columns.map(column => {
        const value = record[column];
        return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
      });

      insertValues.push(`(${values.join(', ')})`);
    }
  })
  .on('end', () => {
    // Construct the final SQL statement
    const insertStatement = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES ${insertValues.join(', ')};`;
    console.log(insertStatement);

    // Execute the insert statement
    // pool.query(insertStatement, (error, results) => {
    //   if (error) {
    //     console.error('Error inserting rows:', error);
    //   } else {
    //     console.log(`${results.rowCount} rows inserted.`);
    //   }
    // });

    // Close the database connection
    pool.end();
  })
  .on('error', function (error) {
    console.error(error);
  });
