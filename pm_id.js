var request = require('request');

module.exports = {
    pm_id: pm_id
}
// **METER READINGS MTR_ID UPDATE**
// var login = "Boopathiboo647@gmail.com"
var login = "veeralakshmanan@daacoworks.com"
var password = "123456"
var ip = "143.110.187.17:80"
function pm_id() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getpmtasksList = "http://" + ip + "/api/v2/PMTask/?";
    request({
        url: getpmtasksList,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, async function (error, response, body) {
        var pmtasksList = body.result
        console.log("pmtasksList", pmtasksList)
        var Pmobj = {}
        for (let pmData = 0; pmData < pmtasksList.length; pmData++) {
            var objectId = pmtasksList[pmData]._id
            var PmId = pmtasksList[pmData].pm_id
            Pmobj[objectId] = PmId
            console.log("Pmobj", Pmobj)
        }
        var getTasksStatusList = "http://" + ip + "/api/v2/PMTaskStatus/?";
        request({
            url: getTasksStatusList,
            method: "GET",
            json: true,
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (error, response, pmtasksList) {
            var TaskStatusList = pmtasksList
            console.log("TaskStatusList", TaskStatusList)
            for (let tasks = 0; tasks < TaskStatusList.length; tasks++) {
                var checklistId = TaskStatusList[tasks].pmId
                var pm_id = (Pmobj[checklistId])
                var formdata = {
                    pm_id: pm_id
                }
                console.log("formdata", formdata)
                var UpdateTaskStatus = "http://" + ip + "/api/v3/PMTaskStatus";
                request({
                    url: UpdateTaskStatus,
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
pm_id()