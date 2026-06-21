// ** NODE SCHEDULE WO,METERS,PMCHECKLIST UPDATE - Veeralakshmanan@daacoworks.com**
const schedule = require('node-schedule');
var request = require('request');
var login = "Veeralakshmanan@daacoworks.com"
var password = "123456"
var ip = "165.232.181.85"

const job = schedule.scheduleJob('*/20 * * * * *', async function () {
    // const job = schedule.scheduleJob('1 1 1 * * 1',async function(){
    await WorkorderUpdate()
    await meterUpdate()
    await pmUpdate()

    console.log('Schedule Workorders,meters,pmchecklist Updated Successfully');
});
// **SUBMITTED & COMPLETE WORKORDER**
async function WorkorderUpdate() {
    // console.log("body");
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var WoGetList = "http://" + ip + "/api/v2/workOrders/?st=1677609000000&et=1682409403000";

    request({
        url: WoGetList,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, async function (error, response, body) {
        try {
            // console.log("Submite Wororder", body.length);
            var min = 1
            var max = 8

            //Submite
            for (var i = 0; i < body.length; i++) {
                var id = body[i].id
                // if(id == 2510) {
                if (true) {
                    // Downtime storing
                    var crt = body[i]['crt']
                    var hour = (Math.random() * (max - min) + min).toFixed(0);
                    var End = (crt + (hour * 60 * 60 * 1000))
                    var DowntimeInMillisec = End - body[i].crt
                    var DowntimeInSeconds = DowntimeInMillisec / 1000
                    var DowntimeInMin = DowntimeInSeconds / 60

                    // Task Updating
                    var WoId = body[i].id
                    var tasksData = body[i].tasks
                    if (tasksData) {
                        var assetsIdList = Object.keys(tasksData)
                        for (var aId = 0; aId < assetsIdList.length; aId++) {
                            var assetId = assetsIdList[aId]
                            var taskList = tasksData[assetId]
                            for (var tId = 0; tId < taskList.length; tId++) {
                                var tasksID = taskList[tId]
                                if (true) {
                                    var status = ['nok', 'ok', 'hold']
                                    for (let count = 0; count < status.length; count++) {
                                        var object = {
                                            'field': "st",
                                            'value': Date.now(),
                                            'aId': assetId,
                                            'tId': tasksID,
                                        }
                                        var statusObject = {
                                            'field': 'status',
                                            'value': status[count],
                                            'aId': assetId,
                                            'tId': tasksID,
                                        }
                                        var byFieldUpdate = {
                                            'field': 'by',
                                            'value': Number(4),
                                            'aId': assetId,
                                            'tId': tasksID,
                                        }

                                        var formData1 = {
                                            "action": "update",
                                            "woId": WoId,
                                            data: status[count] == 'st' ? [object, statusObject, byFieldUpdate] : [object, statusObject]
                                        }
                                    }
                                }
                            }
                        }
                    }
                    // Parts Updating
                    var userIdObj = {};
                    var assetsObj = {};
                    var partsObj = {};
                    for (var usrId = 0; usrId < 2; usrId++) {
                        let woAstId = body[i].assets
                        let astId = woAstId != undefined ? woAstId.split(",").filter(e => e).map(Number) : [];
                        for (var assets = 0; assets < astId.length; assets++) {
                            for (var parts = 0; parts < 3; parts++) {
                                var partsData = {}
                                for (var partsCount = 0; partsCount < 2; partsCount++) {
                                    var Parts_json = {}
                                    Parts_json['qty'] = partsCount + 1;
                                    Parts_json['tc'] = partsCount + 5;
                                    partsData[partsCount] = Parts_json
                                }
                                partsObj["29"] = Parts_json
                            }
                            assetsObj[astId[assets]] = partsObj
                        }
                        userIdObj["85"] = assetsObj
                    }
                    // Hours spent Updating
                    var hours = {};
                    var hoursObj = {};
                    for (var uId = 0; uId < 2; uId++) {
                        let wId = body[i].assets
                        let woData = wId != undefined ? wId.split(",").filter(e => e).map(Number) : [];
                        for (var ass = 0; ass < woData.length; ass++) {
                            var hoursSpent = {};
                            var Times = 80
                            hoursSpent = Times
                            hoursObj[woData[ass]] = Times
                        }
                    }
                    hours["85"] = hoursObj

                    // C.C Updating
                    var comment = {};
                    for (var cc = 0; cc < 1; cc++) {
                        let woidAsset = body[i].assets
                        let woidData = woidAsset != undefined ? woidAsset.split(",").filter(e => e).map(Number) : [];
                        for (var Asset = 0; Asset < woidData.length; Asset++) {
                            var high = ["MM|work completed|5-03-2023 16:30"]
                            comment[woidData[Asset]] = high
                        }
                    }
                    // console.log("formdata1", formData1)
                    // console.log("Parts", userIdObj)
                    // console.log("C.C", comment)
                    // console.log("Hours", hours)

                    var formData_sub = {
                        managerEmailId: [],
                        status: 'Submitted',
                        endTime: End,
                        downTime: DowntimeInMin,
                        parts: userIdObj,
                        hours: hours,
                        cc: comment,
                        erId: "76,"
                    }
                    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
                    var ip = "165.232.181.85"
                    var workOrderUpdate = `http://${ip}/api/v3/workOrders/${WoId}`;
                    var taskStatusUpdate = "http://" + ip + "/api/v3/workOrders/" + WoId + "/tasksDetails/"
                    request({
                        url: taskStatusUpdate,
                        method: "PUT",
                        json: true,
                        body: formData1,
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {

                    })
                    request({
                        url: workOrderUpdate,
                        method: "PUT",
                        json: true,
                        body: formData_sub,
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, async function (error, response, body) {
                        // console.log("Submite Body   ", body, response)
                    })
                }
            }
            //Complete
            for (var i = 0; i < body.length; i++) {
                var id = body[i].id
                // if(id == 212) {
                if (true) {
                    console.log("Complete Workorder id", id)
                    var formData = {
                        managerEmailId: [],
                        status: 'Completed',
                        cmpl: Date.now(),
                        sId: "230,"
                    }
                    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
                    var ip = "165.232.181.85"
                    var WoCompltUpdate = `http://${ip}/api/v2/workOrders/${id}`;
                    request({
                        url: WoCompltUpdate,
                        method: "PUT",
                        json: true,
                        body: formData,
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {
                        // console.log("body", body);
                    })
                }
                // }
            }
        } catch (err) {
            console.log("error ", err)
        }
    })
}

// ** METERS UPDATE**

async function meterUpdate() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var getmetersList = "http://" + ip + "/api/v3/meters/?";
    var postmetersList = "http://" + ip + "/api/v3/meters/readings";

    request({
        url: getmetersList,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, async function (error, response, body) {
        var metersList = body
        // console.log("metersList", metersList)
        for (let meter = 0; meter < metersList.length; meter++) {
            var objectId = metersList[meter]._id
            var mtr_id = metersList[meter].mtr_id
            var unit = metersList[meter].uc.split(",").filter(e => e)
            var type = metersList[meter].type
            for (let unitValue = 0; unitValue < unit.length; unitValue++) {
                var lastreadingUrl = `http://${ip}/api/v3/meters/${objectId}/readings/?limit=1&uc=${type},${unit[unitValue]}`
                var lastReading = await new Promise(function (resolve, reject) {
                    request({
                        url: lastreadingUrl,
                        method: "GET",
                        json: true,
                        body: {},
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {
                        resolve(body)

                    }
                    )
                })
                var minvalue = 10
                var maxvalue = 30
                var randomstring = (Math.random() * (maxvalue - minvalue) + minvalue).toFixed(0);
                var randomvalue = Number(randomstring);
                var getlastReading = lastReading.length > 0 ? lastReading[0].reading : 0
                var reading = randomvalue + getlastReading
                // console.log("reading", reading)

                var form_data = {
                    uc: `${type},${unit[unitValue]}`,
                    reading: Number(reading),
                    time: Date.now(),
                    mtrId: objectId,
                    uId: 73,
                    mtr_id: mtr_id
                }
                request({
                    url: postmetersList,
                    method: "POST",
                    json: true,
                    body: form_data,
                    headers: {
                        Authorization: 'Basic ' + auth,
                        'Content-Type': 'application/json'
                    }
                })
                console.log("asp", objectId, lastReading, form_data)
            }
        }
    })
}

// // **PMCHECKLIST TASK STATUS UPDATE**

async function pmUpdate() {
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
        var dailyPMList = []
        result.forEach(ele => {
            if (ele.frequency == "Daily") {
                dailyPMList.push(ele)
            }
        });

        dailyPMList.forEach(pmData => {
            var assetIdList = pmData.assetIds
            var taskIdList = pmData.taskIds
            var pm_id = pmData.pm_id
            assetIdList.forEach(assetIdpm => {
                var shiftList = pmData.shifts.split(",").filter(e => e)
                var taskstatusobj = {}
                taskIdList.forEach(taskIdpm => {
                    var status = {}
                    status["status"] = "ok"
                    status["value"] = 130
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
                    formData["pm_id"] = pm_id
                    console.log("Formdata", formData)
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
                        // console.log("Body",body)
                    })
                })
            })
        })
    })
}