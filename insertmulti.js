// const fs = require('fs');
// const { Pool } = require('pg');
// const csvParse = require('csv-parse');

// const pool = new Pool({
//   host: 'localhost',
//   user: 'postgres',
//   database: 'postgres',
//   password: '123456',
//   port: 5432,
// });

// const tableName = 'tags';
// const csvFilePath = 'D:\\sample-csv-files\\csv-2.csv';

// let columns;
// let insertValues = [];

// const parser = csvParse.parse({ columns: true, delimiter: ',' });

// fs.createReadStream(csvFilePath)
//   .pipe(parser)
//   .on('readable', function () {
//     let record;
//     while ((record = this.read())) {
//       if (!columns) {
//         columns = Object.keys(record);
//         if (columns.some(column => column === undefined || column === null || column.trim() === '')) {
//           throw new Error('One or more column names are empty.');
//         }
//         break;
//       }

//       columns.forEach(column => {
//         const dataTypes = record[column].toLowerCase();

//         if (column === 'Datatype' && dataTypes !== 'string') {
//           throw new Error(`Invalid data type "${dataTypes}" for column "${column}". Only 'string' data type is allowed.`);
//         }

//         if (record[column] === undefined || record[column] === null || record[column].trim() === '') {
//           throw new Error(`Empty value for column "${column}".`);
//         }
//       });

//       const values = columns.map(column => {
//         const value = record[column];
//         return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
//       });

//       insertValues.push(`(${values.join(', ')})`);
//     }
//   })
//   .on('end', () => {
//     // Construct the final SQL statement
//     const insertStatement = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES ${insertValues.join(', ')};`;
//     console.log(insertStatement);

//     // Execute the insert statement
//     // pool.query(insertStatement, (error, results) => {
//     //   if (error) {
//     //     console.error('Error inserting rows:', error);
//     //   } else {
//     //     console.log(`${results.rowCount} rows inserted.`);
//     //   }
//     // });

//     // Close the database connection
//     pool.end();
//   })
//   .on('error', function (error) {
//     console.error(error);
//   });




// const fs = require('fs');
// const { Pool } = require('pg');
// const csvParse = require('csv-parse');

// const pool = new Pool({
//   host: 'localhost',
//   user: 'postgres',
//   database: 'postgres',
//   password: '123456',
//   port: 5432,
// });

// const tableName_1 = 'tags';
// const tableName_2 = 'rule_table';
// const csvFilePath = 'D:\\sample-csv-files\\csv-2.csv';

// let columns;
// let insertValues = [];
// let secondTableColumns = []; 
// let secondTableValues = [];  

// const parser = csvParse.parse({ columns: true, delimiter: ',' });

// fs.createReadStream(csvFilePath)
//   .pipe(parser)
//   .on('readable', function () {
//     let record;
//     while ((record = this.read())) {
//       if (!columns) {
//         columns = Object.keys(record);
//         if (columns.some(column => column === undefined || column === null || column.trim() === '')) {
//           throw new Error('One or more column names are empty.');
//         }
//         secondTableColumns = columns.slice(5); // Get columns from the 6th column to the last column for the second table
//         break;
//       }

//       columns.forEach(column => {
//         const dataTypes = record[column].toLowerCase();

//         if (column === 'Datatype' && dataTypes !== 'string') {
//           throw new Error(`Invalid data type "${dataTypes}" for column "${column}". Only 'string' data type is allowed.`);
//         }

//         if (record[column] === undefined || record[column] === null || record[column].trim() === '') {
//           throw new Error(`Empty value for column "${column}".`);
//         }
//       });

//       const values = columns.map(column => {
//         const value = record[column];
//         return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
//       });

//       insertValues.push(`(${values.join(', ')})`);

//       // Store values for the second table
//       const secondTableValuesSubset = columns.slice(5).map(column => {
//         const value = record[column];
//         return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
//       });
//       secondTableValues.push(`(${secondTableValuesSubset.join(', ')})`);
//     }
//   })
//   .on('end', () => {
//     // Construct the final SQL statements
//     const insertStatement = `INSERT INTO ${tableName_1} (${columns.join(', ')}) VALUES ${insertValues.join(', ')};`;
//     const secondTableInsertStatement = `INSERT INTO ${tableName_2} (${secondTableColumns.join(', ')}) VALUES ${secondTableValues.join(', ')};`;

