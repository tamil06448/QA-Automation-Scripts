let mqtt = require('mqtt')
let client = mqtt.connect("mqtt://broker.hivemq.com")

client.on("connect", function () {

    setInterval(function () {
        var min = 30
        var max = 40
        var tagDataArray = []
        var sourceNames = ['ModbusBus Device1', 'ModbusBus Device2', 'ModbusBus Device3', 'ModbusBus Device4', 'ModbusBus Device5', 'ModbusBus Device6', 'ModbusBus Device7', 'ModbusBus Device8', 'ModbusBus Device9', 'ModbusBus Device10', 'ModbusBus Device11', 'ModbusBus Device12', 'ModbusBus Device13', 'ModbusBus Device14', 'ModbusBus Device14']
        // var tagNames = ['tag1', 'tag2', 'tag3', 'tag4', 'tag5', 'tag6',]
        var alias_names = ['tag2']
        for (var sourceId = 14; sourceId < 15; sourceId++) {
            sourceNames.push(sourceId)
            for (var tagId = 0; tagId < 1; tagId++) {
                alias_names.push(tagId)
                const timestamp = new Date().getTime();
                var random = (Math.random() * (max - min) + min).toFixed(1);
                var tagData = {}

                tagData['sourceId'] = sourceId,
                    tagData['sourceName'] = sourceNames[sourceId],
                    tagData['tagId'] = 149,
                    tagData['tagName'] = alias_names[tagId],
                    tagData['value'] = random,
                    tagData['time'] = timestamp,
                    tagDataArray.push(tagData)
            }
        }
        var alias_names_1 = ['testing']
        for (var sourceId = 14; sourceId < 15; sourceId++) {
            sourceNames.push(sourceId)
            for (var tagId = 0; tagId < 1; tagId++) {
                alias_names_1.push(tagId)
                const timestamp = new Date().getTime();
                var random = (Math.random() * (max - min) + min).toFixed(1);
                var tagData = {}

                tagData['sourceId'] = sourceId,
                    tagData['sourceName'] = sourceNames[sourceId],
                    tagData['tagId'] = 150,
                    tagData['tagName'] = alias_names_1[tagId],
                    tagData['value'] = random,
                    tagData['time'] = timestamp,
                    tagDataArray.push(tagData)
            }
        }
        console.log(tagDataArray)
        // console.log(sourceNames)
        // console.log(tagNmaes)

        {

            client.publish("6828dd1a-854e-4687-ad95-0c007c2249cd/iotagData1", JSON.stringify(tagDataArray));

        }

    }, 1000);

});
