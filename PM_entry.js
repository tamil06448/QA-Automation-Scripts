var request = require('request');

module.exports = {
    init: init
}
// **PMCHECKLIST TASK STATUS UPDATE**
var login = "Boopathiboo647@gmail.com"
var password = "989493"
var ip = "143.110.187.17"

function init() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getpmcheckList = "http://" + ip + "/api/v2/PMTask/?";
    var updatepmtaskstatus = "http://" + ip + "/api/v2/PMTaskStatus";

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
        var result = body.result
        var sss = body.assetId
        console.log("Body", sss)
        // console.log("Body",body)
        var dailyPMList = []
        result.forEach(ele => {
            if (ele.frequency == "Daily") {
                dailyPMList.push(ele)
            }
        });

        dailyPMList.forEach(pmData => {
            var assetIdList = pmData.assetIds
            var taskIdList = pmData.taskIds
            assetIdList.forEach(assetIdpm => {
                var shiftList = pmData.shifts.split(",").filter(e => e)
                var taskstatusobj = {} 
                taskIdList.forEach(taskIdpm => {   
                        var status = {}
                        status["status"] = "ok"
                        status["value"] = 110
                        status["time"] = Date.now()
                        taskstatusobj[taskIdpm] = status

                })
                shiftList.forEach(shift => {

                    // dataList = []
                    // var taskstatusobj = {}
                    // taskstatusobj[taskIdpm] = status
                    // var status = {}
                    // status["status"] = "ok"
                    // status["value"] = 110
                    // status["time"] = Date.now
                   
                    // var time = {}
                    // time["field"] = "time"
                    // time["value"] = Date.now()
                    // time["aId"] = assetIdpm
                    // time["tId"] = taskIdpm
                    // dataList.push(status)
                    // dataList.push(time)

                    var morningTime = new Date().setHours(0, 0, 0, 0)
                    var formData = {}
                    // formData["action"] = "update"
                    formData["data"] = taskstatusobj
                    formData["assetId"] = assetIdpm
                    formData["taskIds"] = taskIdList
                    formData["day"] = Date.now()
                    formData["due"] = morningTime
                    formData["shiftName"] = shift
                    formData["by"] = 230
                    formData["pmId"] = pmData._id

                    console.log("Formdata", formData)
                    // console.log("dailyPMList", dailyPMList)
                    request({
                        url: updatepmtaskstatus,
                        method: "POST",
                        json: true,
                        body: formData,
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {
                
                    })
                })
            })
        })
    })
}
init()