var request = require('request');

module.exports = {
    init: init
}
// **PMCHECKLIST TASK STATUS UPDATE**
var login = "tsingh@newlywedsfoods.com"
// var login = "veeralakshmanan@daacoworks.com"
var password = "nwfoods123"
var ip = "165.232.181.85"

function init() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getpmcheckList = "http://" + ip + "/api/v2/PMTask/?";
    // var updatepmtaskstatus = "http://" + ip + "/api/v2/PMTask";

    request({
        url: getpmcheckList,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        var AllData = body.result
        // console.log("PM_Datas",AllData)
        console.log("PM_Datas_Counts",AllData.length)
            for (var pmData = 0; pmData < AllData.length; pmData++) {
                var _id = AllData[pmData]._id
                console.log("_id",_id)
                console.log("all data ",AllData[pmData])
                var pmid = AllData[pmData].pm_id
                console.log("pmID",pmid)
                var formData = {
                    _id : _id,
                    pm_id : pmid,
                    facId : 1
                }
                    console.log("Formdata", formData)
                    var PMurl = `http://${ip}/api/v2/PMTask/${_id}`;
                    console.log("PMurl", PMurl)
                    request({
                        url: PMurl,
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
init()