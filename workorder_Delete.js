var schedule = require('node-schedule');
var request = require('request');
var login = "admin@cloverleafglobal.in"
var password = "123456"
// var ip = "165.232.181.85"
function init() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var woUrl = "https://cloverleaf-api.prismworks.io/api/v1/workOrders/";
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
        for (var i = 0; i < body.length; i++) {
            var id = body[i].id
            // if (id == 360) {
                if (true) {
                    console.log("Workorder_Id", id)

                    var auth = Buffer.from("admin@cloverleafglobal.in" + ':' + "123456").toString('base64');
                    var ip = "165.232.181.85"
                    var WOurl = `https://cloverleaf-api.prismworks.io/api/v1/workOrder/${id}`;
                    request({
                        url: WOurl,
                        method: "DELETE",
                        json: true,
                        // body: formData,
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {
                        console.log("body", body.length);
                        console.log("error", error);
                    })
                }
            // }
        }
    })
}
init()
