var request = require('request');

module.exports = {
    Wofacility: Wofacility
}
// **WORK ORDER FACILITY UPDATE**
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
        var categroyNumMap = {}
        for (let WOIndex = 0; WOIndex < WOAllList.length; WOIndex++) {
            var WoId = WOAllList[WOIndex].id
            var categoryList = WOAllList[WOIndex]["category"] != undefined ?WOAllList[WOIndex]["category"].toLowerCase()  : "" 
            categroyNumMap["breakdown"] = 1
            categroyNumMap["preventive"] = 2
            categroyNumMap["inspection"] = 3
            categroyNumMap["safety"] = 4
            categroyNumMap["measurement"] = 5
            categroyNumMap["service request"] = 6
            var category = (categroyNumMap[categoryList])
            var formData = {
                catNum: category
            }
            console.log("formData", formData)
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