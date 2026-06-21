// const cron = require('node-cron');
// const { MongoClient, Timestamp } = require('mongodb');
// const Decimal = require('decimal.js');
// const fs = require('fs');
// const path = require('path');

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

//   if (intervalType === '5min') {
//     totalMilliseconds = 300000;
//   } else if (intervalType === 'hourly') {
//     totalMilliseconds = 3600000;
//   } else if (intervalType === 'daily') {
//     totalMilliseconds = 86400000;
//   }

//   const randomStateCount = Math.floor(Math.random() * 5) + 1;
//   let stateDurations = '';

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

//         if (intervalType === 'hourly') {
//           const date = new Date(timestamp * 1000);
//           date.setMinutes(0, 0, 0);
//           alignedTimestamp = Math.floor(date.getTime() / 1000);
//         } else if (intervalType === 'daily') {
//           const date = new Date(timestamp * 1000);
//           date.setHours(0, 0, 0, 0);
//           alignedTimestamp = Math.floor(date.getTime() / 1000);
//         } else {
//           alignedTimestamp = timestamp;
//         }

//         tagArray.push({
//           t: `${gatewayId}_${sourceId}_${tagId}`,
//           ts: parseInt(alignedTimestamp / 10),
//           d: dValue,
//           s: stateDurations,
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

//   const startTime = Math.floor(startDate.getTime() / 1000);
//   const endTime = Math.floor(endDate.getTime() / 1000);

//   const intervals = [
//     { name: '5min', interval: 5 * 60 },
//     { name: 'hourly', interval: 60 * 60 },
//     { name: 'daily', interval: 24 * 60 * 60 },
//   ];

//   for (const interval of intervals) {
//     let timestamp = startTime;

//     while (timestamp <= endTime) {
//       const alignedTimestamp = timestamp - (timestamp % interval.interval);
//       const documents = createDocuments(alignedTimestamp, interval.name);
//       await insertIntoCollection(client, collectionNames[interval.name], documents);

//       timestamp += interval.interval;
//     }
//   }

//   await client.close();
// }


// // // // Define the start and end dates
// const START_DATE = new Date('2025-04-21T00:00:00');  // Local time
// const END_DATE = new Date('2025-04-21T23:59:00');    // Local time

// // Call the function to generate and store data between the specified dates
// generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);







const { MongoClient } = require('mongodb');

// MongoDB connection string and database/collection info
const mongoUri = 'mongodb://134.209.159.165:27015/';
const dbName = 'prism';
const collectionNames = {
  '5min': 'state_duration_5min',
  'hourly': 'state_duration_hourly',
  'daily': 'state_duration_daily',
};

// Prepared 't' values
const tValues = [
  '137_1_1', '137_1_2', '137_1_3', '137_1_4', '137_1_5', '137_1_6', '137_1_7', '137_1_8', '137_1_9', '137_1_10',
  '137_1_11', '137_1_12', '137_1_13', '137_1_14', '137_1_15', '137_1_16', '137_1_17', '137_1_18', '137_1_19', '137_1_20',
  '137_1_21', '137_1_22', '137_1_23', '137_1_24', '137_1_25', '137_1_26', '137_1_27', '137_1_28', '137_1_29', '137_1_30',
  '137_1_31', '137_1_32', '137_1_33', '137_1_34', '137_1_35', '137_1_36','137_10_37', '137_10_38', '137_10_39', '137_10_40',
  '137_10_41', '137_10_42', '137_10_43', '137_10_44', '137_10_45', '137_10_46','137_10_47', '137_10_48', '137_10_49', '137_10_50',
  '137_10_51', '137_10_52', '137_10_53', '137_10_54', '137_10_55', '137_10_56',
  '137_10_57',
  '137_2_73', '137_2_74', '137_2_75', '137_2_76', '137_2_77', '137_2_78', '137_2_79', '137_2_80',
  '137_2_81', '137_2_82', '137_2_83','137_1_84', '137_1_85', '137_1_86', '137_1_87', '137_1_88', '137_1_89', '137_1_90',
  '137_1_91','137_6_92', '137_6_93','137_7_94', '137_7_95', '137_7_96',
];

// Random state duration generator
const createStateDurations = (intervalType) => {
  let totalMilliseconds;
  if (intervalType === '5min') totalMilliseconds = 5 * 60 * 1000;
  else if (intervalType === 'hourly') totalMilliseconds = 60 * 60 * 1000;
  else if (intervalType === 'daily') totalMilliseconds = 24 * 60 * 60 * 1000;

  const pattern = Math.floor(Math.random() * 5) + 1;
  let stateDurations = '';

  switch (pattern) {
    case 1: stateDurations = `"0":${totalMilliseconds}`; break;
    case 2: stateDurations = `"1":${totalMilliseconds}`; break;
    case 3: stateDurations = `"0":${totalMilliseconds / 2},"1":${totalMilliseconds / 2}`; break;
    case 4: stateDurations = `"0":${totalMilliseconds / 3},"1":${(2 * totalMilliseconds) / 3}`; break;
    case 5: stateDurations = `"0":${(2 * totalMilliseconds) / 3},"1":${totalMilliseconds / 3}`; break;
  }

  return `{${stateDurations}}`;
};

// Document creator using pre-defined t values
const createDocuments = (timestamp, intervalType) => {
  const documents = [];
  const now = new Date();

  let alignedTimestamp = timestamp;
  if (intervalType === 'hourly') {
    const date = new Date(timestamp * 1000);
    date.setMinutes(0, 0, 0);
    alignedTimestamp = Math.floor(date.getTime() / 1000);
  } else if (intervalType === 'daily') {
    const date = new Date(timestamp * 1000);
    date.setHours(0, 0, 0, 0);
    alignedTimestamp = Math.floor(date.getTime() / 1000);
  }

  for (const t of tValues) {
    documents.push({
      t,
      ts: parseInt(alignedTimestamp / 10),
      s: createStateDurations(intervalType),
    });
  }

  return documents;
};

// Insert documents into MongoDB
async function insertIntoCollection(client, collectionName, documents) {
  const db = client.db(dbName);
  const collection = db.collection(collectionName);
  await collection.insertMany(documents);
  console.log(`Inserted into ${collectionName}: ${documents.length} documents`);
}

// Main function: generate and insert data between a time range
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

// Define the start and end dates
const START_DATE = new Date('2025-04-21T00:00:00');
const END_DATE = new Date('2025-04-21T23:59:00');

// Trigger the script
generateAndStoreDataInRange(START_DATE, END_DATE).catch(console.error);