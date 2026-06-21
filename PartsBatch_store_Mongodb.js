var request = require('request');
module.exports = {
    batches: batches
}
// **PARTS BATCHES UPDATE**
var login = "sattar.abdus@fortum.com"
var password = "Fortum@123"
// var ip = "165.232.181.85"
var ip = "143.110.187.17:9091"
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
                if (partsListData[partsIndex].batches != undefined){
                    var batches = partsListData[partsIndex]['batches']['Batch 1']
                    
                    var storeLocation = batches.storeLocation
                    var partLocation = batches.partLocation
                    console.log("DDDDDDDDDDDDDDDdd ",storeLocation, " partLocation ",partLocation, " id ",partsListData[partsIndex]['id'], " cId ",partsListData[partsIndex]['cId'])
                    var partId = partsListData[partsIndex]['id']
                    var formdata = {
                        storeLocation : storeLocation,
                        partLocation  :partLocation
                    }
                    if(false) {
                        // if(partId == 280) {
                        var PartUpdateList = `http://${ip}/api/v2/part/${partId}?`
                        console.log("PartUpdateList", PartUpdateList)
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
                            console.log("FFFFFFFFFFFFFf ",body)
                        })
                    }
                }
                // var PartUpdateList = `http://${ip}/api/v1/part/${partsId}?`
                // console.log("PartUpdateList", PartUpdateList)
                // request({
                //     url: PartUpdateList,
                //     method: "PUT",
                //     json: true,
                //     body: formdata,
                //     headers: {
                //         Authorization: 'Basic ' + auth,
                //         'Content-Type': 'application/json'
                //     }
                // }, function (error, response, body) {
                // })
            }
        }
        catch (err) {
            console.log(err)
        }
    })
}
batches()