let mqtt = require('mqtt')
let client = mqtt.connect("mqtt://broker.hivemq.com")

client.on("connect", function () {

    setInterval(function () {
        var min = 0
        var max = 1
        var tagDataArray = []
        var sourceNames = ['ModbusBus Device1', 'ModbusBus Device2', 'ModbusBus Device3', 'ModbusBus Device4', 'ModbusBus Device5', 'ModbusBus Device6']
        var tagNames = ['tag1', 'tag2', 'tag3', 'tag4', 'tag5', 'tag6']

        for (var sourceId = 1; sourceId <= 6; sourceId++) {
            sourceNames.push(sourceId)
            for (var tagId = 1; tagId <= 6; tagId++) {
                tagNames.push(tagId)
                const timestamp = new Date().getTime();
                var random = (Math.random() * (max - min) + min).toFixed(2);
                random = Math.round(random)
                var data;
                if(random==0){
                    data = false
                    } else if (random==1){
                        data = true
                    }
                var tagData = {}

                tagData['sourceName'] = sourceNames[sourceId],
                    tagData['sourceId'] = sourceId,
                    tagData['tagNames'] = tagNames[tagId],
                    tagData['tagId'] = random,
                    tagData['value'] = data,
                    tagData['time'] = timestamp,
                    tagDataArray.push(tagData)
            }
        }
        console.log(tagDataArray)

        {

            client.publish("Taged", JSON.stringify(tagDataArray));

        }

    }, 1000);
    setInterval(function () {
        var min = 50
        var max = 100
        var tagDataArray = []
        var sourceNames = ['Bus Device1', 'Bus Device2', 'Bus Device3', 'Bus Device4', 'Bus Device5', 'Bus Device6']
        var tagNames = ['package1', 'package2', 'package3', 'package4', 'package5', 'package6']

        for (var sourceId = 1; sourceId <= 6; sourceId++) {
            sourceNames.push(sourceId)
            for (var tagId = 1; tagId <= 6; tagId++) {
                tagNames.push(tagId)
                const timestamp = new Date().getTime();
                var random = (Math.random() * (max - min) + min).toFixed(0);
                // random = Math.round(random)
                var tagData = {}

                tagData['sourceName'] = sourceNames[sourceId],
                    tagData['sourceId'] = sourceId,
                    tagData['tagNames'] = tagNames[tagId],
                    tagData['tagId'] = random,
                    tagData['value'] = random,
                    tagData['time'] = timestamp,
                    tagDataArray.push(tagData)
            }
        }
        console.log(tagDataArray)

        {

            client.publish("Taged", JSON.stringify(tagDataArray));

        }

    }, 1000);

    setInterval(function () {
        var min = 30
        var max = 40
        var tagDataArray = []
        var sourceNames = ['Device1', 'Device2', 'Device3', 'Device4', 'Device5', 'Device6']
        var tagNames = ['tags1', 'tags2', 'tags3', 'tags4', 'tags5', 'tags6']

        for (var sourceId = 1; sourceId <= 6; sourceId++) {
            sourceNames.push(sourceId)
            for (var tagId = 1; tagId <= 6; tagId++) {
                tagNames.push(tagId)
                const timestamp = new Date().getTime();
                var random = (Math.random() * (max - min) + min).toFixed(4);
                // random = Math.round(random)
                var tagData = {}

                tagData['sourceName'] = sourceNames[sourceId],
                    tagData['sourceId'] = sourceId,
                    tagData['tagNames'] = tagNames[tagId],
                    tagData['tagId'] = random,
                    tagData['value'] = random,
                    tagData['time'] = timestamp,
                    tagDataArray.push(tagData)
            }
        }
        console.log(tagDataArray)

        {

            client.publish("Taged", JSON.stringify(tagDataArray));

        }

    }, 1000);

});
