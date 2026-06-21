var schedule = require('node-schedule');
var request = require('request');

module.exports = {
    init: init
}
// **SUBMITTED WORKORDER**
var login = "Boopathiboo647@gmail.com"
var password = "989493"
var ip = "165.232.181.85"

// function init() {
//     var auth = Buffer.from(login + ':' + password).toString('base64');
//     var woUrl = "http://" + ip + "/api/v2/workOrders/?st=1690828200000&et=1701072002000";

//     request({
//         url: woUrl,
//         method: "GET",
//         json: true,
//         // body: formData,
//         headers: {
//             Authorization: 'Basic ' + auth,
//             'Content-Type': 'application/json'
//         }
//     }, function (error, response, body) {
//         // console.log("body", body);
//         try {
//             console.log("body", body.length);
//             var min = 1
//             var max = 8
//             for (var i = 0; i < body.length; i++) {
//                 // if(id == 260) {
//                 if (true) {
//                     var crt = body[i]['crt']
//                     var hour = (Math.random() * (max - min) + min).toFixed(0);
//                     var End = (crt + (hour * 60 * 60 * 1000))
//                     var DowntimeInMillisec = End - body[i].crt
//                     var DowntimeInSeconds = DowntimeInMillisec / 1000
//                     var DowntimeInMin = DowntimeInSeconds / 60
//                     // console.log("DowntimeInMin", DowntimeInMin)
//                     // body[i]["endTime"] = DowntimeInMin

//                     var WoId = body[i].id
//                     var tasksData = body[i].tasks
//                     var assetsIdList = Object.keys(tasksData)
//                     //var assetId = body[i].assets
//                     for (var aId = 0; aId < assetsIdList.length; aId++) {
//                         var assetId = assetsIdList[aId]
//                         var taskList = tasksData[assetId]
//                         for (var tId = 0; tId < taskList.length; tId++) {
//                             var tasksID = taskList[tId]
//                             if (true) {
//                                 var status = ['st', 'nok', 'ok', 'hold']
//                                 for (let count = 0; count < status.length; count++) {
//                                     var object = {
//                                         'field': status[count],
//                                         'value': Date.now(),
//                                         'aId': assetId,
//                                         'tId': tasksID,
//                                     }
//                                     var statusObject = {
//                                         'field': 'status',
//                                         'value': status[count],
//                                         'aId': assetId,
//                                         'tId': tasksID,
//                                     }
//                                     var byFieldUpdate = {
//                                         'field': 'by',
//                                         'value': Number(4),
//                                         'aId': assetId,
//                                         'tId': tasksID,
//                                     }

//                                     var formData1 = {
//                                         "action": "update",
//                                         "woId": WoId,
//                                         data: status[count] == 'st' ? [object, statusObject, byFieldUpdate] : [object, statusObject]
//                                     }
//                                 }
//                             }
//                         }
//                     }
//                     // console.log("formdata1", formData1)

//                     var userIdObj = {};
//                     var assetsObj = {};
//                     var partsObj = {};
//                     for (var usrId = 0; usrId < 2; usrId++) {
//                         let woAstId = body[i].assets
//                         let astId = woAstId.split(",").filter(e => e).map(Number);
//                         for (var assets = 0; assets < astId.length; assets++) {
//                             for (var parts = 0; parts < 3; parts++) {
//                                 var partsData = {}
//                                 for (var partsCount = 0; partsCount < 2; partsCount++) {
//                                     var Parts_json = {}
//                                     Parts_json['qty'] = partsCount + 1;
//                                     Parts_json['tc'] = partsCount + 5;
//                                     partsData[partsCount] = Parts_json
//                                 }
//                                 partsObj["10"] = Parts_json
//                             }
//                             assetsObj[astId[assets]] = partsObj
//                         }
//                         userIdObj["237"] = assetsObj
//                     }
//                     var hours = {};
//                     var hoursObj = {};
//                     for (var uId = 0; uId < 2; uId++) {
//                         let wId = body[i].assets
//                         let woData = wId.split(",").filter(e => e).map(Number);
//                         for (var ass = 0; ass < woData.length; ass++) {
//                             var hoursSpent = {};
//                             var Times = 80
//                             hoursSpent = Times
//                             hoursObj[woData[ass]] = Times
//                         }
//                     }
//                     // json_1 = json_2
//                     // hours["85"] = json_1
//                     hours["237"] = hoursObj


