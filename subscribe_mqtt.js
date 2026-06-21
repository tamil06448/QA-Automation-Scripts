// const mqtt = require('mqtt')
// const client  = mqtt.connect('mqtt://test.mosquitto.org')

// client.on('connect', function () {
//     if (!err) {
//       client.subscribe('presence', function (err) {
//   })
// }

// client.on('message', function (topic, message) {
//   // message is Buffer
//   console.log(message.toString())
//   client.end()
//   })
// })

// const mqtt = require("mqtt");
// var client = mqtt.connect("mqtt://broker.hivemq.com");

// client.on("connect",function()
// {
//     client.subscribe("Shirish");

//     console.log("Client subscribed(Received) ");

// });

// client.on("message",function(topic, message){

//     console.log(message.toString());

// });

// let mqtt = require('mqtt')
// let client = mqtt.connect('mqtt://localhost:1883')
// let topic = 'topik1'

// client.on('message',(topic,message)=>{
//   message = message.tostring()
//   console.log(message)
// })

// client.on('connect',()=>{
//   client.subscribe(topik1)
// })

const mqtt = require("mqtt");
var client = mqtt.connect("mqtt://broker.hivemq.com");
// let topic = 'topik1'

client.on("connect",function()
{

    client.subscribe("MyDetails");
    console.log("Client has subscribed successfully");

});
    client.on('message',function(topic, message){
        console.log(message.toString());
});