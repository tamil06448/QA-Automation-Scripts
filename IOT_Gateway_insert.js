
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

const tableName_1 = 'tags';
const tableName_2 = 'rule_table';
const csvFilePath = 'D:\\sample-csv-files\\tagsTable.csv';

let columns;
let insertValues = [];
let secondTableColumns = [];
let secondTableValues = [];
let alert_rules = [];

async function mapNotificationType(value) {
  const trimmedValue = (value || '').trim();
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

async function mapThresholdComparison(value) {
  if (typeof value !== 'undefined') {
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
  } else {
    console.log('Undefined threshold value, using default value');
    return 'Default'; // Adjust the fallback value accordingly
  }
}

// Function to map severity values based on conditions
function mapSeverity(value) {
  switch (value.toLowerCase()) {
    case 'error':
      return 1;
    case 'critical':
      return 2;
    case 'major':
      return 3;
    case 'warning':
      return 4;
    case 'minor':
      return 5;
    case 'info':
      return 6;
    default:
      console.log(`Unknown severity: "${value}", using default value (Info)`);
      return 6; // Default to Info if severity is unknown
  }
}

const parser = csvParse.parse({ columns: true, delimiter: ',' });

fs.createReadStream(csvFilePath)
  .pipe(parser)
  .on('readable', async function () {
    let record;
    while ((record = this.read())) {
      if (!columns) {
        columns = Object.keys(record);
        if (columns.some(column => column === undefined || column === null || column.trim() === '')) {
          throw new Error('One or more column names are empty.');
        }
        secondTableColumns = columns.slice(5);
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

      insertValues.push(`(${values.join(', ')}`);

      const secondTableValuesSubset = columns.slice(5).map(column => {
        const value = record[column];
        return typeof value === 'string' ? `'${value.replace(/'/g, "''")}'` : value;
      });
      secondTableValues.push(`(${secondTableValuesSubset.join(', ')}`);

      // Construct alert_rules object
      const alert_rules_data = {
        notify: await mapNotificationType(record[columns[15]] || '-'),
        srcName: record[columns[2]] || '-',
        gwName: 'SMOG-GW',
        gw: 103,
        src: record[columns[1]] || '-',
        tagName: record[columns[0]] || '-',
        op: await mapThresholdComparison(record[columns[6]] || '-'),
        tag: record[columns[3]] || '-',
        threshold: record[columns[7]] || '-',
        timeWindow: {
          startTime: record[columns[9]] || '-',
          startMin: record[columns[9]] || '-',
          endTime: record[columns[10]] || '-',
          endMin: record[columns[10]] || '-',
        },
        notifyAlert: '1',
        message: 'check email',
        severity: mapSeverity(record[columns[8]] || 'Info'), // Mapping severity based on conditions
      };

      alert_rules.push(alert_rules_data);

      // Print these values for each row
      let alert_type = 6;
      let users = [1];
      let severity = mapSeverity(record[columns[8]] || 'Info'); // Mapping severity based on conditions
      let count = record[columns[11]] || '-';
      let interval = record[columns[12]] || '-';
      let gateway_id = 400;
      let deviceId = 400;
      
      console.log("alert_type", alert_type);
      console.log("users", users);
      console.log("severity", severity);
      console.log("count", count);
      console.log("interval", interval);
      console.log("gateway_id", gateway_id);
      console.log("deviceId", deviceId);
    }
  })
  .on('end', () => {
    const insertStatement = `INSERT INTO ${tableName_1} (${columns.slice(0, 5).join(', ')}) VALUES ${insertValues.join(', ')};`;
    const secondTableInsertStatement = `INSERT INTO ${tableName_2} (${secondTableColumns.join(', ')}) VALUES ${secondTableValues.join(', ')};`;

    console.log('Insert Statement for the First Table:', insertStatement);
    console.log('Insert Statement for the Second Table:', secondTableInsertStatement);
    console.log('Alert Rules:', alert_rules);

    // Uncomment the following code to execute the insert statements and close the database connection
    /*
    pool.query(insertStatement, (error, results) => {
      if (error) {
        console.error('Error inserting rows into the first table:', error);
      } else {
        console.log(`${results.rowCount} rows inserted into the first table.`);
      }
    });

    pool.query(secondTableInsertStatement, (error, results) => {
      if (error) {
        console.error('Error inserting rows into the second table:', error);
      } else {
        console.log(`${results.rowCount} rows inserted into the second table.`);
      }
    });

    pool.end();
    */
  })
  .on('error', function (error) {
    console.error(error);
  });
