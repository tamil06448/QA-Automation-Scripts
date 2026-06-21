var request = require('request');

module.exports = {
    Meter: Meter
}
// **METER READINGS MTR_ID UPDATE**
// var login = "Boopathiboo647@gmail.com"
var login = "veeralakshmanan@daacoworks.com"
var password = "123456"
var ip = "143.110.187.17:9092"
function Meter() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getmetersList = "http://" + ip + "/api/v3/meters/?";
    request({
        url: getmetersList,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, async function (error, response, body) {
        var metersList = body
        var meterobj = {}
        for (let meter = 0; meter < metersList.length; meter++) {
            var objectId = metersList[meter]._id
            var meterId = metersList[meter].mtr_id
            meterobj[objectId] = meterId
            var getReadingList = "http://" + ip + "/api/v3/meters/" + meterId + "/readings/";
            console.log("meterobj", meterobj)
        }
        request({
            url: getReadingList,
            method: "GET",
            json: true,
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (error, response, metersList) {
            var readingsList = metersList
            console.log("readingsList", readingsList)
            for (let reading = 0; reading < readingsList.length; reading++) {
                var MtrId = readingsList[reading].mtrId
                var mtr_id = (meterobj[MtrId])
                var formdata = {
                    mtr_id: mtr_id
                }
                console.log("formdata", formdata)
                var UpdateReading = "http://" + ip + "/api/v3/meters/" + meterId + "/readings";
                request({
                    url: UpdateReading,
                    method: "PUT",
                    json: true,
                    body: formdata,
                    headers: {
                        Authorization: 'Basic ' + auth,
                        'Content-Type': 'application/json'
                    }
                })
            }
        })
    })
}
Meter()