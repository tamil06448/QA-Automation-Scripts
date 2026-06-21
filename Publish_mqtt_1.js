let mqtt = require('mqtt')
let client = mqtt.connect("mqtt://broker.hivemq.com")

client.on("connect",function()
{

    setInterval(function(){
        var min = 30
        var max = 40
        const timestamp = new Date().getTime();
        var random = (Math.random()*(max - min) + min).toFixed(2); 
          var MyDetails = {
              "Country":"India",  
            "City" :  "Bangalore",  
             "Temprature":  random,
             "Ts" : timestamp,  
                }
          console.log("MyBio",MyDetails)

        {

            client.publish("Data",JSON.stringify(MyDetails));

        }

    },1000);

});
