var cronapi = require('./cronapi');
var sample = require('./sample');
global.isUpdateCron = false;
global.__basedir = __dirname;
// cronapi.init();
sample.init();
process.stdin.resume();