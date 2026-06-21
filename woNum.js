var request = require('request');
module.exports = {
    Wofacility: Wofacility
}
// **WORK ORDER STANUM UPDATE**
var login = "sattar.abdus@fortum.com"
var password = "Fortum@123"
var ip = "165.232.181.85"
function Wofacility() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var WogetList = "http://" + ip + "/api/v2/workOrders/?";
    request({
        url: WogetList,
        method: "GET",
        json: true,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        var WOAllList = body
        var woStatusNumMap = {}
        for (let WOIndex = 0; WOIndex < WOAllList.length; WOIndex++) {
            var WoId = WOAllList[WOIndex].id
            var statusList = WOAllList[WOIndex]["status"] != undefined ?WOAllList[WOIndex]["status"].toLowerCase()  : "" 
            woStatusNumMap["open"] = 21
            woStatusNumMap["in progress"] = 22
            woStatusNumMap["paused"] = 23
            woStatusNumMap["submitted"] = 24
            woStatusNumMap["completed"] = 25
            // woStatusNumMap["rejected"] = 26
            woStatusNumMap["acknowledged"] = 26
            // woStatusNumMap["rejected"] = 28
            var status = woStatusNumMap[statusList]
            var formData = {
                staNum : status
            }
            console.log("statusList",statusList.toLowerCase() )
            console.log("FormData",formData)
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
}
Wofacility()