//                     var comment = {};
//                     for (var cc = 0; cc < 1; cc++) {
//                         let woidAsset = body[i].assets
//                         let woidData = woidAsset.split(",").filter(e => e).map(Number);
//                         for (var Asset = 0; Asset < woidData.length; Asset++) {
//                             var high = ["MM|work completed|15-08-2023 16:30"]
//                             comment[woidData[Asset]] = high
//                         }
//                     }
//                     // console.log("Tasks", task)
//                     console.log("Parts", userIdObj)
//                     console.log("C.C", comment)
//                     console.log("Hours", hours)

//                     var formData = {
//                         managerEmailId: [],
//                         status: 'Submitted',
//                         endTime: End,
//                         downTime: DowntimeInMin,
//                         parts: userIdObj,
//                         hours: hours,
//                         cc: comment,
//                         erId: "237,"

//                     }
//                     var auth = Buffer.from("Boopathiboo647@gmail.com" + ':' + "989493").toString('base64');
//                     var ip = "165.232.181.85"
//                     var workOrderUrl = `http://${ip}/api/v2/workOrders/${WoId}`;
//                     var taskStatusurl = "http://" + ip + "/api/v3/workOrders/" + WoId + "/tasksDetails/"
//                     request({
//                         url: taskStatusurl,
//                         method: "PUT",
//                         json: true,
//                         body: formData1,
//                         headers: {
//                             Authorization: 'Basic ' + auth,
//                             'Content-Type': 'application/json'
//                         }
//                     }, function (error, response, body) {

//                     })
//                     request({
//                         url: workOrderUrl,
//                         method: "PUT",
//                         json: true,
//                         body: formData,
//                         headers: {
//                             Authorization: 'Basic ' + auth,
//                             'Content-Type': 'application/json'
//                         }
//                     }, function (error, response, body) {

//                     })
//                 }
//             }
//         } catch (err) {
//             console.log("error ", err)
//         }
//     })
// }

// **COMPLETED WORKORDER**
var login = "Boopathiboo647@gmail.com"
var password = "989493"
var ip = "165.232.181.85"
function init() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var woUrl = "http://" + ip + "/api/v2/workOrders/?st=1690828200000&et=1701072002000";

    request({
        url: woUrl,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        console.log("body", body.length);
        var min = 1
        var max = 8
        for (var i = 0; i < body.length; i++) {
            var id = body[i].id
            // if(id == 212) {
            if (true) {
                console.log("GGGGGGGGGGGGGGGGGGGGGGGGg ", id)
                var crt = body[i]['crt']
                var hour = (Math.random() * (max - min) + min).toFixed(0);
                var End = (body[i].crt + (hour * 60 * 60 * 1000))
                var DowntimeInMillisec = End - body[i].crt
                var DowntimeInSeconds = DowntimeInMillisec / 1000
                var DowntimeInMin = DowntimeInSeconds / 60

                var formData = {
                    managerEmailId: [],
                    status: 'Completed',
                    cmpl: Date.now(),
                    sId: "230,"
                }

                var auth = Buffer.from("Boopathiboo647@gmail.com" + ':' + "989493").toString('base64');
                var ip = "165.232.181.85"
                var WOurl = `http://${ip}/api/v2/workOrders/${id}`;
                // console.log("url", url)
                request({
                    url: WOurl,
                    method: "PUT",
                    json: true,
                    body: formData,
                    headers: {
                        Authorization: 'Basic ' + auth,
                        'Content-Type': 'application/json'
                    }
                }, function (error, response, body) {
                    // console.log("error", error);
                    // console.log("response", response);
                    console.log("body", body.length);
                })
            }
        // }
    }
    })
}
init()