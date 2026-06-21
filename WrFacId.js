var request = require('request');

module.exports = {
    Wrfacility: Wrfacility
}
// **WORK REQUEST FACILITY UPDATE**
// var login = "Boopathiboo647@gmail.com"
var login = "sattar.abdus@fortum.com"
var password = "Fortum@123"
var ip = "143.110.187.17:80"
function Wrfacility() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var WrgetList = "http://" + ip + "/api/v2/workRequests/"
    var getfacility = "http://" + ip + "/api/v1/facilities/";
    request({
        url: getfacility,
        method: "GET",
        json: true,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        var facilityListData = body
        var facilityobj = {}
        for (var facilityIndex = 0; facilityIndex < facilityListData.length; facilityIndex++) {
            var facilityName = facilityListData[facilityIndex].name
            var facilityId = facilityListData[facilityIndex].facId
            facilityobj[facilityName] = facilityId
        }
        // console.log("facilityobj",facilityobj)
        request({
            url: WrgetList,
            method: "GET",
            json: true,
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (error, response, facilityListData) {
            var WrAllList = facilityListData
            for (var WrIndex = 0; WrIndex < WrAllList.length; WrIndex++) {
                var WrId = WrAllList[WrIndex].id
                var WRfacility = WrAllList[WrIndex].facility
                var facId = (facilityobj[WRfacility])
                var formdata = {
                    facId: facId
                }
                var WrUpdateList = `http://${ip}/api/v3/workRequests/${WrId}`
                request({
                    url: WrUpdateList,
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
        })
    })
}
Wrfacility()