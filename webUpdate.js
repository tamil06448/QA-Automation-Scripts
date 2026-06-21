const fs = require('fs-extra');
var Object1 = {
    "../_cloverleaf_android/build.gradle": "../android/build.gradle",
    "../_cloverleaf_android/app/src/main/AndroidManifest.xml": "../android/app/src/main/AndroidManifest.xml",
    "../_cloverleaf_android/app/build.gradle": "../android/app/build.gradle",
    "../_cloverleaf_android/app/google-services.json": "../android/app/google-services.json",
}

const keys = Object.keys(Object1);
for (var i = 0; i < keys.length; i++) {
    var sourceFolder = keys[i]
    var destinationFolder = Object1[sourceFolder];
    console.log("SF & Df", sourceFolder, destinationFolder)
    fs.copy(sourceFolder, destinationFolder, (err) => {
        if (err) {
            console.error(err);
            return;
        }

        console.log('Folder copied successfully');
    });
}


