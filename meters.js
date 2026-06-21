                                    // ** METERS UPDATE - Veeralakshmanan@daacoworks.com**
const schedule = require('node-schedule');
var request = require('request');

module.exports = {
    meterupdate: meterupdate
}
const job = schedule.scheduleJob('*/20 * * * * *',function(){
    meterupdate()
    console.log("Meters Updated Successfully")
})

var login = "veeralakshmanan@daacoworks.com"
var password = "123456"
var ip = "143.110.187.17:9092"

function meterupdate() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getmetersList = "http://" + ip + "/api/v3/meters/?";
    var postmetersList = "http://" + ip + "/api/v3/meters/readings";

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
        console.log("metersList", metersList)
        for (let meter = 0; meter < metersList.length; meter++) {
            var objectId = metersList[meter]._id
            var unit = metersList[meter].uc.split(",").filter(e => e)
            var type = metersList[meter].type
            for (let unitValue = 0; unitValue < unit.length; unitValue++) {
                var lastreadingUrl = `http://${ip}/api/v3/meters/${objectId}/readings/?limit=1&uc=${type},${unit[unitValue]}`
                var lastReading = await new Promise(function (resolve, reject) {
                    request({
                        url: lastreadingUrl,
                        method: "GET",
                        json: true,
                        body: {},
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {
                        resolve(body)

                    }
                    )
                })
                var minvalue = 10
                var maxvalue = 30
                var randomstring = (Math.random() * (maxvalue - minvalue) + minvalue).toFixed(0);
                var randomvalue = Number(randomstring);
                var getlastReading = lastReading.length > 0 ? lastReading[0].reading : 0
                console.log("getlastReading", getlastReading)
                console.log("randomvalue", randomvalue)
                var reading = randomvalue + getlastReading
                console.log("reading", reading)

                var form_data = {
                    uc: `${type},${unit[unitValue]}`,
                    reading: Number(reading),
                    time: Date.now(),
                    mtrId: objectId,
                    uId: 73
                }
                request({
                    url: postmetersList,
                    method: "POST",
                    json: true,
                    body: form_data,
                    headers: {
                        Authorization: 'Basic ' + auth,
                        'Content-Type': 'application/json'
                    }
                })
                console.log("asp", objectId, lastReading)
            }
        }
    })
}
