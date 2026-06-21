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
    var url = "http://" + ip + "/api/v2/workOrders/?st=1667798267000&et=1668403067000";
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
            // var workOrderIdName = {};
            var min = 1
            var max = 8
            for (var i = 0; i < body.length; i++) {
                var id = body[i].id
                // if(id == 1215) {
                if (true) {
                    console.log("id ^^^^^^^", id)
                    var crt = body[i]['crt']
                    var hour = (Math.random() * (max - min) + min).toFixed(0);
                    var End = (body[i].crt + (hour * 60 * 60 * 1000))
                    var DowntimeInMillisec = End - body[i].crt
                    var DowntimeInSeconds = DowntimeInMillisec / 1000
                    var DowntimeInMin = DowntimeInSeconds / 60
                    // console.log("DowntimeInMin", DowntimeInMin)
                    // body[i]["endTime"] = End

                    var a = {}
                    var b = {}
                    var task = {
                        "cId": 73,
                        "woId": 231,
                    }
                    // var AssetId = body[i].assets
                    for (var AssetId = 0; AssetId < 1; AssetId++) {
                        // var tasksID = body[i].tasks
                        for (var tasksID = 0; tasksID < 1; tasksID++) {
                            var Obb = {}
                            for (var M = 0; M < 1; M++) {
                                var task_json = {
                                    "by": 73,
                                    "st": Date.now(),
                                    "status": "nok",
                                    "ok": Date.now(),
                                }
                                Obb[M] = task_json
                            }
                            a["3"] = task_json
                        }
                        b["100"] = a
                    }
                    task["tasks"] = b
                    console.log("####", task)

                    var userIdObj = {};
                    var assetsObj = {};
                    var partsObj = {};
                    for (var uId = 0; uId < 2; uId++) {
                        for (var assets = 0; assets < 2; assets++) {
                            var json_1 = {};
                            for (var parts = 0; parts < 3; parts++) {
                                var json_2 = {}
                                for (var p = 0; p < 2; p++) {
                                var Parts_json = {}
                                Parts_json['partName'] = "Gear Tools";
                                Parts_json['qty'] = p + 1;
                                Parts_json['tc'] = p + 5;
                                        json_2[p] = Parts_json
                                        }
                                        // json_1[p] = json_2
                                partsObj["29"] = Parts_json
                                // console.log("json_2",json_2)
                            }
                            assetsObj[id] = partsObj
                            console.log("1111111",assets)
                        }
                        userIdObj["85"] = assetsObj
                    }
                    var hours = {};
                    for (var uId = 0; uId < 2; uId++) {
                        var json_1 = {};
                        var json_2 = {};
                        var Times = {
                            "100":"50"
                        }
                        json_2 = Times
                    }
                    json_1 = json_2

                    hours[85] = json_1

                    var comment = {};
                    for (var cc = 0; cc < 2; cc++) {
                        var high = ["MM|work completed|02-11-2022 16:30"]
                        comment[cc] = high
                    }
                    console.log("parts", userIdObj)
                    var formData = {
                        managerEmailId: [],
                        status: 'Submitted',
                        endTime: End,
                        downTime: DowntimeInMin,
                        tasks : task,
                        parts: userIdObj,
                        // hours: {},
                        hours: hours,
                        cc: comment,
                        erId: "76,"

                    }
                    console.log("121212",formData)
                    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
                    var ip = "143.110.187.17"
                    // var url = `http://${ip}/api/v2/workOrders/${id}`;
                    // console.log("id",id)
                    // var url = `http://${ip}/api/v2/workOrders/${id}`;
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
                        console.log("body", body.length);
                    })
                }
            }
            // for ( var i = 0 ; i < body.length;i++) {
            //     // console.log("aaaa",body[i].assets)
            //     let name = body[i].assets
            //     let names = name.split(",").filter(e => e).map(Number);
            //     console.log("array ",names, " id ",body[i]['id'])
            //     for (let j = 0; j < names.length; j++) {
            //         console.log("indiviaal ",names[j])
            //     }
            // }
        } catch (err) {
            console.log("error ", err)
        }
    })
}
init()