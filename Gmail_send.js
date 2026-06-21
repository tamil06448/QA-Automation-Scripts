var request = require('request');
ip = "165.232.189.57:8081"
module.exports = {
    sendEmailmsg: sendEmailmsg,
}
async function sendEmailmsg(formData,callback){
    var url = "http://"+ip+"/notification/mail";
    await request({
        url: url,
        method: "post",
        json: true,
        body: formData
    }, async function (error, res) {
        callback(error, res)
    })
}