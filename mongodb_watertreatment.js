// const { MongoClient } = require('mongodb');

// // MongoDB connection string and database/collection info
// const mongoUri = 'mongodb://localhost:27017/';
// const dbName = 'DemoDatas';
// const collectionNames = {
//   '5min': 'state_duration_5min',
//   'hourly': 'state_duration_hourly',
//   'daily': 'state_duration_daily',
// };

// // Data arrays
// const gatewayIds = [127];
// const sourceIds = [1, 10];
// const tagIds = [128, 129, 130, 131];

// // Helper function to create 's' field with random durations and format as JSON string
// const createStateDurations = (interval) => {
//   const totalMilliseconds = interval * 1000;

//   // Randomly divide the total milliseconds between "Off" (0) and "On" (1) states
//   const offState = Math.floor(Math.random() * totalMilliseconds);
//   const onState = totalMilliseconds - offState;

//   // Return the object as a JSON string
//   return JSON.stringify({
//     "0": offState,
//     "1": onState
//   });
// };

// // Helper function to create documents
// const createDocuments = (timestamp, interval) => {
//   const tagArray = [];

//   for (const gatewayId of gatewayIds) {
//     for (const sourceId of sourceIds) {
//       for (const tagId of tagIds) {
//         const stateDurations = createStateDurations(interval);
//         tagArray.push({
//           t: `${gatewayId}_${sourceId}_${tagId}`,
//           ts: timestamp,
//           s: stateDurations,  // Store the durations as a JSON string
//         });
//       }
//     }
//   }

//   return tagArray;
// };

// // MongoDB insertion function
// async function insertIntoCollection(client, collectionName, documents) {
//   const db = client.db(dbName);
//   const collection = db.collection(collectionName);
//   await collection.insertMany(documents);
//   console.log(`Inserted into ${collectionName}: ${documents.length} documents`);
// }

// // Function to generate data within a date range and store it
// async function generateAndStoreDataInRange(startDate, endDate) {
//   const client = new MongoClient(mongoUri);
//   await client.connect();

//   const startTime = Math.floor(startDate.getTime() / 1000); // Convert to timestamp in seconds
//   const endTime = Math.floor(endDate.getTime() / 1000);     // Convert to timestamp in seconds

//   // Store documents for each interval (5min, hourly, daily)
//   const intervals = [
//     { name: '5min', interval: 5 * 60 },         // 5 minutes
//     { name: 'hourly', interval: 60 * 60 },      // 1 hour
//     { name: 'daily', interval: 24 * 60 * 60 },  // 1 day
//   ];

//   for (const interval of intervals) {
//     let timestamp = startTime;

//     // Loop through the time range
//     while (timestamp <= endTime) {
//       const alignedTimestamp = timestamp - (timestamp % interval.interval); // Align timestamp with interval
//       const documents = createDocuments(alignedTimestamp, interval.interval);
//       await insertIntoCollection(client, collectionNames[interval.name], documents);

//       timestamp += interval.interval; // Move to the next interval
//     }
//   }

//   await client.close();
// }

// // Define the start and end dates
// const START_DATE = new Date('2024-10-18T01:00:00Z');
// const END_DATE = new Date('2024-10-21T03:00:00Z');

// // Call the function to generate and store data between the specified dates
// generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);





// const { MongoClient } = require('mongodb');

// // MongoDB connection string and database/collection info
// const mongoUri = 'mongodb://165.232.189.57:27017/';
// const dbName = 'prism';
// const collectionNames = {
//   '5min': 'state_duration_5min',
//   'hourly': 'state_duration_hourly',
//   'daily': 'state_duration_daily',
// };

// // Data arrays
// const gatewayIds = [127];
// const sourceIds = [1, 2, 3, 6, 7, 10];
// const tagIds = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 38, 40, 83, 86, 87, 92, 96, 115];           

// // Helper function to create 's' field with random durations for each interval
// const createStateDurations = (intervalType) => {
//   let totalMilliseconds;

//   // Set total milliseconds based on the interval type
//   if (intervalType === '5min') {
//     totalMilliseconds = 300000; // 5 minutes in milliseconds
//   } else if (intervalType === 'hourly') {
//     totalMilliseconds = 3600000; // 1 hour in milliseconds
//   } else if (intervalType === 'daily') {
//     totalMilliseconds = 86400000; // 1 day in milliseconds
//   }

//   // Generate a random number between 1 and 5
//   const randomStateCount = Math.floor(Math.random() * 5) + 1;
//   let stateDurations = '';

