var request = require('request');

module.exports = {
    Wrfacility: Wrfacility
}
// **WORK REQUEST STANUM  UPDATE**
var login = "sattar.abdus@fortum.com"
var password = "Fortum@123"
var ip = "165.232.181.85"
function Wrfacility() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var WrgetList = "http://" + ip + "/api/v2/workRequests/"
    request({
        url: WrgetList,
        method: "GET",
        json: true,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        var WrAllList = body
        var wrStatusNumMap = {}
        for (let WrIndex = 0; WrIndex < WrAllList.length; WrIndex++) {
            var WrId = WrAllList[WrIndex].id
            var statusList = WrAllList[WrIndex]["status"] != undefined ?WrAllList[WrIndex]["status"].toLowerCase()  : "" 
            wrStatusNumMap["open"] = 1
            wrStatusNumMap["approved"] = 2
            wrStatusNumMap["rejected"] = 3
            var status = (wrStatusNumMap[statusList])
            var formData = {
                staNum: status
            }
            console.log("formData", formData)
            // var WoUpdateList = `http://${ip}/api/v2/workOrders/${WoId}`;
            var WrUpdateList = `http://${ip}/api/v3/workRequests/${WrId}`
            request({
                url: WrUpdateList,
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
Wrfacility()