//     console.log('Insert Statement for the First Table:', insertStatement);
//     console.log('Insert Statement for the Second Table:', secondTableInsertStatement);

//     // Execute the insert statements
//     // pool.query(insertStatement, (error, results) => {
//     //   if (error) {
//     //     console.error('Error inserting rows into the first table:', error);
//     //   } else {
//     //     console.log(`${results.rowCount} rows inserted into the first table.`);
//     //   }
//     // });

//     // pool.query(secondTableInsertStatement, (error, results) => {
//     //   if (error) {
//     //     console.error('Error inserting rows into the second table:', error);
//     //   } else {
//     //     console.log(`${results.rowCount} rows inserted into the second table.`);
//     //   }
//     // });

//     // Close the database connection
//     pool.end();
//   })
//   .on('error', function (error) {
//     console.error(error);
//   });






// const fs = require('fs');
// const csvParse = require('csv-parse');
// const { Pool } = require('pg');

// const pool = new Pool({
//   host: 'localhost',
//   user: 'postgres',
//   database: 'postgres',
//   password: '123456',
//   port: 5432,
// });

// const tableName_1 = 'tags';
// const tableName_2 = 'rule_table';
// const csvFilePath1 = 'D:\\sample-csv-files\\tagsTable.csv';
// const csvFilePath2 = 'D:\\sample-csv-files\\RulesTable.csv';

// let columns1, columns2;
// let tagValues = [];
// let ruleValues = [];
// let alert_rules = [];

// // Function to map notification type based on column 15 value
// function mapNotificationType(value) {
//   const trimmedValue = value.trim();
//   if (trimmedValue === 'Email') {
//     return '10';
//   } else if (trimmedValue === 'SMS') {
//     return '01';
//   } else if (trimmedValue === 'Both') {
//     return '11';
//   } else if (trimmedValue === 'Empty') {
//     return '00';
//   } else {
//     return 'Unknown';
//   }
// }

// // Function to map text values in column 7 to symbols
// function mapThresholdComparison(value) {
//   const trimmedValue = value.trim().toLowerCase();
//   if (trimmedValue === 'greater than') {
//     return '>';
//   } else if (trimmedValue === 'less than') {
//     return '<';
//   } else if (trimmedValue === 'equal to') {
//     return '=';
//   } else {
//     return 'Unknown';
//   }
// }

// const parser1 = csvParse.parse({ columns: true, delimiter: ',' });
// let alert_type, users, severity, count, interval, gateway_id, deviceId;

// fs.createReadStream(csvFilePath1)
//   .pipe(parser1)
//   .on('readable', function () {
//     let record;
//     while ((record = this.read())) {
//       if (!columns1) {
//         columns1 = Object.keys(record);
//         if (columns1.some(column => !column || column.trim() === '')) {
//           throw new Error('One or more column names in CSV file 1 are empty.');
//         }
//       }

//       // Validate and process each record for the tags table
//       const values = columns1.map(column => {
//         const value = record[column] || '-';
//         return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
//       });

//       tagValues.push(values);

//       // Construct alert_rules object
//       const alert_rules_data = {
//         notify: mapNotificationType(record[columns1[10]] || '-'),
//         srcName: 'SMOGPLC',
//         gwName: 'SMOG-GW',
//         gw: 103,
//         src: '3',
//         tagName: record['name'] || '-', // Use the new field from CSV file 1 for tagName
//         op: mapThresholdComparison(record[columns1[2]] || '-'),
//         tag: record['tagid'] || '-', // Use the new field from CSV file 1 for tag
//         threshold: record[columns1[3]] || '-',
//         timeWindow: {
//           startTime: record[columns1[4]] || '-',
//           startMin: record[columns1[5]] || '-',
//           endTime: record[columns1[6]] || '-',
//           endMin: record[columns1[7]] || '-',
//         },
//         notifyAlert: '1',
//         message: 'check email',
//       };
//       alert_type = record[columns1[13]],
//       users = [1],
//       severity = 0,
//       count = record[columns1[3]],
//       interval = record[columns1[1]],
//       gateway_id = record[columns1[1]],
//       deviceId = record[columns1[1]];

