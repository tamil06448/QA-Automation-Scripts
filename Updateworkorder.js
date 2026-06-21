var uri;
var schedule = require('node-schedule');
var request = require('request');
var schedule_maintable = '0 0 */3 * * *';
var schedule_5min_table = '0 */5 * * * *';
var schedule_hourly_table = '0 0 */4 * * *';
var schedule_daiytable = '0 0 */4 * * *';

module.exports = {
    init: init
}
function init() {
    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
    var ip = "143.110.187.17"
    var url = "http://" + ip + "/api/v2/workOrders/?st=1670400803000&et=1670832803000";
    // var url = "http://" + ip + "/api/v2/workOrders/?st=" + 1656633600000 + "&et=" + 1657065600000;

    request({
        url: url,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        // console.log("body", body);
        try {
            console.log("body", body.length);
            var workOrderIdName = {};
            var min = 1
            var max = 8
            for (var i = 0; i < body.length; i++) {
                var id = body[i].id
                if (id == 1637) {
                    // if (true) {
                    console.log("id ^^^^^^^", id)
                    var crt = body[i]['crt']
                    var hour = (Math.random() * (max - min) + min).toFixed(0);
                    var End = (body[i].crt + (hour * 60 * 60 * 1000))
                    var DowntimeInMillisec = End - body[i].crt
                    var DowntimeInSeconds = DowntimeInMillisec / 1000
                    var DowntimeInMin = DowntimeInSeconds / 60
                    // console.log("DowntimeInMin", DowntimeInMin)
                    // body[i]["endTime"] = DowntimeInMin

                    var a = {}
                    var b = {}
                    var task = {
                        "cId": 73,
                        "woId": body[i].id,
                    }
                    var taskObj = body[i].tasks
                    var assetsIdList = Object.keys(taskObj)
                    for (var AssetId = 0; AssetId < assetsIdList.length; AssetId++) {
                        var ts = body[i].id
                        console.log("!!!", ts)
                        var tasksIDObj = Object.keys(assetsIdList[AssetId])
                        for (var tasksID = 0; tasksID < tasksIDObj.length; tasksID++) {
                            var Obb = {}
                            for (var M = 0; M < 1; M++) {
                                var s1 = ["ok", "nok", "hold"]
                                for (i = 0; i < s1.length; i++) {
                                    var task_json = {
                                        "by": 73,
                                        "st": Date.now(),
                                        "status": s1[i],
                                        [s1[i]]: Date.now(),
                                    }
                                    // console.log("!!!", s1)
                                    // console.log("****", task_json)
                                }
                                Obb[M] = task_json
                            }
                            b[tasksIDObj[tasksID]] = task_json
                        }
                        a[assetsIdList[AssetId]] = b
                    }
                    // }
                    task["tasks"] = a
                    console.log("#####", task)

                    var userIdObj = {};
                    var assetsObj = {};
                    var partsObj = {};
                    for (var uId = 0; uId < 2; uId++) {
                        let name = body[i].assets
                        let names = name.split(",").filter(e => e).map(Number);
                        for (var assets = 0; assets < names.length; assets++) {
                            var json_1 = {};
                            for (var parts = 0; parts < 3; parts++) {
                                var json_2 = {}
                                for (var p = 0; p < 2; p++) {
                                    var Parts_json = {}
                                    // Parts_json['partName'] = "Gear Tools";
                                    Parts_json['qty'] = p + 1;
                                    Parts_json['tc'] = p + 5;
                                    json_2[p] = Parts_json
                                }
                                // json_1[p] = json_2
                                partsObj["29"] = Parts_json
                                // console.log("json_2",json_2)
                            }
                            assetsObj[names[assets]] = partsObj
                        }
                        userIdObj["85"] = assetsObj
                    }
                    var hours = {};
                    var hours_1 = {};
                    for (var uId = 0; uId < 2; uId++) {
                        let name1 = body[i].assets
                        let namess = name1.split(",").filter(e => e).map(Number);
                        for (var ass = 0; ass < namess.length; ass++) {
                            var json_1 = {};
                            var json_2 = {};
                            var Times = 80
                            json_2 = Times
                            hours_1[namess[ass]] = Times
                        }
                    }
                    // json_1 = json_2
                    // hours["85"] = json_1
                    hours["85"] = hours_1
                    console.log("hours", hours)

                    var comment = {};
                    // var comment1 = {};
                    for (var cc = 0; cc < 1; cc++) {
                        let name2 = body[i].assets
                        let namesss = name2.split(",").filter(e => e).map(Number);
                        for (var Asset = 0; Asset < namesss.length; Asset++) {
                            var high = ["MM|work completed|15-11-2022 16:30"]
                            comment[namesss[Asset]] = high
                        }
                        // comment[cc] = comment1
                    }
                    console.log("cccccccc", comment)
                    console.log("parts", userIdObj)
                    var formData = {
                        managerEmailId: [],
                        status: 'Submitted',
                        endTime: End,
                        downTime: DowntimeInMin,
                        tasks: task,
                        parts: userIdObj,
                        // hours: {},
                        hours: hours,
                        cc: comment,
                        erId: "76,"

                    }
                    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
                    var ip = "143.110.187.17"
                    // var url = `http://${ip}/api/v2/workOrders/${id}`;
                    // console.log("id",id)
                    //  var url = `http://${ip}/api/v2/workOrders/${id}`;
                    // console.log("url ********************************* ", url)
                    request({
                        url: url,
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
                        // console.log("body", body.length);
                    })
                }
            }
        } catch (err) {
            console.log("error ", err)
        }
    })
}

