// **PMCHECKLIST TASK STATUS UPDATE - Veeralakshmanan@daacoworks.com**
const schedule = require('node-schedule');
var request = require('request');

module.exports = {
    pmupdate: pmupdate
}

// var login = "colline.wandera@abacuspharma.com"
var login = "veeralakshmanan@daacoworks.com"
var password = "123456"
var ip = "143.110.187.17"

function pmupdate() {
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
        var pmlist = body.result
        // console.log("PM_Datas",pmData)
        console.log("PM_Datas_Counts",pmlist.length)
            for (var pmData = 0; pmData < pmData.length; pmData++) {
                var id = pmlist[pmData]._id
                console.log("pmID",id)
                var id = pmlist[pmData].pm_id
                console.log("pmID",id)
                    var formData = {
                        _id : _id,
                        pm_id : id,
                        facId : 1
                    }
                    console.log("Formdata", formData)
                    // var updatepm = `http://${ip}/api/v2/PMTask/${id}`;
                    // console.log("updatepm", updatepm)
                    request({
                        url: updatepm,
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
pmupdate()