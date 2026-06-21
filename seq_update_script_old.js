const express = require('express');
const Joi = require('joi'); //used for validation
const app = express();
app.use(express.json());

var request = require('request');

var AssetData = {
  assetSeqNo: 0,
  customerId: 300,
  collection: "assets_seq",
};

var BOMData = {
  cId: 300,
  bomSeqNo: 0,
  collection: "bom_seq_no",
}
// Seq(BOMData)

var MeterData = {
  cId : 300,
  mtrSeqNo : 0,
  collection : "mtr_seq_no",
}
// Seq(MeterData)

var TaskData = {
  taskSeqNo: 0,
  customerId: 300,
  collection: "tasks_seq",
}
// Seq(TaskData)

var TaskgroupData = {
  customerId : 300,
  taskGroupSeqNo : 0,
  collection : "tasks_group_seq",
}

var PmchecklistData = {  
  cId : 300,
  pmSeqNo : 0,
  wrSeqNo : 0,
  collection : "pm_seq_no",
}
// Seq(PmData)

var PwDAta = {
  cId : 300,
  seq : 0,
  collection : "permit_to_work_seq",
}

var PlanerData = {
  cId : 300,
  plnSeqNo : 0,
  collection : "planners_seq_no",
}

var WorkOrderData = {
  count_value: 0,
  customerId: 300,
  part_count: 0,
  tag_count_value: 0,
  collection: "work_order_seq",
}
// Seq(WorkOrderData)

var WorkReqData = {
  cId: 300,
  wrSeqNo: 0,
  collection: "wr_seq_no",
}
// Seq(WorkReqData)

module.exports = {
  init: init
}

function Seq(formData) {
  var auth = Buffer.from("veeralakshmanan@daacoworks.com" + ':' + "123456").toString('base64');
  var ip = "165.232.181.85"
  var url = "http://" + ip + "/api/v1/document";

  request({
    url: url,
    method: "POST",
    json: true,
    body: formData,
    headers: {
      Authorization: 'Basic ' + auth,
      'Content-Type': 'application/json'
    }
  }, function (error, response, body) {
    console.log("body", body);
  })
}

function init() {
  console.log("started");

  Seq(AssetData);
  Seq(BOMData);
  Seq(MeterData);
  Seq(TaskData);
  Seq(TaskgroupData);
  Seq(PmchecklistData);
  Seq(PwDAta);
  Seq(PlanerData);
  Seq(WorkOrderData);
  Seq(WorkReqData);
}
init()

//READ Request Handlers
// app.get('/', (req, res) => {
//   res.send('Welcome to REST API with Node.js Tutorial!!');
// });

app.get('/api/assets_seq', (req, res) => {
  res.send(AssetData);
});
app.get('/api/bom_seq_no', (req, res) => {
  res.send(BOMData);
});
app.get('/api/mtr_seq_no', (req, res) => {
  res.send(MeterData);
});
app.get('/api/tasks_seq', (req, res) => {
  res.send(TaskData);
});
app.get('/api/tasks_group_seq', (req, res) => {
  res.send(TaskgroupData);
});
app.get('/api/pm_seq_no', (req, res) => {
  res.send(PmchecklistData);
});
app.get('/api/permit_to_work_seq', (req, res) => {
  res.send(PwDAta);
});
app.get('/api/planners_seq_no', (req, res) => {
  res.send(PlanerData);
});
app.get('/api/work_order_seq', (req, res) => {
  res.send(WorkOrderData);
});
app.get('/api/wr_seq_no', (req, res) => {
  res.send(WorkReqData);
});

//PORT ENVIRONMENT VARIABLE
const port = process.env.PORT || 7070;
app.listen(port, () => console.log(`server is running on ${port}`));