// const fs = require('fs');
// const csvParse = require('csv-parse');

// const csvFilePath1 = 'D:\\sample-csv-files\\tagsTable.csv';
// const csvFilePath2 = 'D:\\sample-csv-files\\RulesTable.csv';

// let columns1, columns2;
// let tagName, tagId, threshold, startTime, startMin, endTime, endMin;
// let notificationType, thresholdComparison;

// const parser1 = csvParse.parse({ columns: true, delimiter: ',' });

// fs.createReadStream(csvFilePath1)
//   .pipe(parser1)
//   .on('readable', function () {
//     let record;
//     while ((record = this.read())) {
//       // Check if column names are not empty
//       if (!columns1) {
//         columns1 = Object.keys(record);
//         if (columns1.some(column => !column || column.trim() === '')) {
//           throw new Error('One or more column names in CSV file 1 are empty.');
//         }

//         // Assuming column names are 'TagName', 'TagId', 'NotificationType', and 'ThresholdComparison'
//         tagName = record[columns1[0]] || '-';
//         tagId = record[columns1[3]] || '-';
//         // Additional processing or validation if needed
//       }
//     }
//   })
//   .on('end', () => {
//     const parser2 = csvParse.parse({ columns: true, delimiter: ',' });

//     fs.createReadStream(csvFilePath2)
//       .pipe(parser2)
//       .on('readable', function () {
//         let record;
//         while ((record = this.read())) {
//           // Check if column names are not empty
//           if (!columns2) {
//             columns2 = Object.keys(record);
//             if (columns2.some(column => !column || column.trim() === '')) {
//               throw new Error('One or more column names in CSV file 2 are empty.');
//             }
//             threshold = record[columns2[3]] || '-';
//             startTime = record[columns2[4]] || '-';
//             startMin = record[columns2[5]] || '-';
//             endTime = record[columns2[6]] || '-';
//             endMin = record[columns2[7]] || '-';
//             notificationType = mapNotificationType(record[columns2[10]]) || '-'; // Map notification type based on column 15
//             thresholdComparison = mapThresholdComparison(record[columns2[2]]); // Map text values in column 7
//             // Additional processing or validation if needed
//           }
//         }
//       })
//       .on('end', () => {
//         // Check if column names are not empty in both files
//         if (!columns1 || !columns2) {
//           throw new Error('Column names are empty in one or both CSV files.');
//         }

//         const alert_rules = {
//           notify: notificationType,
//           srcName: 'SMOGPLC',
//           gwName: 'SMOG-GW',
//           gw: 103,
//           src: '3',
//           tagName,
//           op: thresholdComparison,
//           tag: tagId,
//           threshold,
//           timeWindow: {
//             startTime,
//             startMin,
//             endTime,
//             endMin,
//           },
//           notifyAlert: '1',
//           message: 'check email',
//         };

//         console.log('JSON DATAS:', alert_rules);
//       })
//       .on('error', function (error) {
//         console.error(error);
//       });
//   })
//   .on('error', function (error) {
//     console.error(error);
//   });

// // Function to map notification type based on column value
// function mapNotificationType(value) {
//   if (value === undefined || value === null) {
//     return 'Unknown';
//   }

//   const trimmedValue = value.trim().toLowerCase();

//   if (trimmedValue === 'email') {
//     return '10';
//   } else if (trimmedValue === 'sms') {
//     return '01';
//   } else if (trimmedValue === 'both') {
//     return '11';
//   } else if (trimmedValue === 'empty') {
//     return '00';
//   } else {
//     return 'Unknown';
//   }
// }

// // Function to map text values to symbols
// function mapThresholdComparison(value) {
//   if (value === undefined || value === null) {
//     return 'Unknown';
//   }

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

// const csvFilePath1 = 'D:\\sample-csv-files\\tagsTable.csv';
// const csvFilePath2 = 'D:\\sample-csv-files\\RulesTable.csv';

// let columns1, columns2;
// let tagName, tagId, threshold, startTime, startMin, endTime, endMin;
// let notificationType, thresholdComparison;

// const tableName_1 = 'tags';
// const tableName_2 = 'rule_table';

// const parser1 = csvParse.parse({ columns: true, delimiter: ',' });

// fs.createReadStream(csvFilePath1)
//   .pipe(parser1)
//   .on('readable', function () {
//     let record;
//     while ((record = this.read())) {
//       // Check if column names are not empty
//       if (!columns1) {
//         columns1 = Object.keys(record);
//         if (columns1.some(column => !column || column.trim() === '')) {
//           throw new Error('One or more column names in CSV file 1 are empty.');
//         }
//         tagName = record[columns1[0]] || '-';
//         tagId = record[columns1[3]] || '-';
//         // Additional processing or validation if needed
//       }
//     }
//   })
//   .on('end', () => {
//     const parser2 = csvParse.parse({ columns: true, delimiter: ',' });

