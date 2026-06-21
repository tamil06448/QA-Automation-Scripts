// var schedule = require('node-schedule');
// var request = require('request');
// var ObjectId = require('mongodb').ObjectId;

// module.exports = {
//     init: init
// }

// // **CREATE WORKORDER**
// var login = "veeralakshmanan@daacoworks.com";
// var password = "123456";
// var ip = "165.232.181.85";

// function init() {
//     var auth = Buffer.from(login + ':' + password).toString('base64');
//     var woUrl = `http://${ip}/api/v2/workOrders/?`;

//     const document = {
//         "_id": new ObjectId(),
//         indTasks: {},
//         tasksGrp: {},
//         customTasks: {
//             "101": {
//                 "172": {
//                     fId: "General Work Permit.docx",
//                     JSONfId: "General Work Permit.json",
//                     fileName: "General Work Permit.docx",
//                     tElig: [0, 1],
//                     id: 172
//                 }
//             }
//         },
//         tasks: {
//             "101": [172]
//         },
//         taskInfo: {
//             "101": {
//                 aprIds: {
//                     group: {},
//                     customTask: {
//                         "172": []
//                     }
//                 },
//                 tasks: [
//                     {
//                         gr: 2,
//                         id: 172
//                     }
//                 ],
//                 order: false
//             }
//         },
//         mIdx: 2405,
//         status: "Open",
//         managerEmailId: ["veeralakshmanan@daacoworks.com"],
//         bom: {},
//         bomIds: ",",
//         parts: {},
//         partIds: ",",
//         facility: "Primary-Facility-1",
//         estHrs: 61,
//         tagId: ",",
//         subject: "Script-Demo-wo-1",
//         loc: "gate 2",
//         priority: "Low",
//         priNum: 1,
//         assets: "101,",
//         erId: "111,",
//         sId: "76,",
//         manCount: 1,
//         erCount: 1,
//         due: Date.now(),
//         tRep: {},
//         hours: {},
//         category: "Inspection",
//         catNum: 3,
//         erName: "EE",
//         sIdName: "veera",
//         bdCode: "",
//         preApp: ",",
//         postApp: ",",
//         scId: 0,
//         facId: 3,
//         crt: Date.now(),
//         photos: {
//             before: [
//                 {
//                     name: "bird-thumbnail - 2.jpg",
//                     id: "bird-thumbnail - 2.jpg",
//                     t: 1
//                 }
//             ],
//             after: []
//         },
//         notes: [],
//         startDate: Date.now(),
//         bdFlag: false,
//         cId: 73,
//         uId: 76,
//         schedule: "once",
//         staNum: 21,
//         own: "76,111,",
//         id: 5053
//     };

//     var formData_1 = document;
//     var wo_postUrl = `http://${ip}/api/v3/workOrders`;
//     console.log("Posting work order to URL:", wo_postUrl);

//     request({
//         url: wo_postUrl,
//         method: "POST",
//         json: true,
//         body: formData_1,
//         headers: {
//             Authorization: 'Basic ' + auth,
//             'Content-Type': 'application/json'
//         }
//     }, function (postError, postResponse, postBody) {
//         if (postError) {
//             console.error('Error posting work order:', postError);
//             return;
//         }
//         if (!postBody || !postBody.id || !postBody.assets) {
//             console.error('Invalid response from work order post:', postBody);
//             return;
//         }

//         var id = postBody.id;
//         var asset_id = postBody.assets;
//         console.log('Work order created with ID:', id);

//         // Fetch the custom task document
//         var customDocs_get = `http://${ip}/api/v1/CustomTask/172`;
//         request({
//             url: customDocs_get,
//             method: "GET",
//             json: true,
//             headers: {
//                 Authorization: 'Basic ' + auth,
//                 'Content-Type': 'application/json'
//             }
//         }, function (customError, customResponse, customBody) {
//             if (customError) {
//                 console.error('Error fetching custom task:', customError);
//                 return;
//             }

