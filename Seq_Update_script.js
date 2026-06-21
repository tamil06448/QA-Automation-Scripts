var request = require('request');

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
        // var taskList = body.data
        // console.log("tasks_seq", taskList);
    })
}

function init() {
    console.log("stated")

    var AssetData = {
        assetSeqNo: 0,
        customerId: 136,
        collection: "assets_seq",
    }
    Seq(AssetData)

    var BOMData = {
        cId: 136,
        bomSeqNo: 0,
        collection: "bom_seq_no",
    }
    Seq(BOMData)

    var customTask = {
        cId: 136,
        customtask_seq: 0,
        collection: "customtask_seq",
    }
    Seq(customTask)

    var MeterData = {
        cId: 136,
        mtrSeqNo: 0,
        collection: "mtr_seq_no",
    }
    Seq(MeterData)

    var permit_to_work = {
        cId: 136,
        Seq: 0,
        collection: "permit_to_work_seq",
    }
    Seq(permit_to_work)

    var plannersData = {
        cId: 136,
        plnSeqNo: 0,
        collection: "planners_seq_no",
    }
    Seq(plannersData)

    var PmData = {
        cId: 136,
        pmSeqNo: 0,
        wrSeqNo: 0,
        collection: "pm_seq_no",
    }
    Seq(PmData)

    var TaskgroupData = {
        taskGroupSeqNo: 0,
        customerId: 136,
        collection: "tasks_group_seq",
    }
    Seq(TaskgroupData)

    var TaskData = {
        taskSeqNo: 0,
        customerId: 136,
        collection: "tasks_seq",
    }
    Seq(TaskData)

    var WorkOrderData = {
        count_value: 0,
        customerId: 136,
        part_count: 0,
        tag_count_value: 0,
        collection: "work_order_seq",
    }
    Seq(WorkOrderData)

    var WorkReqData = {
        cId: 136,
        wrSeqNo: 0,
        collection: "wr_seq_no",
    }
    Seq(WorkReqData)

   

}
init()

