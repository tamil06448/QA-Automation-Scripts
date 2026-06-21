// const fs = require('fs');
// const path = 'C:/Daacoworks-Files/file_write_script/cycle.json'; // File to store JSON data
// let serialNumber = 2014359999;
// let lastTime = null; // To store the time of the last document


// // Ensure the directory exists
// if (!fs.existsSync(path)){
//     fs.mkdirSync(path);
// }

// // Helper function to format the date and time for the filename
// function getFormattedTimestamp() {
//     const now = new Date();
//     const year = now.getFullYear();
//     const month = String(now.getMonth() + 1).padStart(2, '0'); // Months are zero-based
//     const day = String(now.getDate()).padStart(2, '0');
//     const hours = String(now.getHours()).padStart(2, '0');
//     const minutes = String(now.getMinutes()).padStart(2, '0');
//     const seconds = String(now.getSeconds()).padStart(2, '0');
//     return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
// }

// function createJsonDocument() {
//     const currentTime = Date.now();
//     const cycleDocument = {
//         "NTPSync": false,
//         "NTPTime": -1,
//         "robotTime": currentTime,
//         "data": {
//             "serialNumber": serialNumber++,  // Auto-increment serial number
//             "part": "Screw .8 mm",
//             "time": currentTime,            // Current time
//             "prevTime": lastTime            // Last document's time
//         }
//     };

//     // Update lastTime for the next document
//     lastTime = currentTime;

// // Create a unique filename based on the current date and time
// const filename = `document_${getFormattedTimestamp()}.json`;

//     // Write the new document to a separate JSON file
//     fs.writeFile(`${path}${filename}`, JSON.stringify(cycleDocument, null, 2), (err) => {
//         if (err) throw err;
//         console.log('Document created:', filename);
//     });
// }

// // Create a new document every 10 seconds
// setInterval(createJsonDocument, 10000);








// const fs = require('fs');
// const path = 'C:/Daacoworks-Files/file_write_script/'; // Directory to store JSON data
// let serialNumber = 2014359999;
// let lastTime = null; // To store the time of the last document

// // Ensure the directory exists
// if (!fs.existsSync(path)){
//     fs.mkdirSync(path);
// }

// // Function to create and write JSON documents
// function createJsonDocument(data, filename) {
//     fs.writeFile(`${path}${filename}`, JSON.stringify(data, null, 2), (err) => {
//         if (err) throw err;
//         console.log('Document created:', filename);
//     });
// }

// // Function to generate a unique filename based on the current date and time
// function generateFilename(prefix) {
//     const now = new Date();
//     return `${prefix}_${now.toISOString().replace(/:/g, '-')}.json`;
// }

// function createDocuments() {
//     const currentTime = Date.now();

//     // 1. Create cycleDocument
//     const cycleDocument = {
//         "NTPSync": false,
//         "NTPTime": -1,
//         "robotTime": currentTime,
//         "data": {
//             "serialNumber": serialNumber++,  // Auto-increment serial number
//             "part": "Screw .8 mm",
//             "time": currentTime,            // Current time
//             "prevTime": lastTime            // Last document's time
//         }
//     };

//     // Update lastTime for the next document
//     lastTime = currentTime;

//     // Write cycleDocument to file with unique filename
//     createJsonDocument(cycleDocument, generateFilename('cycle'));

//     // Wait 5 seconds to create wait_1 document
//     // setTimeout(() => {
//         const wait_1 = {
//             "NTPSync": false,
//             "NTPTime": -1,
//             "robotTime": Date.now(),
//             "data": {
//                 "serialNumber": serialNumber++,  // Auto-increment serial number
//                 "waitStartTime": 0,
//                 "waitEndTime": 0,
//                 "waitReason": "inputWait"
//             }
//         };

//         createJsonDocument(wait_1, generateFilename('wait_1'));

//         // Wait another 5 seconds to create wait_2 document
//         setTimeout(() => {
//             const currentTime2 = Date.now();

