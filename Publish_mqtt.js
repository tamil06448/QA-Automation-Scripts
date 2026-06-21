// const mqtt = require('mqtt')
// const client  = mqtt.connect('mqtt://test.mosquitto.org')

// client.on('connect', function () {
//   client.subscribe('presence', function (err) {
//     if (!err) {
//       client.publish('presence', 'Hello mqtt')
//     }
//   })
// })

// client.on('message', function (topic, message) {
//   // message is Buffer
//   console.log(message.toString())
//   client.end()
// })

// const mqtt = require("mqtt");
// var client = mqtt.connect("mqtt://broker.hivemq.com");
// client.on("connect",function()
// {
//   client.publish("Shirish","temperature value: ");

//   console.log("Client published(send) ");

// });

// client.on("message",function(topic, message){

//   console.log(message.toString());

// });

// let mqtt = require('mqtt')
// let client = mqtt.connect('mqtt:localhost:1883')

// let topic = 'topik1'
// let message = '1'

// client.on('connect',()=> {
//   setInterval(()=> {
//     client.published(topik,message)

//     console.log('pesan Terikism!',message)
//   }, 5000)
// })

const mqtt = require("mqtt");
var client = mqtt.connect("mqtt://broker.hivemq.com");

client.on("connect",function()
{

    setInterval(function(){
          var MyDetails = {  
            "First_Name" :  "Tamil",  
             "Last_Name":  "arasan",
             "State": "Tamilnadu",
             "Dist":"Krishnagiri",  
                }
          console.log("MyBio",MyDetails)

        {

            client.publish("MyDetails");

        }

    },1000);

});

