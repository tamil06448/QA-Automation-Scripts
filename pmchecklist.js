                        // **PMCHECKLIST TASK STATUS UPDATE - Veeralakshmanan@daacoworks.com**
const schedule = require('node-schedule');
var request = require('request');

module.exports = {
    pmupdate: pmupdate
}
// const job = schedule.scheduleJob('1 1 1 * * 1',function(){
    const job = schedule.scheduleJob('1 1 13 * * 2',function(){
    pmupdate()
    console.log("Pmchecklist Task Updated Successfully")
})

var login = "veeralakshmanan@daacoworks.com"
var password = "123456"
var ip = "143.110.187.17"

function pmupdate() {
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
                    var morningTime = new Date().setHours(0, 0, 0, 0)
                    var formData = {}
                    // formData["action"] = "update"
                    formData["data"] = taskstatusobj
                    formData["assetId"] = assetIdpm
                    formData["taskIds"] = taskIdList
                    formData["day"] = Date.now()
                    formData["due"] = morningTime
                    formData["shiftName"] = shift
                    formData["by"] = 76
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
