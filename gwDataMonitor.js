const { MongoClient } = require('mongodb');
const fs = require('fs');
const email = require('./email.js');
const cron = require('node-cron');


// Configuration for MongoDB
// const MONGO_URI = '"mongodb+srv://doadmin:2dpu0U8TW3791ES6@db-mongodb-blr1-65206-571f5b28.mongo.ondigitalocean.com/?authSource=admin"';
const MONGO_URI = 'mongodb+srv://doadmin:2dpu0U8TW3791ES6@db-mongodb-blr1-65206-571f5b28.mongo.ondigitalocean.com/?authSource=admin';
const MONGO_DB_NAME = 'prism';
const MONGO_COLLECTION_NAME = 'tag_live_data';
const timeDiffForMail = 5 * 60 * 1000;

let mailTimeMap = {}

async function getLatestDocumentForGateway(gateway) {
    let client = await MongoClient.connect(MONGO_URI, { maxPoolSize: 2 });

    try {
        const db = client.db(MONGO_DB_NAME);
        const collection = db.collection(MONGO_COLLECTION_NAME);
        // Create the regex for the current prefix
        const gateway_regex = new RegExp(`^${gateway}_`);
        // Query to find documents where 't' starts with the current prefix
        const query = { t: gateway_regex };
        // Find the latest document for the current prefix
        const latestDocument = await collection.findOne(query, { sort: { m: -1 } });
        console.log(JSON.stringify(latestDocument));

        if (latestDocument) {
            // Check if the document's timestamp is within the last 2 minutes
            let timeNow = Date.now();
            let lastDocumentTime = new Date(latestDocument.m * 10000).getTime();
            const timestampDifference = timeNow - lastDocumentTime;
            console.log("!!!!!!!new Date(latestDocument.m)", lastDocumentTime);
            console.log("@@@@@@@Date.now()", timeNow);
            console.log("%%%%%%%timestampDifference", timestampDifference);

            if (timestampDifference > timeDiffForMail) {  // 15 minutes in milliseconds
                console.log(`Latest Document for prefix ${gateway} is older than 2 minutes.`);

                // Prepare formData for email
                let lastMailTime = 0;
                if (mailTimeMap[gateway]) {
                    lastMailTime = mailTimeMap[gateway];
                } 
                // console.log("lastMailTime",lastMailTime)
                if (lastMailTime < lastDocumentTime) {
                var formData = {
                    toAddress: "ta06448@gmail.com",  // Email recipient
                    ccAddress: "ccAddress",  // Replace with actual CC address if needed
                    bccAddress: "bccAddress",  // Replace with actual BCC address if needed
                    subject: `${gateway} - Data not received`,  // Ensure Subject is defined in your code
                    // message: HTMLTableData,  // Ensure HTMLTableData is defined in your code
                    // cId: cId  // Ensure cId is defined in your code
                };

                // Send email
                email.sendEmailmsg(formData, function (error, res) {
                    if (error) {
                        console.log("Error sending email:", error);
                    } else {
                        console.log("Email sent successfully")
                        mailTimeMap[gateway] = timeNow;
                        console.log("mailTimeMap",mailTimeMap)
                        console.log("lastMailTime",lastMailTime)
                    } 
                });
            } else {
                console.log(`Email already sent for ${gateway}`);
            }
        } else {
            console.log(`Latest Document for prefix ${gateway} is within the last 15 minutes.`);
        }
        } else {
            console.log(`No document found with m starting with "${gateway}_"`);
        }
    } catch (err) {
        console.error(`Error querying MongoDB for prefix ${gateway}:`, err);
    } finally {
        await client.close();
    }
}


// Function to load the prefixes from the property file
function loadGatewayIDs(filePath) {
    const rawData = fs.readFileSync(filePath);
    const config = JSON.parse(rawData);
    return config.gateways.split(',').map(gateway => gateway.trim());
}

async function checkDataFromGateways() {
    // Load prefixes from the property file
    const gateways = loadGatewayIDs('gateways.json');

    // Iterate over each prefix and check for the latest document
    for (const gateway of gateways) {
        if (gateway) { // Ensure gateway is not an empty string
            await getLatestDocumentForGateway(gateway);
        }
    }
}

// Execute the function to check all prefixes
// checkDataFromGateways();

// Schedule the task to run every 15 minutes
cron.schedule('* * * * *', () => {
    console.log('Running scheduled task...');
    checkDataFromGateways();
});