//       alert_rules.push(alert_rules_data);
//     }
//   })

//   .on('end', () => {
//     const parser2 = csvParse.parse({ columns: true, delimiter: ',' });

//     fs.createReadStream(csvFilePath2)
//       .pipe(parser2)
//       .on('readable', function () {
//         let record;
//         while ((record = this.read())) {
//           if (!columns2) {
//             columns2 = Object.keys(record);
//             if (columns2.some(column => !column || column.trim() === '')) {
//               throw new Error('One or more column names in CSV file 2 are empty.');
//             }
//           }

//           // Validate and process each record for the rules table
//           const values = columns2.map(column => {
//             const value = record[column] || '-';
//             return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
//           });

//           ruleValues.push(values);

//           // Additional processing or validation if needed
//         }
//       })

//       .on('end', () => {
//         if (!columns1 || !columns2) {
//           throw new Error('Column names are empty in one or both CSV files.');
//         }

//         // Construct the insert queries for both tables
//         const insertTagsQuery = `INSERT INTO ${tableName_1} (${columns1.join(', ')}) VALUES ${tagValues.map(row => `(${row.join(', ')})`).join(', ')};`;
//         const insertRulesQuery = `INSERT INTO ${tableName_2} (${columns2.join(', ')}) VALUES ${ruleValues.map(row => `(${row.join(', ')})`).join(', ')};`;

//         // Output the queries and any additional data
//         console.log('insertTagsQuery:', insertTagsQuery);
//         console.log('insertRulesQuery:', insertRulesQuery);
//         console.log('alert_rules:', alert_rules);
//         console.log("alert_type", alert_type);
//         console.log("users", users);
//         console.log("severity", severity);
//         console.log("count", count);
//         console.log("interval", interval);
//         console.log("gateway_id", gateway_id);
//         console.log("deviceId", deviceId);

//         // Execute the insert queries
//         // pool.query(insertTagsQuery, (error, results) => {
//         //   if (error) {
//         //     console.error('Error inserting rows into the tags table:', error);
//         //   } else {
//         //     console.log(`${results.rowCount} rows inserted into the tags table.`);
//         //   }
//         // });

//         // pool.query(insertRulesQuery, (error, results) => {
//         //   if (error) {
//         //     console.error('Error inserting rows into the rules table:', error);
//         //   } else {
//         //     console.log(`${results.rowCount} rows inserted into the rules table.`);
//         //   }
//         // });

//         pool.end();
//       })

//       .on('error', function (error) {
//         console.error(error);
//       });
//   })

//   .on('error', function (error) {
//     console.error(error);
//   });



const fs = require('fs');
const csvParse = require('csv-parse');
const { Pool } = require('pg');

const pool = new Pool({
  host: 'localhost',
  user: 'postgres',
  database: 'postgres',
  password: '123456',
  port: 5432,
});

const tableName_1 = 'tags';
const tableName_2 = 'rule_table';
const csvFilePath1 = 'D:\\sample-csv-files\\new.tags1.csv';
const csvFilePath2 = 'D:\\sample-csv-files\\new.csv1.csv';
let columns1, columns2;
let tagValues = [];
let ruleValues = [];

let alert_rules = [];
function mapNotificationType(value) {
  const trimmedValue = (value || '').trim();  // Handle undefined by using default empty string
  switch (trimmedValue.toLowerCase()) {
    case 'email':
      return '10';
    case 'sms':
      return '01';
    case 'both':
      return '11';
    case 'empty':
      return '00';
    default:
      console.log(`Unknown notification type: "${trimmedValue}", using default value`);
      return 'Default'; // Adjust the fallback value accordingly
  }
}


function mapThresholdComparison(value) {
  const trimmedValue = value.trim().toLowerCase();
  if (trimmedValue === 'greater than') {
    return '>';
  } else if (trimmedValue === 'less than') {
    return '<';
  } else if (trimmedValue === 'equal to') {
    return '=';
  } else {
    console.log(`Unknown threshold comparison: "${trimmedValue}", using default value`);
    return 'Default'; // Adjust the fallback value accordingly
  }
}