//             const wait_2 = {
//                 "NTPSync": false,
//                 "NTPTime": -1,
//                 "robotTime": currentTime2,
//                 "data": {
//                     "serialNumber": serialNumber++,  // Auto-increment serial number
//                     "waitStartTime": currentTime2 - 5000,  // 5 seconds before current time
//                     "waitEndTime": currentTime2,  // Current time
//                     "waitReason": "inputWait"
//                 }
//             };

//             createJsonDocument(wait_2, generateFilename('wait_2'));

//             // Create the next cycleDocument after 15 seconds
//             setTimeout(createDocuments, 15000); // Wait 15 seconds to restart the cycle

//         }, 5000); // Wait 5 seconds after creating wait_1.json

//     // }, 5000); // Wait 5 seconds after creating cycle.json
// }

// // Start the document creation process
// createDocuments();
//  // Create a new document every 10 seconds
// setInterval(createJsonDocument, 10000);








// const fs = require('fs');
// const path = 'C:/Daacoworks-Files/file_write_script/'; // Directory to store JSON data
// let serialNumber = 2014359999;
// let lastTime = null; // To store the time of the last document

// // Ensure the directory exists
// if (!fs.existsSync(path)){
//     fs.mkdirSync(path);
// }

// // Function to create and write JSON documents
// function createJsonDocument(data, filename) {
//     fs.writeFile(`${path}${filename}`, JSON.stringify(data, null, 2), (err) => {
//         if (err) throw err;
//         console.log('Document created:', filename);
//     });
// }

// // Function to generate a formatted timestamp
// function getFormattedTimestamp() {
//     const now = new Date();
//     return now.toISOString().replace(/:/g, '-').replace('T', '_').split('.')[0]; // Format: YYYY-MM-DD_HH-MM-SS
// }

// // Function to generate a unique filename based on the formatted timestamp
// function generateFilename(prefix) {
//     return `${prefix}_${getFormattedTimestamp()}.json`;
// }

// function createDocuments() {
//     const currentTime = Date.now();

//     // 1. Create cycleDocument
//     const cycleDocument = {
//         "NTPSync": false,
//         "NTPTime": -1,
//         "robotTime": currentTime,
//         "data": {
//             "serialNumber": serialNumber++,  // Auto-increment serial number
//             "part": "Screw .8 mm",
//             "time": currentTime,            // Current time
//             "prevTime": lastTime            // Last document's time
//         }
//     };

//     // Update lastTime for the next document
//     lastTime = currentTime;

//     // Write cycleDocument to file with unique filename
//     createJsonDocument(cycleDocument, generateFilename('cycle'));

//     // Wait 5 seconds to create wait_1 document
//     // setTimeout(() => {
//         const wait_1 = {
//             "NTPSync": false,
//             "NTPTime": -1,
//             "robotTime": Date.now(),
//             "data": {
//                 "serialNumber": serialNumber++,  // Auto-increment serial number
//                 "waitStartTime": 0,
//                 "waitEndTime": 0,
//                 "waitReason": "inputWait"
//             }
//         };

//         createJsonDocument(wait_1, generateFilename('wait_1'));

//         // Wait another 5 seconds to create wait_2 document
//         setTimeout(() => {
//             const currentTime2 = Date.now();

//             const wait_2 = {
//                 "NTPSync": false,
//                 "NTPTime": -1,
//                 "robotTime": currentTime2,
//                 "data": {
//                     "serialNumber": serialNumber++,  // Auto-increment serial number
//                     "waitStartTime": currentTime2 - 5000,  // 5 seconds before current time
//                     "waitEndTime": currentTime2,  // Current time
//                     "waitReason": "inputWait"
//                 }
//             };

//             createJsonDocument(wait_2, generateFilename('wait_2'));

//             // Create the next cycleDocument after 15 seconds
//             setTimeout(createDocuments, 15000); // Wait 15 seconds to restart the cycle

//         }, 5000); // Wait 5 seconds after creating wait_1.json

//     // }, 5000); // Wait 5 seconds after creating cycle.json
// }

// // Start the document creation process
// createDocuments();
// // // Create a new document every 10 seconds
// // setInterval(createJsonDocument, 10000);












