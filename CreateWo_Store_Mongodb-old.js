
var schedule = require('node-schedule');
var request = require('request');
var ObjectId = require('mongodb').ObjectId;

module.exports = {
  init: init
}

// **CREATE WORKORDER**
var login = "veeralakshmanan@daacoworks.com";
var password = "123456";
var ip = "165.232.181.85";

function init() {
  var auth = Buffer.from(login + ':' + password).toString('base64');
  const assetId = 101
  const document = {
    "_id": new ObjectId(),
    indTasks: {},
    tasksGrp: {},
    customTasks: {
      "101": {
        "172": {
          fId: "General Work Permit.docx",
          JSONfId: "General Work Permit.json",
          fileName: "General Work Permit.docx",
          tElig: [0, 1],
          id: 172
        }
      }
    },
    tasks: {
      "101": [172]
    },
    taskInfo: {
      "101": {
        aprIds: {
          group: {},
          customTask: {
            "172": []
          }
        },
        tasks: [
          {
            gr: 2,
            id: 172
          }
        ],
        order: false
      }
    },
    mIdx: 2405,
    status: "Open",
    managerEmailId: ["veeralakshmanan@daacoworks.com"],
    bom: {},
    bomIds: ",",
    parts: {},
    partIds: ",",
    facility: "Primary-Facility-1",
    estHrs: 61,
    tagId: ",",
    subject: "Script-Demo-wo-1",
    loc: "gate 2",
    priority: "Low",
    priNum: 1,
    assets: `${assetId},`,
    erId: "111,",
    sId: "76,",
    manCount: 1,
    erCount: 1,
    due: Date.now(),
    tRep: {},
    hours: {},
    category: "Inspection",
    catNum: 3,
    erName: "EE",
    sIdName: "veera",
    bdCode: "",
    preApp: ",",
    postApp: ",",
    scId: 0,
    facId: 3,
    crt: Date.now(),
    photos: {
      before: [
        {
          name: "bird-thumbnail - 2.jpg",
          id: "bird-thumbnail - 2.jpg",
          t: 1
        }
      ],
      after: []
    },
    notes: [],
    startDate: Date.now(),
    bdFlag: false,
    cId: 73,
    uId: 76,
    schedule: "once",
    staNum: 21,
    own: "76,111,",
    id: 5053
  };

  var formData_1 = document;
  var wo_postUrl = `http://${ip}/api/v3/workOrders`;
  console.log("Posting work order to URL:", wo_postUrl);

  request({
    url: wo_postUrl,
    method: "POST",
    json: true,
    body: formData_1,
    headers: {
      Authorization: 'Basic ' + auth,
      'Content-Type': 'application/json'
    }
  }, function (postError, postResponse, postBody) {
    console.log("postBody", postBody)
    if (postError) {
      console.error('Error posting work order:', postError);
      return;
    }
    // if (!postBody || !postBody.woId) {
    //     console.error('Invalid response from work order post:', postBody);
    //     return;
    // }

    var woId = postBody.woId;
    console.log('Work order created with woId:', woId);

    var customDocs_get = `http://${ip}/api/v1/CustomTask/Details/172`;
    request({
      url: customDocs_get,
      method: "GET",
      json: true,
      headers: {
        Authorization: 'Basic ' + auth,
        'Content-Type': 'application/json'
      }
    }, function (customError, customResponse, customBody) {
      if (customError) {
        console.error('Error fetching custom task:', customError);
        return;
      }

      if (!customBody && !customBody.id) {
        console.error('No custom task found in the response:', customBody);
        return;
      }
      console.log("customBody", customBody)
      const arr = customBody.fileName?.split(".");
      const fileKey = `${arr[0]}.json`

      const jsonData = customBody.data;
      // console.log('Custom task fetched with ID:', customDocs_id);

      var formdata_2 = {
        bucketName: `${woId}/${assetId}`,
        fileKey: fileKey,
        fileJSON: jsonData
      };

      var doc_postUrl = `http://${ip}/api/v1/CustomTask/FileJSON`;
      request({
        url: doc_postUrl,
        method: "POST",
        json: true,
        body: formdata_2,
        headers: {
          Authorization: 'Basic ' + auth,
          'Content-Type': 'application/json'
        }
      }, function (postCustomError, postCustomResponse, postCustomBody) {
        if (postCustomError) {
          console.error('Error posting custom task file JSON:', postCustomError);
          return;
        }
        console.log('Custom task file JSON posted successfully:', postCustomBody);
      });
    });
  });
}

init();