const parser1 = csvParse.parse({ columns: true, delimiter: ',' });
fs.createReadStream(csvFilePath1)
  .pipe(parser1)
  .on('readable', function () {
    let record;
    while ((record = this.read())) {
      if (!columns1) {
        columns1 = Object.keys(record);
        if (columns1.some(column => !column || column.trim() === '')) {
          throw new Error('One or more column names in CSV file 1 are empty.');
        }
      }

      // Validate and process each record for the tags table
      const values = columns1.map(column => {
        const value = record[column] || '-';
        return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
      });

      tagValues.push(values);

      // Construct alert_rules object
      const alert_rules_data = {
        notify: mapNotificationType(record[columns1[10]]),
        srcName: 'SMOGPLC',
        gwName: 'SMOG-GW',
        gw: 103,
        src: '3',
        tagName: record['name'] || '-',
        op: mapThresholdComparison(record[columns1[2]]),
        tag: record['tagid'] || '-',
        threshold: record[columns1[3]] || '-',
        timeWindow: {
          startTime: record[columns1[4]] || '-',
          startMin: record[columns1[5]] || '-',
          endTime: record[columns1[6]] || '-',
          endMin: record[columns1[7]] || '-',
        },
        notifyAlert: '1',
        message: 'check email',
      };

      alert_rules.push(alert_rules_data);

      // Assign values to variables (replace with correct columns)
      alert_type = record[columns1[13]];
      users = [1];
      severity = 0;
      count = record[columns1[3]];
      interval = record[columns1[1]];
      gateway_id = record[columns1[1]];
      deviceId = record[columns1[1]];
    }
  })
  .on('end', () => {
    const parser2 = csvParse.parse({ columns: true, delimiter: ',' });

    fs.createReadStream(csvFilePath2)
      .pipe(parser2)
      .on('readable', function () {
        let record;
        while ((record = this.read())) {
          if (!columns2) {
            columns2 = Object.keys(record);
            if (columns2.some(column => !column || column.trim() === '')) {
              throw new Error('One or more column names in CSV file 2 are empty.');
            }
          }

          // Validate and process each record for the rules table
          const values = columns2.map(column => {
            const value = record[column] || '-';
            return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
          });

          ruleValues.push(values);

          // Additional processing or validation if needed
        }
      })
      .on('end', () => {
        if (!columns1 || !columns2) {
          throw new Error('Column names are empty in one or both CSV files.');
        }

        // Construct the insert queries for both tables
        const insertTagsQuery = `INSERT INTO ${tableName_1} (${columns1.join(', ')}) VALUES ${tagValues.map(row => `(${row.join(', ')})`).join(', ')};`;
        const insertRulesQuery = `INSERT INTO ${tableName_2} (${columns2.join(', ')}) VALUES ${ruleValues.map(row => `(${row.join(', ')})`).join(', ')};`;

        // Output the queries and any additional data
        console.log('insertTagsQuery:', insertTagsQuery);
        console.log('insertRulesQuery:', insertRulesQuery);
        console.log('alert_rules:', alert_rules);
        console.log("alert_type", alert_type);
        console.log("users", users);
        console.log("severity", severity);
        console.log("count", count);
        console.log("interval", interval);
        console.log("gateway_id", gateway_id);
        console.log("deviceId", deviceId);

        // Execute the insert queries
        // pool.query(insertTagsQuery, (error, results) => {
        //   if (error) {
        //     console.error('Error inserting rows into the tags table:', error);
        //   } else {
        //     console.log(`${results.rowCount} rows inserted into the tags table.`);
        //   }
        // });

        // pool.query(insertRulesQuery, (error, results) => {
        //   if (error) {
        //     console.error('Error inserting rows into the rules table:', error);
        //   } else {
        //     console.log(`${results.rowCount} rows inserted into the rules table.`);
        //   }
        // });

        pool.end();
      })
      .on('error', function (error) {
        console.error(error);
      });
  })
  .on('error', function (error) {
    console.error(error);
  });