const fs = require('fs');
const path = 'C:/Daacoworks-Files/file_write_script/'; // Directory to store JSON data
let serialNumber = 2014359999;
let lastTime = null; // To store the time of the last document

// Ensure the directory exists
if (!fs.existsSync(path)) {
    fs.mkdirSync(path);
}

// Function to create and write JSON documents
function createJsonDocument(data, filename) {
    fs.writeFile(`${path}${filename}`, JSON.stringify(data, null, 2), (err) => {
        if (err) throw err;
        console.log('Document created:', filename);
    });
}

// Function to generate a formatted timestamp
function getFormattedTimestamp() {
    const now = new Date();
    return now.toISOString().replace(/:/g, '-').replace('T', '_').split('.')[0]; // Format: YYYY-MM-DD_HH-MM-SS
}

// Function to generate a unique filename based on the formatted timestamp
function generateFilename(prefix) {
    return `${prefix}_${getFormattedTimestamp()}.json`;
}

function createDocuments() {
    const currentTime = Date.now();

    // 1. Create cycleDocument
    const cycleDocument = {
        "NTPSync": false,
        "NTPTime": -1,
        "robotTime": currentTime,
        "data": {
            "serialNumber": serialNumber++,  // Auto-increment serial number
            "part": "Screw .8 mm",
            "time": currentTime,            // Current time
            "prevTime": lastTime            // Last document's time
        }
    };

    // Update lastTime for the next document
    lastTime = currentTime;
    // Write cycleDocument to file with unique filename
    createJsonDocument(cycleDocument, generateFilename('cycle'));

    // Wait 5 seconds to create wait_1 document
    // setTimeout(() => {
    const wait_1 = {
        "NTPSync": false,
        "NTPTime": -1,
        "robotTime": Date.now(),
        "data": {
            "serialNumber": serialNumber++,  // Auto-increment serial number
            "waitStartTime": 0,
            "waitEndTime": 0,
            "waitReason": "inputWait"
        }
    };
    createJsonDocument(wait_1, generateFilename('wait_1'));

    // Wait another 5 seconds to create wait_2 document
    setTimeout(() => {
        const currentTime2 = Date.now();
        const wait_2 = {
            "NTPSync": false,
            "NTPTime": -1,
            "robotTime": currentTime2,
            "data": {
                "serialNumber": serialNumber++,  // Auto-increment serial number
                "waitStartTime": currentTime2 - 5000,  // 5 seconds before current time
                "waitEndTime": currentTime2,  // Current time
                "waitReason": "inputWait"
            }
        };
        createJsonDocument(wait_2, generateFilename('wait_2'));

        // Wait 5 seconds to create state document after wait_2
        // setTimeout(() => {
        const state = {
            "NTPSync": false,
            "NTPTime": -1,
            "robotTime": Date.now(),
            "data": {
                "serialNumber": serialNumber++,  // Auto-increment serial number
                "state": "Running",
                "time": Date.now() // Current time
            }
        };
        createJsonDocument(state, generateFilename('state'));

        // Wait 5 seconds to create program document after state
        // setTimeout(() => {
        const program = {
            "NTPSync": false,
            "NTPTime": -1,
            "robotTime": Date.now(),
            "data": {
                "serialNumber": serialNumber++,  // Auto-increment serial number
                "name": "wait5cycle.urp",
                "state": 1,
                "ts": Date.now(),  // Current time
                "severity": 5,
                "type": "4.1",
                "text": ""
            }
        };
        createJsonDocument(program, generateFilename('program'));

        // Create the next cycleDocument after 15 seconds
        setTimeout(createDocuments, 15000); // Wait 15 seconds to restart the cycle
        // }, 5000); // Wait 5 seconds after creating state.json
        // }, 5000); // Wait 5 seconds after creating wait_2.json
    }, 5000); // Wait 5 seconds after creating wait_1.json
    // }, 5000); // Wait 5 seconds after creating cycle.json
}
// Start the document creation process
createDocuments();
