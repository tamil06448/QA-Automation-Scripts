var request = require('request');
module.exports = {
    Wofacility: Wofacility
}
// **WORK ORDER FACILITY UPDATE**
var login = "daacoworks@gmail.com"
var password = "123456"
var ip = "165.232.181.85"
async function Wofacility() {
    var auth = Buffer.from(login + ':' + password).toString('base64');
    var WogetList = "http://" + ip + "/api/v2/workOrders/?";
    var getfacilityList = "http://" + ip + "/api/v1/facilities/";
    var AssetAllList = "http://" + ip + "/api/v1/assets/all";
    request({
        url: getfacilityList,
        method: "GET",
        json: true,
        headers: {
            Authorization: 'Basic ' + auth,
            'Content-Type': 'application/json'
        }
    }, function (error, response, facilityData) {
        var facilityListData = facilityData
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
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (error, response, body) {
            var assetList = body.data
            var assetIdToFacilityMap = {}
            for (var facilityIndex = 0; facilityIndex < assetList.length; facilityIndex++) {
                var asset_id = Number(assetList[facilityIndex].asset_id)
                var facilityId = assetList[facilityIndex].facId
                if (facilityId != undefined) {
                    assetIdToFacilityMap[asset_id] = {
                        facId: facilityId,
                        type: 'number'
                    }
                } else if (assetList[facilityIndex]['facility'] != undefined) {
                    assetIdToFacilityMap[asset_id] = {
                        facId: assetList[facilityIndex]['facility'],
                        type: 'string'
                    }
                } else {
                    assetIdToFacilityMap[asset_id] = {
                        facId: 0,
                        type: 'empty'
                    }
                }
            }
            request({
                url: WogetList,
                method: "GET",
                json: true,
                headers: {
                    Authorization: 'Basic ' + auth,
                    'Content-Type': 'application/json'
                }
            }, function (error, response, body) {
                var WOAllList = body
                for (let WOIndex = 0; WOIndex < WOAllList.length; WOIndex++) {
                    var facIdFromWO = WOAllList[WOIndex]['facId']
                    var WoId = WOAllList[WOIndex].id
                    if (facIdFromWO == undefined) {
                        var assets = WOAllList[WOIndex]['assets'].split(',').filter(e => e);
                        if (assets.length > 0) {
                            var assetId = String(assets[0])
                            if (assetIdToFacilityMap[assetId] != undefined) {
                                var facilitydataObj = assetIdToFacilityMap[assetId]
                                var facId = 0
                                if (facilitydataObj['type'] == 'number') {
                                    facId = facilitydataObj['facId']
                                } else {
                                    var facilityStr = facilityobj['facId']
                                    if (facilityobj[facilityStr] != undefined) {
                                        facId = facilityobj[facilityStr]
                                    }
                                }
                                var formData = {
                                    facId: facId
                                }
                                console.log("formData", formData)
                                var WoUpdateList = `http://${ip}/api/v2/workOrders/${WoId}`;
                                request({
                                    url: WoUpdateList,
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
                    }
                }
            })
        })
    })
}
Wofacility()