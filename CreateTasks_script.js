var request = require('request');

module.exports = {
    init: init
}
function init() {
    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
    var ip = "143.110.187.17"
    // var url = "http://" + ip + "/api/v1/taskList"
    var url = "http://" + ip + "/api/v3/tasks?info==all"
    request({
        url: url,
        method: "GET",
        json: true,
        //   body: formData,
        headers: {
            authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        //   console.log("err  ",error)
        //   console.log("response  ",response)
        // console.log("body", body)
        var a = {}
        var b = {}
        // var task = {
        //     "cId": 73,
        //     "woId": body.id,
        // }
        var Key = Object.keys(body)
        console.log("Keyss", Key)
        for (var k = 0; k < body.length; k++) {
            var task = {
                "cId": 73,
                "woId": body.id,
            }
            for (var AssetId = 0; AssetId < 2; AssetId++) {
                var ts = body.woId
                console.log("!!!", ts)
                // var tasksID = body[i].tasks
                for (var tasksID = 0; tasksID < 2; tasksID++) {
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
                            console.log("!!!", s1)
                            console.log("****", task_json)
                        }
                        Obb[M] = task_json
                    }
                    b[AssetId] = task_json
                }
                a[tasksID] = b
            }
        }
        task["tasks"] = a
        console.log("#####", task)

    })

}
init()