//   // Define logic to split durations based on the random number
//   switch (randomStateCount) {
//     case 1:
//       stateDurations = `"0":${totalMilliseconds}`;
//       break;
//     case 2:
//       stateDurations = `"1":${totalMilliseconds}`;
//       break;
//     case 3:
//       stateDurations = `"0":${totalMilliseconds / 2},"1":${totalMilliseconds / 2}`;
//       break;
//     case 4:
//       stateDurations = `"0":${totalMilliseconds / 3},"1":${(2 * totalMilliseconds) / 3}`;
//       break;
//     case 5:
//       stateDurations = `"0":${(2 * totalMilliseconds) / 3},"1":${totalMilliseconds / 3}`;
//       break;
//   }

//   // Return the state durations as a string without array brackets
//   return `{${stateDurations}}`;
// };

// // Helper function to create documents
// const createDocuments = (timestamp, intervalType) => {
//   const tagArray = [];

//   for (const gatewayId of gatewayIds) {
//     for (const sourceId of sourceIds) {
//       for (const tagId of tagIds) {
//         const stateDurations = createStateDurations(intervalType);
//         const dValue = new Date();

//         let alignedTimestamp;

//         // Adjust the timestamp based on the interval type
//         if (intervalType === 'hourly') {
//           // Round down to the start of the hour
//           const date = new Date(timestamp * 1000); // Convert to milliseconds
//           date.setMinutes(0, 0, 0); // Set minutes, seconds, and milliseconds to zero
//           alignedTimestamp = Math.floor(date.getTime() / 1000); // Convert back to timestamp in seconds
//         } else if (intervalType === 'daily') {
//           // Round down to the start of the day
//           const date = new Date(timestamp * 1000); // Convert to milliseconds
//           date.setHours(0, 0, 0, 0); // Set hours, minutes, seconds, and milliseconds to zero
//           alignedTimestamp = Math.floor(date.getTime() / 1000); // Convert back to timestamp in seconds
//         } else {
//           alignedTimestamp = timestamp; // For 5min, use the original timestamp
//         }

//         tagArray.push({
//           t: `${gatewayId}_${sourceId}_${tagId}`,
//           ts: parseInt(alignedTimestamp / 10), // Store the aligned timestamp
//           d: dValue,
//           s: stateDurations, // Store the durations as a JSON string
//         });
//       }
//     }
//   }

//   return tagArray;
// };

// // MongoDB insertion function
// async function insertIntoCollection(client, collectionName, documents) {
//   const db = client.db(dbName);
//   const collection = db.collection(collectionName);
//   await collection.insertMany(documents);
//   console.log(`Inserted into ${collectionName}: ${documents.length} documents`);
// }

// // Function to generate data within a date range and store it
// async function generateAndStoreDataInRange(startDate, endDate) {
//   const client = new MongoClient(mongoUri);
//   await client.connect();

//   const startTime = Math.floor(startDate.getTime() / 1000); // Convert to timestamp in seconds
//   const endTime = Math.floor(endDate.getTime() / 1000);     // Convert to timestamp in seconds

//   // Store documents for each interval (5min, hourly, daily)
//   const intervals = [
//     { name: '5min', interval: 5 * 60 },         // 5 minutes
//     { name: 'hourly', interval: 60 * 60 },      // 1 hour
//     { name: 'daily', interval: 24 * 60 * 60 },  // 1 day
//   ];

//   for (const interval of intervals) {
//     let timestamp = startTime;

//     // Loop through the time range
//     while (timestamp <= endTime) {
//       const alignedTimestamp = timestamp - (timestamp % interval.interval); // Align timestamp with interval
//       const documents = createDocuments(alignedTimestamp, interval.name);
//       await insertIntoCollection(client, collectionNames[interval.name], documents);

//       timestamp += interval.interval; // Move to the next interval
//     }
//   }

//   await client.close();
// }

// // Define the start and end dates
// const START_DATE = new Date('2024-10-27T19:00:00');  // Local time
// const END_DATE = new Date('2024-10-28T00:00:00');    // Local time

// // Call the function to generate and store data between the specified dates
// generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);








const cron = require('node-cron');
const { MongoClient } = require('mongodb');

// MongoDB connection string and database/collection info
const mongoUri = 'mongodb://165.232.189.57:27017/';
const dbName = 'prism';
const collectionNames = {
  '5min': 'state_duration_5min',
  'hourly': 'state_duration_hourly',
  'daily': 'state_duration_daily',
};

// Data arrays
const gatewayIds = [127];
const sourceIds = [1, 2, 3, 6, 7, 10];
const tagIds = [13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 38, 40, 83, 86, 87, 92, 96, 115];

