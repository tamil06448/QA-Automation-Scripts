var request = require('request');

module.exports = {
    Wofacility: Wofacility
}
// **WORK ORDER FACILITY UPDATE**
var login = "sattar.abdus@fortum.com"
var password = "Fortum@123"
var ip = "143.110.187.17:80"
function Wofacility() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var WogetList = "http://" + ip + "/api/v2/workOrders/?";
    // var WogetList = "http://" + ip + "/api/v2/workOrders/?st=1676917800000&et=1677148277000";
    var getfacilityList = "http://" + ip + "/api/v1/facilities/";
    request({
        url: getfacilityList,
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
        request({
            url: WogetList,
            method: "GET",
            json: true,
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (error, response, facilityListData) {
            var WOAllList = facilityListData
            for (let WOIndex = 0; WOIndex < WOAllList.length; WOIndex++) {
                var WoId = WOAllList[WOIndex].id
                var WoFacility = WOAllList[WOIndex].facility
                var facId = (facilityobj[WoFacility])
                var formData = {
                    facId: facId
                }
                var WoUpdateList = `http://${ip}/api/v2/workOrders/${WoId}`;
                request({
                    url: WoUpdateList,
                    method: "PUT",
                    json: true,
                    body: formData,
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
Wofacility()