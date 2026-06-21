let mqtt = require('mqtt')
let client = mqtt.connect("mqtt://broker.hivemq.com")

// client.on('connect',function() {
//   setInterval(function() {
//     var random = Math.random()*50;
//     console.log(random);
//     // if(random<30) {
//       client.publish("Mydata",random.toString())

//     // }
//   }, 1000)
// })
client.on("connect",function()
{

    setInterval(function(){
          var MyDetails = {  
            "First_Name" :  "Tamil",  
             "Last_Name":  "arasan",
             "State": "Tamilnadu",
             "Dist":"Krishnagiri",  
                }
              // var random = Math.random()*50;
          console.log("MyBio",MyDetails)

        {

            client.publish("Mydata",JSON.stringify(MyDetails));

        }

    },1000);

});
