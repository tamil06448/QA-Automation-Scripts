var request = require('request');

module.exports = {
    init: init
}
function init() {
    console.log("stated")
    var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
    var ip = "143.110.187.17"
    // var url = "http://" + ip + "/api/v2/assets?info=basic";
    var url = "http://" + ip + "/api/v1/assets/all";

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
        console.log("body", body);
        var assetList = body.data
        console.log("data", body.data);
        for (let i = 0; i < assetList.length; i++) {
            const element = assetList[i];
            let Fac = "Unit-4";
            if (Fac == element.facility) {
                var empty = []
                element[empty]
                let R = "Conveyor -MPPL/CY";
                var string = element.name;
                // console.log("test 11....................",string.includes("Conveyor -MPPL/CY"))
                // console.log("test 11....................",string)
                // console.log("test 22......................",element.name.includes("Cotton Box Sealing Machine-MPPL"))
                // console.log("test 22......................",element.name)
                if (element.name.includes("Conveyor -MPPL/CY")) {
                    console.log("Conveyor", element.name);
                    console.log("Conveyor", element.facility);
                    let myString = "Unit-4";
                    let first = myString.charAt(0);
                    let lastCharIndex = myString.length - 1;
                    let last = myString.charAt(lastCharIndex);
                    // let result = `First: ${first} - Last: ${last}`;
                    let result = `${first}${last}`;
                    const LastDigit = string => +(string + '').slice(-2);
                    console.log(LastDigit(element.name))
                    var asset = element.name
                    var newqr = result + "-" + asset;
                    console.log("newqr", newqr);

                } else if (element.name.includes("Cotton Box Sealing Machine-MPPL")) {
                    // console.log("name", element.name);
                    // console.log("facility", element.facility);
                    let myString = "Unit-4";
                    let first = myString.charAt(0);
                    let lastCharIndex = myString.length - 1;
                    let last = myString.charAt(lastCharIndex);
                    // let result = `First: ${first} - Last: ${last}`;
                    let result = `${first}${last}`;
                    var CBSM = ('Cotton Box Sealing Machine-MPPL'.split(' ').map(word => word[0]).join(''));
                    console.log(CBSM)
                    var Mydata = element.name
                    var AAA = Mydata.split('-')
                    var BBB = AAA.length - 1;
                    var CCC = Mydata.charAt(AAA)
                            var mmm = "Cotton Box-Sealing Machine-MPPL-05"
                            var frgr = mmm.split("-")
                            var vdv = frgr.length - 1;
                            var fb = frgr[vdv]
                            console.log("rrfr", fb);
                            console.log("Hello World", frgr);
                    var asset = element.name
                    var newqr = result + "-" + CBSM + "-" + CCC;
                    console.log("newqr", newqr);
                }

                var formData = {
                    qr: newqr
                }
                //   var auth = Buffer.from(sessionData.userName + ':' + sessionData.password).toString('base64');

                // var url = "http://" + ip + "/api/v2/assets/" + element.asset_id;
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

                })
            }
        }
    })
}
init()
