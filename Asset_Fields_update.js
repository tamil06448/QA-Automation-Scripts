var request = require('request');
module.exports = {
    init: init
}
function init() {
    console.log("stated")
    var auth = Buffer.from("venkatapathi@microplasticsindia.com" + ':' + "123456").toString('base64');
    // var auth = Buffer.from("daacoworks@gmail.com" + ':' + "123456").toString('base64');
    var ip = "165.232.181.85"
    var getpmcheckList = "http://" + ip + "/api/v2/PMTask/?";
    // var getAssetData = "http://" + ip + "/api/v1/assets/all";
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
        var AllData = body.result
        console.log("PM_Datas",AllData)
        console.log("PM_Counts",AllData.length)
        for (let i = 0; i < AllData.length; i++) {
            const element = AllData[i];
            // console.log(`Processing element ${i}:`, element);
            let Fac = element.facility;
            // console.log(`Facility of element ${i}:`, Fac);

            if (Fac && Fac.toLowerCase() === "unit-4,") {
                // console.log("###########", element.assetIds);
                var AssetIdlist = element?.assetIds? element.assetIds:[]
                console.log("AssetIdlist", AssetIdlist);
                
                for (let j = 0; j < AssetIdlist.length; j++) {
                    const asset_id = AssetIdlist[j];
                    var formData = {
                        pm_Ids: [1]
                    };
                    console.log("Formdata", formData);
                    var updateUrl = `http://${ip}/api/v2/assets/${asset_id}`;
                    console.log("updateUrl", updateUrl);
                    request({
                        url: updateUrl,
                        method: "PUT",
                        json: true,
                        body: formData,
                        headers: {
                            Authorization: 'Basic ' + auth,
                            'Content-Type': 'application/json'
                        }
                    }, function (error, response, body) {
                        if (error) {
                            console.error(`Error updating asset ${AssetIdlist}:`, error);
                            return;
                        }
                        console.log(`Successfully updated asset ${AssetIdlist}`);
                    });
                }
            } else {
                // If facility does not match 'Unit-4', log that information
                console.log(`Element ${i} does not match 'Unit-4':`, Fac);
            }
        }
    })
}
init()
