const MongoClient = require('mongodb').MongoClient;

var uri = "mongodb://127.0.0.1:27017";
var _db;

function connectToMongo(callback) {
    MongoClient.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true, maxPoolSize: 5 }, function (err, client) {
        if (err) {
            console.log(err);
            return callback(err);
        }
        _db = client.db('prism');
        return callback(null);
    });
}

function getConnection() {
    return _db;
}

function getAllCollectionData(collectionName, callback) {
    const collection = _db.collection(collectionName);
    collection.find({}).toArray(function (err, result) {
        if (err) {
            console.log(err);
            return callback(err, null);
        }
        return callback(null, result);
    });
}

// Example of using the functions
connectToMongo(function (err) {
    if (err) {
        console.log('Error connecting to MongoDB:', err);
        return;
    }

    const collectionName = 'prism.assets'; // Replace with your actual collection name

    getAllCollectionData(collectionName, function (err, data) {
        if (err) {
            console.log('Error retrieving data from collection:', err);
            return;
        }

        console.log('Data from collection:', data);

        // Close the MongoDB connection when done
        _db.close();
    });
});
