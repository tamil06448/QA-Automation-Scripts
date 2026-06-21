var request = require('request');

module.exports = {
    init: init
}
// **PMCHECKLIST TASK STATUS UPDATE**
var login = "colline.wandera@abacuspharma.com"
var password = "abacus123"
var ip = "165.232.181.85"

function init() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getpmcheckList = "http://" + ip + "/api/v2/PMTask/?";
    var updatepmtaskstatus = "http://" + ip + "/api/v2/PMTask";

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
        console.log("PM_Datas",AllData)
            for (var pmData = 0; pmData < AllData.length; pmData++) {
                var sup = AllData[pmData].sIds
                console.log("supervisor_Id", sup)
                var id = AllData[pmData].pm_id
                console.log("pmID",id)

                    var formData = {
                        pm_id : id,
                        sIds : "21,"
                    }
                    console.log("Formdata", formData)
                    var PMurl = `http://${ip}/api/v2/PMTask/${id}`;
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