//             if (!customBody || !customBody.id) {
//                 console.error('No custom task found in the response:', customBody);
//                 return;
//             }

//             var customDocs_id = customBody.id;
//             console.log('Custom task fetched with ID:', customDocs_id);

//             var formdata_2 = {
//                 bucketName: `${id}/${asset_id}`,
//                 fileKey: customDocs_id,
//                 fileJSON: {
//                     "0": {
//                         "header": "",
//                         "type": 1
//                     },
//                     "1": {
//                         "type": 0,
//                         "rows": {
//                             "0": {
//                                 "0": {
//                                     "rowSpan": 2,
//                                     "txt": "",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 0
//                                 },
//                                 "1": {
//                                     "rowSpan": 2,
//                                     "txt": "General Work Permit",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Document no: SUP- F04(HSE-S-10)Revision No:02",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 }
//                             },
//                             "1": {
//                                 "2": {
//                                     "rowSpan": 2,
//                                     "txt": "Date Approved: 23.02.2023",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 1,
//                                     "isLocked": true
//                                 }
//                             },
//                             "2": {
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 2
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 2
//                                 }
//                             }
//                         }
//                     },
//                     "3": {
//                         "type": 0,
//                         "rows": {
//                             "0": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit No:",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "JSA No:",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Validity: Date:",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "Start Time:",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 },
//                                 "4": {
//                                     "rowSpan": 1,
//                                     "txt": "End Time:",
//                                     "colIdx": 4,
//                                     "colSpan": 1,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 }
//                             },
//                             "1": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "In case of simultaneous operations, other activities/permit ref.",
//                                     "colIdx": 0,
//                                     "colSpan": 4,
//                                     "rowIdx": 1,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 1
//                                 }
//                             },
//                             "2": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Project/Site Name",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 2,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 2
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Work Location:",
//                                     "colIdx": 2,
//                                     "colSpan": 2,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 }
//                             },
//                             "3": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Description of work",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 3,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 3,
//                                     "rowIdx": 3
//                                 }
//                             },
//                             "4": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Executing Department & Contract Agency",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 4,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 3,
//                                     "rowIdx": 4
//                                 }
//                             }
//                         }
//                     },
//                     "5": {
//                         "type": 0,
//                         "rows": {
//                             "0": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Checks to be performed by Permit Issuer",
//                                     "colIdx": 0,
//                                     "colSpan": 4,
//                                     "rowIdx": 0,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 }
//                             },
//                             "1": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Check points",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 1,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Y/N/NA",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 1,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Check points",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 1,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "Y/N/NA",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 1,
//                                     "isLocked": true
//                                 }
//                             },
//                             "2": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Work area is barricaded and safety signage’s are provided",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 2
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Suitable ladders/platforms are available (if required)",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 2
//                                 }
//                             },
//                             "3": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Work area is free from debris and other waste materials & combustibles",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 3,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Required PPE is available for the workers",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 3,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 }
//                             },
//                             "4": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Safe access and egress are availed",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 4,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Material handling equipment are in good condition",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 4,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 }
//                             },
//                             "5": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Equipment & all energies are isolated (electrical/steam/water/compressed gases/hydraulic. Etc. & residual energy is discharge)",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 5,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Tools & tackles are in good working condition",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 5,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 }
//                             },
//                             "6": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Equipment to be worked on has been cleared",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 6,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 6
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Portable power tools are in good working condition/ELCB/earthed",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 6,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 6
//                                 }
//                             },
//                             "7": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Adequate ventilation & illumination are available at work area",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 7,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 7
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "The safety precautions and permits requirements are explained to theworking crew members (English/local language as appropriate) and they fully understand",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 7,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 7
//                                 }
//                             },
//                             "8": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Any striking services (Electrical, Pneumatic, air, water, steam etc.) in the work area",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 8,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 8
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Flammable and toxic gas monitoring carried out in the area to ensure safe work environment",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 8,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 8
//                                 }
//                             },
//                             "9": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Remarks if any:",
//                                     "colIdx": 0,
//                                     "colSpan": 4,
//                                     "rowIdx": 9,
//                                     "isLocked": true,
//                                     "freeze": true
//                                 }
//                             }
//                         }
//                     },
//                     "7": {
//                         "type": 0,
//                         "rows": {
//                             "0": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Undertaking by Permit Receiver and Executing Team",
//                                     "colIdx": 0,
//                                     "colSpan": 6,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 }
//                             },
//                             "1": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "I understand the safety precaution/ activities that are required to be follow before, during and on completion of the permit work and I am fit to perform the task assigned to me.",
//                                     "colIdx": 0,
//                                     "colSpan": 6,
//                                     "rowIdx": 1,
//                                     "isLocked": true
//                                 }
//                             },
//                             "2": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 2
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Name: (In Capital)",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Signature",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "Date & Time",
//                                     "colIdx": 3,
//                                     "colSpan": 2,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 }
//                             },
//                             "3": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Initiator:",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 3,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 2,
//                                     "rowIdx": 3
//                                 }
//                             },
//                             "4": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Holder:",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 4,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 2,
//                                     "rowIdx": 4
//                                 }
//                             },
//                             "5": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Attendant",
//                                     "colIdx": 0,
//                                     "colSpan": 2,
//                                     "rowIdx": 5,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 2,
//                                     "rowIdx": 5
//                                 }
//                             },
//                             "6": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "All the necessary safety and permit requirements as stated above are compiled and work can commence",
//                                     "colIdx": 0,
//                                     "colSpan": 4,
//                                     "rowIdx": 6,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Issuer",
//                                     "colIdx": 1,
//                                     "colSpan": 2,
//                                     "rowIdx": 6,
//                                     "isLocked": true
//                                 }
//                             },
//                             "7": {
//                                 "0": {
//                                     "rowSpan": 2,
//                                     "txt": "Permit Extension",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 7,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Start Time: \t",
//                                     "colIdx": 1,
//                                     "colSpan": 2,
//                                     "rowIdx": 7,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "End Time: \t",
//                                     "colIdx": 2,
//                                     "colSpan": 2,
//                                     "rowIdx": 7,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 7
//                                 }
//                             },
//                             "8": {
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Sign of Permit Initiator \t",
//                                     "colIdx": 1,
//                                     "colSpan": 2,
//                                     "rowIdx": 8,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Sign of Permit Issuer \t",
//                                     "colIdx": 2,
//                                     "colSpan": 2,
//                                     "rowIdx": 8,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "Sign of Permit Holder \t",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 8,
//                                     "isLocked": true
//                                 }
//                             },
//                             "9": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Handover",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 9,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Time: \t",
//                                     "colIdx": 1,
//                                     "colSpan": 2,
//                                     "rowIdx": 9,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "From: \t",
//                                     "colIdx": 2,
//                                     "colSpan": 2,
//                                     "rowIdx": 9,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "To: \t",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 9,
//                                     "isLocked": true
//                                 }
//                             }
//                         }
//                     },
//                     "9": {
//                         "type": 0,
//                         "rows": {
//                             "0": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Closure",
//                                     "colIdx": 0,
//                                     "colSpan": 4,
//                                     "rowIdx": 0,
//                                     "isLocked": true
//                                 }
//                             },
//                             "1": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Work Completion: Work is completed, the debris/ tools used for the work removed and original status is restored to resume routine  work in the area",
//                                     "colIdx": 0,
//                                     "colSpan": 4,
//                                     "rowIdx": 1,
//                                     "isLocked": true
//                                 }
//                             },
//                             "2": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 2
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Holder",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Initiator",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "Permit Issuer",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 2,
//                                     "isLocked": true
//                                 }
//                             },
//                             "3": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Name (In Capital)",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 3,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 3
//                                 }
//                             },
//                             "4": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Signature",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 4,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 4
//                                 }
//                             },
//                             "5": {
//                                 "0": {
//                                     "rowSpan": 1,
//                                     "txt": "Date and Time",
//                                     "colIdx": 0,
//                                     "colSpan": 1,
//                                     "rowIdx": 5,
//                                     "isLocked": true
//                                 },
//                                 "1": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 1,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 },
//                                 "2": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 2,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 },
//                                 "3": {
//                                     "rowSpan": 1,
//                                     "txt": "",
//                                     "colIdx": 3,
//                                     "colSpan": 1,
//                                     "rowIdx": 5
//                                 }
//                             }
//                         }
//                     },
//                     "10": {
//                         "header": "IMPORTANT: THE PERMIT IS AUTOMATICALLY SUSPENDED IN THE EVENT OF EMERGENCY OR IF THERE ARE CHANGES IN WORK SITE CONDITIONS MAKING IT UNSAFE TO CONTINUE WORK.",
//                         "type": 1
//                     }
//                 }
//             };