//     fs.createReadStream(csvFilePath2)
//       .pipe(parser2)
//       .on('readable', function () {
//         let record;
//         while ((record = this.read())) {
//           // Check if column names are not empty
//           if (!columns2) {
//             columns2 = Object.keys(record);
//             if (columns2.some(column => !column || column.trim() === '')) {
//               throw new Error('One or more column names in CSV file 2 are empty.');
//             }
//             threshold = record[columns2[3]] || '-';
//             startTime = record[columns2[4]] || '-';
//             startMin = record[columns2[5]] || '-';
//             endTime = record[columns2[6]] || '-';
//             endMin = record[columns2[7]] || '-';
//             notificationType = mapNotificationType(record[columns2[10]]) || '-'; // Map notification type based on column 15
//             thresholdComparison = mapThresholdComparison(record[columns2[2]]) || '-'; // Map text values in column 7
//             // Additional processing or validation if needed

//             const timestamp = new Date().toISOString();
//             console.log('Timestamp:', timestamp);

//             // Construct and print INSERT statement for tags table
//             const insertTagsQuery = `INSERT INTO ${tableName_1} (${columns1.join(', ')}) VALUES ('${tagName}', '${tagId}', ...);`;
//             console.log('insertTagsQuery:', insertTagsQuery);

//             // Construct and print INSERT statement for rules table
//             const insertRulesQuery = `INSERT INTO ${tableName_2} (${columns2.join(', ')}) VALUES ('${threshold}', '${startTime}', ...);`;
//             console.log('insertRulesQuery:', insertRulesQuery);

//             // Execute the insert statements
//             // pool.query(insertTagsQuery, (error, results) => {
//             //   if (error) {
//             //     console.error('Error inserting rows into the tags table:', error);
//             //   } else {
//             //     console.log(`${results.rowCount} rows inserted into the tags table.`);
//             //   }
//             // });

//             // pool.query(insertRulesQuery, (error, results) => {
//             //   if (error) {
//             //     console.error('Error inserting rows into the rules table:', error);
//             //   } else {
//             //     console.log(`${results.rowCount} rows inserted into the rules table.`);
//             //   }
//             // });
//           }
//         }
//       })
//       .on('end', () => {
//         // Check if column names are not empty in both files
//         if (!columns1 || !columns2) {
//           throw new Error('Column names are empty in one or both CSV files.');
//         }
//       })
//       .on('error', function (error) {
//         console.error(error);
//       });
//   })
//   .on('error', function (error) {
//     console.error(error);
//   });

// // Function to map notification type based on column value
// function mapNotificationType(value) {
//   if (value === undefined || value === null) {
//     return 'Unknown';
//   }

//   const trimmedValue = value.trim().toLowerCase();

//   if (trimmedValue === 'email') {
//     return '10';
//   } else if (trimmedValue === 'sms') {
//     return '01';
//   } else if (trimmedValue === 'both') {
//     return '11';
//   } else if (trimmedValue === 'empty') {
//     return '00';
//   } else {
//     return 'Unknown';
//   }
// }

// // Function to map text values to symbols
// function mapThresholdComparison(value) {
//   if (value === undefined || value === null) {
//     return 'Unknown';
//   }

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
const csvFilePath1 = 'D:\\sample-csv-files\\tagsTable.csv';
const csvFilePath2 = 'D:\\sample-csv-files\\RulesTable.csv';

let columns1, columns2;
let tagValues = [];
let ruleValues = [];
let alert_rules = [];

const parser1 = csvParse.parse({ columns: true, delimiter: ',' });
let alert_type, users, severity, count, interval, gateway_id, deviceId;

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
        notify: record[columns1[2]] || '-',
        srcName: 'SMOGPLC',
        gwName: 'SMOG-GW',
        gw: 103,
        src: '3',
        tagName: record[columns1[0]] || '-',
        op: record[columns1[4]] || '-',
        tag: record[columns1[3]] || '-', // This is from CSV file 1
        threshold: record[columns1[1]] || '-',
        timeWindow: {
          startTime: record[columns1[5]] || '-',
          startMin: record[columns1[6]] || '-',
          endTime: record[columns1[7]] || '-',
          endMin: record[columns1[8]] || '-',
        },
        notifyAlert: '1',
        message: 'check email',
      };
      alert_type = 6,
        users = [1],
        severity = 0,
        count = record[columns1[1]],
        interval = 30,
        gateway_id = 103,
        deviceId = 0;

      alert_rules.push(alert_rules_data);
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















  