// function init() {
//     var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
//     var ip = "143.110.187.17"
//     var url = "http://" + ip + "/api/v2/workOrders/?st=1667798267000&et=1668403067000";
//     // var url = "http://" + ip + "/api/v2/workOrders/?st=" + 1656633600000 + "&et=" + 1657065600000;

//     request({
//         url: url,
//         method: "GET",
//         json: true,
//         // body: formData,
//         headers: {
//             Authorization: 'Basic ' + auth,
//             'Content-Type': 'application/json'
//         }
//     }, function (error, response, body) {
//         console.log("body", body.length);
//         var workOrderIdName = {};
//         var min = 1
//         var max = 8
//         for (var i = 0; i < body.length; i++) {
//             var id = body[i].id
//             // if(id == 1215) {
//             if (true) {
//                 console.log("GGGGGGGGGGGGGGGGGGGGGGGGg ", id)
//                 var crt = body[i]['crt']
//                 var hour = (Math.random() * (max - min) + min).toFixed(0);
//                 var End = (body[i].crt + (hour * 60 * 60 * 1000))
//                 var DowntimeInMillisec = End - body[i].crt
//                 var DowntimeInSeconds = DowntimeInMillisec / 1000
//                 var DowntimeInMin = DowntimeInSeconds / 60

//                 // body[i]["endTime"] = End

//                 var formData = {
//                     managerEmailId: [],
//                     status: 'Completed',
//                     cmpl: Date.now(),
//                     sId: "76,"
//                 }
//                 var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');

//                 var ip = "143.110.187.17"
//                 var url = `http://${ip}/api/v2/workOrders/${id}`;
//                 // var url = `http://${ip}/api/v2/workOrders/${id}`;
//                 console.log("url", url)
//                 request({
//                     url: url,
//                     method: "PUT",
//                     json: true,
//                     body: formData,
//                     headers: {
//                         Authorization: 'Basic ' + auth,
//                         'Content-Type': 'application/json'
//                     }
//                 }, function (error, response, body) {
//                     // console.log("error", error);
//                     // console.log("response", response);
//                     console.log("body", body.length);
//                 })
//             }
//         // }
//     }
//     })
// }


// function upadteWorkOrder(workOrderIdName) {

//     console.log("upadteWorkOrder", workOrderIdName)
//     var woIds = Object.keys(workOrderIdName)
//     console.log(woIds.length)
//     var cncParts = [42, 43, 42]
//     var roboParts = [44, 45, 46, 44]
//     var pumpParts = [47, 48, 49, 47]
//     var part1;
//     var part2;
//     for (var i = 0; i < woIds.length; i++) {
//         // if(=="subject")
//         if (workOrderIdName[woIds[i]].startsWith('CNC')) {
//             var cncIndex = Math.floor((Math.random() * 2) + 1);
//             part1 = cncParts[cncIndex]
//             part2 = cncParts[cncIndex - 1]
//         } else if (workOrderIdName[woIds[i]].startsWith('Robot')) {
//             var robotIndex = Math.floor((Math.random() * 3) + 1);
//             part1 = roboParts[robotIndex]
//             part2 = roboParts[robotIndex - 1]
//         } else {
//             var pumpIndex = Math.floor((Math.random() * 3) + 1);
//             part1 = pumpParts[pumpIndex];
//             part2 = pumpParts[pumpIndex - 1]
//         }
//         console.log(part1)
//         console.log(part2)

//         var formData = {}
//         formData["submit"] = {
//             managerEmailId: [],
//             sId: [76],
//             parts: userIdObj,
//             // hours: '11:30',
//             hours: hours,
//             submitType: 'Update',
//             status: 'Completed',
//             faultCode: ''
//         };
//         console.log("formData", formData)
//         console.log("woIds[i]", woIds[i])
//         var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
//         var ip = "143.110.187.17"
//         var url = `http://${ip}/api/v2/workOrders/${woIds[i]}`;
//         // var url = `http://${ip}/api/v2/workOrders/${woIds[i]}`;
//         console.log("url", url)
//         request({
//             url: url,
//             method: "PUT",
//             json: true,
//             body: formData,
//             headers: {
//                 Authorization: 'Basic ' + auth,
//                 'Content-Type': 'application/json'
//             }
//         }, function (error, response, body) {
//             // console.log("error", error);
//             // console.log("response", response);
//             console.log("body", body.length);
//         })
//     }

// }
init()