//             var doc_postUrl = `http://${ip}/api/v1/CustomTask/FileJSON`;
//             request({
//                 url: doc_postUrl,
//                 method: "POST",
//                 json: true,
//                 body: formdata_2,
//                 headers: {
//                     Authorization: 'Basic ' + auth,
//                     'Content-Type': 'application/json'
//                 }
//             }, function (postCustomError, postCustomResponse, postCustomBody) {
//                 if (postCustomError) {
//                     console.error('Error posting custom task file JSON:', postCustomError);
//                     return;
//                 }
//                 console.log('Custom task file JSON posted successfully:', postCustomBody);
//             });
//         });
//     });
// }

// init();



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
    var woUrl = `http://${ip}/api/v2/workOrders/?`;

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
        assets: "101,",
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

        // Fetch the full work order details
        var woDetailsUrl = `http://${ip}/api/v3/workOrders/${woId}`;
        request({
            url: woDetailsUrl,
            method: "GET",
            json: true,
            headers: {
                Authorization: 'Basic ' + auth,
                'Content-Type': 'application/json'
            }
        }, function (detailsError, detailsResponse, detailsBody) {
            if (detailsError) {
                console.error('Error fetching work order details:', detailsError);
                return;
            }
            console.log("detailsbody",detailsBody[0])
            // if (!detailsBody || !detailsBody.id || !detailsBody.assets) {
            //     console.error('Invalid response from work order details:', detailsBody);
            //     return;
            // }

            var id = detailsBody[0].id;
            var asset_id = detailsBody.assets;
            console.log('Work order details fetched with ID:', id, 'and assets:', asset_id);

            // Fetch the custom task document
            var customDocs_get = `http://${ip}/api/v1/CustomTask/172`;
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

                if (!customBody || !customBody.id) {
                    console.error('No custom task found in the response:', customBody);
                    return;
                }

                var customDocs_id = customBody.id;
                console.log('Custom task fetched with ID:', customDocs_id);

                var formdata_2 = {
                    bucketName: `${id}/${asset_id}`,
                    fileKey: customDocs_id,
                    fileJSON: {
                        "0": {
                          "header": "",
                          "type": 1
                        },
                        "1": {
                          "type": 0,
                          "rows": {
                            "0": {
                              "0": {
                                "rowSpan": 2,
                                "txt": "",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 0
                              },
                              "1": {
                                "rowSpan": 2,
                                "txt": "General Work Permit",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Document no: SUP- F04(HSE-S-10)Revision No:02",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true
                              }
                            },
                            "1": {
                              "2": {
                                "rowSpan": 2,
                                "txt": "Date Approved: 23.02.2023",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 1,
                                "isLocked": true
                              }
                            },
                            "2": {
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 2
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 2
                              }
                            }
                          }
                        },
                        "3": {
                          "type": 0,
                          "rows": {
                            "0": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Permit No:",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "JSA No:",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Permit Validity: Date:",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "Start Time:",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true
                              },
                              "4": {
                                "rowSpan": 1,
                                "txt": "End Time:",
                                "colIdx": 4,
                                "colSpan": 1,
                                "rowIdx": 0,
                                "isLocked": true
                              }
                            },
                            "1": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "In case of simultaneous operations, other activities/permit ref.",
                                "colIdx": 0,
                                "colSpan": 4,
                                "rowIdx": 1,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 1
                              }
                            },
                            "2": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Project/Site Name",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 2,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 2
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Work Location:",
                                "colIdx": 2,
                                "colSpan": 2,
                                "rowIdx": 2,
                                "isLocked": true
                              }
                            },
                            "3": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Description of work",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 3,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 3,
                                "rowIdx": 3
                              }
                            },
                            "4": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Executing Department & Contract Agency",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 4,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 3,
                                "rowIdx": 4
                              }
                            }
                          }
                        },
                        "5": {
                          "type": 0,
                          "rows": {
                            "0": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Checks to be performed by Permit Issuer",
                                "colIdx": 0,
                                "colSpan": 4,
                                "rowIdx": 0,
                                "isLocked": true,
                                "freeze": true
                              }
                            },
                            "1": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Check points",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 1,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "Y/N/NA",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 1,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Check points",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 1,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "Y/N/NA",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 1,
                                "isLocked": true
                              }
                            },
                            "2": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Work area is barricaded and safety signage’s are provided",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 2
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Suitable ladders/platforms are available (if required)",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 2
                              }
                            },
                            "3": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Work area is free from debris and other waste materials & combustibles",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 3,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 3
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Required PPE is available for the workers",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 3,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 3
                              }
                            },
                            "4": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Safe access and egress are availed",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 4,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 4
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Material handling equipment are in good condition",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 4,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 4
                              }
                            },
                            "5": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Equipment & all energies are isolated (electrical/steam/water/compressed gases/hydraulic. Etc. & residual energy is discharge)",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 5,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 5
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Tools & tackles are in good working condition",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 5,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 5
                              }
                            },
                            "6": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Equipment to be worked on has been cleared",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 6,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 6
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Portable power tools are in good working condition/ELCB/earthed",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 6,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 6
                              }
                            },
                            "7": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Adequate ventilation & illumination are available at work area",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 7,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 7
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "The safety precautions and permits requirements are explained to theworking crew members (English/local language as appropriate) and they fully understand",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 7,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 7
                              }
                            },
                            "8": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Any striking services (Electrical, Pneumatic, air, water, steam etc.) in the work area",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 8,
                                "isLocked": true,
                                "freeze": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 8
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Flammable and toxic gas monitoring carried out in the area to ensure safe work environment",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 8,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 8
                              }
                            },
                            "9": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Remarks if any:",
                                "colIdx": 0,
                                "colSpan": 4,
                                "rowIdx": 9,
                                "isLocked": true,
                                "freeze": true
                              }
                            }
                          }
                        },
                        "7": {
                          "type": 0,
                          "rows": {
                            "0": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Undertaking by Permit Receiver and Executing Team",
                                "colIdx": 0,
                                "colSpan": 6,
                                "rowIdx": 0,
                                "isLocked": true
                              }
                            },
                            "1": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "I understand the safety precaution/ activities that are required to be follow before, during and on completion of the permit work and I am fit to perform the task assigned to me.",
                                "colIdx": 0,
                                "colSpan": 6,
                                "rowIdx": 1,
                                "isLocked": true
                              }
                            },
                            "2": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 2
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "Name: (In Capital)",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Signature",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "Date & Time",
                                "colIdx": 3,
                                "colSpan": 2,
                                "rowIdx": 2,
                                "isLocked": true
                              }
                            },
                            "3": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Permit Initiator:",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 3,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 3
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 3
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 2,
                                "rowIdx": 3
                              }
                            },
                            "4": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Permit Holder:",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 4,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 4
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 4
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 2,
                                "rowIdx": 4
                              }
                            },
                            "5": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Attendant",
                                "colIdx": 0,
                                "colSpan": 2,
                                "rowIdx": 5,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 5
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 5
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 2,
                                "rowIdx": 5
                              }
                            },
                            "6": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "All the necessary safety and permit requirements as stated above are compiled and work can commence",
                                "colIdx": 0,
                                "colSpan": 4,
                                "rowIdx": 6,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "Permit Issuer",
                                "colIdx": 1,
                                "colSpan": 2,
                                "rowIdx": 6,
                                "isLocked": true
                              }
                            },
                            "7": {
                              "0": {
                                "rowSpan": 2,
                                "txt": "Permit Extension",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 7,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "Start Time: \t",
                                "colIdx": 1,
                                "colSpan": 2,
                                "rowIdx": 7,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "End Time: \t",
                                "colIdx": 2,
                                "colSpan": 2,
                                "rowIdx": 7,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 7
                              }
                            },
                            "8": {
                              "1": {
                                "rowSpan": 1,
                                "txt": "Sign of Permit Initiator \t",
                                "colIdx": 1,
                                "colSpan": 2,
                                "rowIdx": 8,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Sign of Permit Issuer \t",
                                "colIdx": 2,
                                "colSpan": 2,
                                "rowIdx": 8,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "Sign of Permit Holder \t",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 8,
                                "isLocked": true
                              }
                            },
                            "9": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Permit Handover",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 9,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "Time: \t",
                                "colIdx": 1,
                                "colSpan": 2,
                                "rowIdx": 9,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "From: \t",
                                "colIdx": 2,
                                "colSpan": 2,
                                "rowIdx": 9,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "To: \t",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 9,
                                "isLocked": true
                              }
                            }
                          }
                        },
                        "9": {
                          "type": 0,
                          "rows": {
                            "0": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Permit Closure",
                                "colIdx": 0,
                                "colSpan": 4,
                                "rowIdx": 0,
                                "isLocked": true
                              }
                            },
                            "1": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Work Completion: Work is completed, the debris/ tools used for the work removed and original status is restored to resume routine  work in the area",
                                "colIdx": 0,
                                "colSpan": 4,
                                "rowIdx": 1,
                                "isLocked": true
                              }
                            },
                            "2": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 2
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "Permit Holder",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "Permit Initiator",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "Permit Issuer",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 2,
                                "isLocked": true
                              }
                            },
                            "3": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Name (In Capital)",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 3,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 3
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 3
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 3
                              }
                            },
                            "4": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Signature",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 4,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 4
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 4
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 4
                              }
                            },
                            "5": {
                              "0": {
                                "rowSpan": 1,
                                "txt": "Date and Time",
                                "colIdx": 0,
                                "colSpan": 1,
                                "rowIdx": 5,
                                "isLocked": true
                              },
                              "1": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 1,
                                "colSpan": 1,
                                "rowIdx": 5
                              },
                              "2": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 2,
                                "colSpan": 1,
                                "rowIdx": 5
                              },
                              "3": {
                                "rowSpan": 1,
                                "txt": "",
                                "colIdx": 3,
                                "colSpan": 1,
                                "rowIdx": 5
                              }
                            }
                          }
                        },
                        "10": {
                          "header": "IMPORTANT: THE PERMIT IS AUTOMATICALLY SUSPENDED IN THE EVENT OF EMERGENCY OR IF THERE ARE CHANGES IN WORK SITE CONDITIONS MAKING IT UNSAFE TO CONTINUE WORK.",
                          "type": 1
                        }
                      }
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
    });
}

init();

