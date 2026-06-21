var request = require('request');
module.exports = {
    batches: batches
}
// **PARTS BATCHES UPDATE**
var login = "Boopathiboo647@gmail.com"
var password = "989493"
var ip = "165.232.181.85"
// var ip = "143.110.187.17:80"
function batches() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getparts = "http://" + ip + "/api/v3/parts/?";
    request({
        url: getparts,
        method: "GET",
        json: true,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        console.log("body", body.length)
        // console.log("body",body)
        try {
            var partsListData = body
            for (var partsIndex = 0; partsIndex < partsListData.length; partsIndex++) {
                if (partsListData[partsIndex].batches == undefined) {
                    var availCount = partsListData[partsIndex].availCount
                    var cost = partsListData[partsIndex].cost
                    var partsId = partsListData[partsIndex].id
                    var storeLocation = partsListData[partsIndex].storeLocation
                    var partLocation = partsListData[partsIndex].partLocation
                    var qr = partsListData[partsIndex].qr
                    var barCode = partsListData[partsIndex].barCode
                    var assetId = partsListData[partsIndex].assetId
                    var vendorId = partsListData[partsIndex].vendorId
                    // var facId = partsListData[partsIndex].facId
                    // var facility = partsListData[partsIndex].facility
                    var batches = {
                        // "1" : {}
                    }
                    var partsobj = {}
                    partsobj["availCount"] = availCount
                    partsobj["initialCount"] = availCount
                    partsobj["cost"] = cost
                    partsobj["time"] = Date.now()
                    partsobj["storeLocation"] = storeLocation
                    partsobj["partLocation"] = partLocation
                    partsobj["qr"] = qr
                    partsobj["barCode"] = barCode
                    partsobj["assetId"] = assetId
                    partsobj["vendorId"] = vendorId
                    // partsobj["facId"] = facId
                    // partsobj["facility"] = facility
                    batches["Batch 1"] = partsobj
                    var formdata = {
                        batches: batches,
                        batchAvailCount: availCount,
                        // storeLocation: "",
                        // partLocation: ""
                    }
                    // console.log("partsobj", partsobj)
                    console.log("formdata", formdata)
                    var PartUpdateList = `http://${ip}/api/v1/part/${partsId}?`
                console.log("PartUpdateList", PartUpdateList)
                }
                request({
                    url: PartUpdateList,
                    method: "PUT",
                    json: true,
                    body: formdata,
                    headers: {
                        Authorization: 'Basic ' + auth,
                        'Content-Type': 'application/json'
                    }
                }, function (error, response, body) {
                })
            }
        }
        catch (err) {
            console.log(err)
        }
    })
}
batches()