const fs = require('fs-extra');
var Object1 = {
    // "D:/_cloverleaf_android/build.gradle": "D:/android/build.gradle",
    // "D:/_cloverleaf_android/app/src/main/AndroidManifest.xml": "D:/android/app/src/main/AndroidManifest.xml",
    // "D:/_cloverleaf_android/app/build.gradle": "D:/android/app/build.gradle",
    // "D:/_cloverleaf_android/app/google-services.json": "D:/android/app/google-services.json",
    "../mobile_app/_cloverleaf_app/assets/Cloverleaf_green.svg" :"../mobile_app/app/assets/1.svg",
    "../mobile_app/_cloverleaf_app/assets/Cloverleaf_green_png.png" : "../mobile_app/app/assets/2.png",
    "../mobile_app/_cloverleaf_app/config/configUrl.ts" : "../mobile_app/app/config/1.ts",
    "../mobile_app/_cloverleaf_app/config/constant.ts" : "../mobile_app/app/config/2.ts",
    "../mobile_app/_cloverleaf_app/config/context.ts" : "../mobile_app/app/config/styles.ts",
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