// Helper function to create 's' field with random durations for each interval
const createStateDurations = (intervalType) => {
  let totalMilliseconds;

  if (intervalType === '5min') {
    totalMilliseconds = 300000;
  } else if (intervalType === 'hourly') {
    totalMilliseconds = 3600000;
  } else if (intervalType === 'daily') {
    totalMilliseconds = 86400000;
  }

  const randomStateCount = Math.floor(Math.random() * 5) + 1;
  let stateDurations = '';

  switch (randomStateCount) {
    case 1:
      stateDurations = `"0":${totalMilliseconds}`;
      break;
    case 2:
      stateDurations = `"1":${totalMilliseconds}`;
      break;
    case 3:
      stateDurations = `"0":${totalMilliseconds / 2},"1":${totalMilliseconds / 2}`;
      break;
    case 4:
      stateDurations = `"0":${totalMilliseconds / 3},"1":${(2 * totalMilliseconds) / 3}`;
      break;
    case 5:
      stateDurations = `"0":${(2 * totalMilliseconds) / 3},"1":${totalMilliseconds / 3}`;
      break;
  }

  return `{${stateDurations}}`;
};

// Helper function to create documents
const createDocuments = (timestamp, intervalType) => {
  const tagArray = [];

  for (const gatewayId of gatewayIds) {
    for (const sourceId of sourceIds) {
      for (const tagId of tagIds) {
        const stateDurations = createStateDurations(intervalType);
        const dValue = new Date();

        let alignedTimestamp;

        if (intervalType === 'hourly') {
          const date = new Date(timestamp * 1000);
          date.setMinutes(0, 0, 0);
          alignedTimestamp = Math.floor(date.getTime() / 1000);
        } else if (intervalType === 'daily') {
          const date = new Date(timestamp * 1000);
          date.setHours(0, 0, 0, 0);
          alignedTimestamp = Math.floor(date.getTime() / 1000);
        } else {
          alignedTimestamp = timestamp;
        }

        tagArray.push({
          t: `${gatewayId}_${sourceId}_${tagId}`,
          ts: parseInt(alignedTimestamp / 10),
          d: dValue,
          s: stateDurations,
        });
      }
    }
  }

  return tagArray;
};

// MongoDB insertion function
async function insertIntoCollection(client, collectionName, documents) {
  const db = client.db(dbName);
  const collection = db.collection(collectionName);
  await collection.insertMany(documents);
  console.log(`Inserted into ${collectionName}: ${documents.length} documents`);
}

// Function to generate data within a date range and store it
async function generateAndStoreDataInRange(startDate, endDate) {
  const client = new MongoClient(mongoUri);
  await client.connect();

  const startTime = Math.floor(startDate.getTime() / 1000);
  const endTime = Math.floor(endDate.getTime() / 1000);

  const intervals = [
    { name: '5min', interval: 5 * 60 },
    { name: 'hourly', interval: 60 * 60 },
    { name: 'daily', interval: 24 * 60 * 60 },
  ];

  for (const interval of intervals) {
    let timestamp = startTime;

    while (timestamp <= endTime) {
      const alignedTimestamp = timestamp - (timestamp % interval.interval);
      const documents = createDocuments(alignedTimestamp, interval.name);
      await insertIntoCollection(client, collectionNames[interval.name], documents);

      timestamp += interval.interval;
    }
  }

  await client.close();
}


// // // Define the start and end dates
const START_DATE = new Date('2024-11-16T00:00:00');  // Local time
const END_DATE = new Date('2024-11-18T23:59:00');    // Local time

// Call the function to generate and store data between the specified dates
generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);

// Function to calculate start and end dates based on the current date
// function getStartAndEndDates() {
//   const START_DATE = new Date();
//   START_DATE.setHours(0, 0, 0, 0); // Set to 12:00 AM of the current day

//   const END_DATE = new Date(START_DATE);
//   END_DATE.setHours(23, 59, 0, 0); // Set to 11:59 PM of the same day

//   return { START_DATE, END_DATE };
// }

// // Run the function immediately, then schedule it to run every day at 12:00 AM
// (async () => {
//   const { START_DATE, END_DATE } = getStartAndEndDates();
//   console.log('Running initial data generation and storage');
//   await generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);

//   // Schedule the job to run every day at 12:00 AM
//   cron.schedule('0 0 * * *', async () => {
//     console.log('Running scheduled data generation and storage at 12:00 AM');
//     const { START_DATE, END_DATE } = getStartAndEndDates();
//     await generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);
//   });
// })();