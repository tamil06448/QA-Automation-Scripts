var request = require('request');

module.exports = {
    Assetfacility: Assetfacility
}
// **ASSET FACILITY UPDATE**
// var login = "Boopathiboo647@gmail.com"
var login = "daacoworks@gmail.com"
var password = "123456"
            //test resr api
var ip = "143.110.187.17:80"

function Assetfacility() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var AssetAllList = "http://" + ip + "/api/v1/assets/all";
    var getfacilityList = "http://" + ip + "/api/v1/facilities/";
    request({
        url: getfacilityList,
        method: "GET",
        json: true,
        // body: formData,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, body) {
        var facilityListData = body
        var facilityobj = {}
        for (var facilityIndex = 0; facilityIndex < facilityListData.length; facilityIndex++) {
            var facilityName = facilityListData[facilityIndex].name
            var facilityId = facilityListData[facilityIndex].facId
            facilityobj[facilityName] = facilityId
        }
        request({
            url: AssetAllList,
            method: "GET",
            json: true,
            // body: formData,
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (error, response, facilityListData) {
            var AssetListData = facilityListData.data
            for (let AssetIndex = 0; AssetIndex < AssetListData.length; AssetIndex++) {
                var Asset_id = AssetListData[AssetIndex].asset_id
                var AssetFacility = AssetListData[AssetIndex].facility
                var facId = (facilityobj[AssetFacility])
                var formData = {
                    facId: facId
                }
                var AssetUpdateList = "http://" + ip + "/api/v2/assets/" + Asset_id;
                request({
                    url: AssetUpdateList,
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
        })

    })

}
Assetfacility()