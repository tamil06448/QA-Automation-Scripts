//const db = require('./dbconnector');

const db = require('./dbconnector');
const utility = require('../helpers/utility');
var timetodelete_maintable = 90; // min
var timetodelete_5min_table = 90; // min
var timetodelete_hourly_table = 24; // hours
var timetodelete_raw_table = 36; // hours
var timetodelete_daiytable = 370; // month
var timetodelete_livetable = 15; // days


module.exports = {
    cycles: cycles,
    cycles_interval_5min: cycles_interval_5min,
    cycles_interval_daily: cycles_interval_daily,
    cycles_interval_hourly: cycles_interval_hourly,
    device_state: device_state,
    state_duration_5min: state_duration_5min,
    state_duration_daily: state_duration_daily,
    state_duration_hourly: state_duration_hourly,
    wait_time: wait_time,
    wait_duration_5min: wait_duration_5min,
    wait_duration_daily: wait_duration_daily,
    wait_duration_hourly: wait_duration_hourly,
    device_live_data: device_live_data,
    tag_data: tag_data,
    program_state: program_state,
    program_duration_5min: program_duration_5min,
    program_duration_daily: program_duration_daily,
    program_duration_hourly: program_duration_hourly,
    alarms: alarms,
    shiftsummary: shiftsummary,
    program_status: program_status
}
function cycles(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(cycles_interval_5min."cycleCompletionTimestamp") FROM cycles_interval_5min WHERE cycles_interval_5min."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_raw_table, 'hour');

                        var sqlquery = {
                            text: 'DELETE from cycles WHERE "cycleCompletionTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }
    });
}
function cycles_interval_5min(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(cycles_interval_hourly."cycleCompletionTimestamp") FROM cycles_interval_hourly WHERE cycles_interval_hourly."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_5min_table, 'min');
                        var sqlquery = {
                            text: 'DELETE from cycles_interval_5min WHERE "cycleCompletionTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });

}
function cycles_interval_hourly(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(cycles_interval_daily."cycleCompletionTimestamp") FROM cycles_interval_daily WHERE cycles_interval_daily."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_hourly_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from cycles_interval_hourly WHERE "cycleCompletionTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });
}

function cycles_interval_daily(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from cycles_interval_daily WHERE "cycleCompletionTimestamp"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
}

// device state
function device_state(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(state_duration_5min."stateTimestamp") FROM state_duration_5min WHERE state_duration_5min."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_raw_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from device_state WHERE "stateTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }
    });
}
function state_duration_5min(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(state_duration_hourly."stateTimestamp") FROM state_duration_hourly WHERE state_duration_hourly."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_5min_table, 'min');
                        var sqlquery = {
                            text: 'DELETE from state_duration_5min WHERE "stateTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });

}
function state_duration_hourly(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(state_duration_daily."eodTS") FROM state_duration_daily WHERE state_duration_daily."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_hourly_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from state_duration_hourly WHERE "stateTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });
}
function state_duration_daily(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from state_duration_daily WHERE "eodTS"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
}


function wait_time(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(wait_duration_5min."waitTimestamp") FROM wait_duration_5min WHERE wait_duration_5min."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_raw_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from wait_time WHERE "waitStartTime"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }
    });
}
function wait_duration_5min(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(wait_duration_hourly."waitTimestamp") FROM wait_duration_hourly WHERE wait_duration_hourly."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_5min_table, 'min');
                        var sqlquery = {
                            text: 'DELETE from wait_duration_5min WHERE "waitTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });
}
function wait_duration_hourly(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(wait_duration_daily."eodTS") FROM wait_duration_daily WHERE wait_duration_daily."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_hourly_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from wait_duration_hourly WHERE "waitTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });
}
function wait_duration_daily(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from wait_duration_daily WHERE "eodTS"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
}

function device_live_data(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_livetable, 'day');
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var date = new Date(timestamp);
                var day = 24 * 60 * 60 * 1000;
                date.setDate(date.getDate() - 50);
                var i = date.getTime();
                while (i < timestamp)
                {
                    var dayofyear = utility.getDayofYear(i);
                    for (var com = 0; com <= 6; com++)
                    {
                        var starprop = 1;
                        var endprop = 2;
                        if (com === 0)
                        {
                            starprop = 7;
                            endprop = 8;
                        }
                        for (var prop = starprop; prop <= endprop; prop++)
                        {
                            var deviceIdx = deviceId + '_' + com + '_' + prop + '_' + dayofyear;
                            var sqlquery = {
                                text: 'DELETE from device_live_data WHERE "deviceIdx"=$1',
                                values: [deviceIdx]
                            }
                            db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                                //callback(resultdata);
                            });
                        }
                    }
                    i += day;
                }
            });
        } else
        {
        }
    });

}
function tag_data(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_livetable, 'day');
    // console.log(timestamp);
    var sqlquery = {
        text: 'DELETE from tag_live_data WHERE "timestamp"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
}
// device state
function program_state(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(program_duration_5min."programTimestamp") FROM program_duration_5min WHERE program_duration_5min."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_raw_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from program_state WHERE "programTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }
    });
}
function program_duration_5min(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(program_duration_hourly."programTimestamp") FROM program_duration_hourly WHERE program_duration_hourly."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_5min_table, 'min');
                        var sqlquery = {
                            text: 'DELETE from program_duration_5min WHERE "programTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });

}
function program_duration_hourly(callback) {
    var sqlquery = 'SELECT devices."deviceId" FROM devices WHERE devices."status" = 1';
    db.dbGetQryMultipleRecord(sqlquery, function (err, status, resultdata) {
        if (status === 1)
        {
            resultdata.forEach(function (item) {
                var deviceId = item.deviceId;
                var sqlquery = {
                    text: 'SELECT MAX(program_duration_daily."eodTS") FROM program_duration_daily WHERE program_duration_daily."deviceId" = $1',
                    values: [deviceId]
                }
                db.dbGetQrySingleRecord(sqlquery, function (err, status, resultdata) {
                    if (status === 1)
                    {
                        var lastruletimestamp = resultdata.max;
                        var timestamp = utility.getTimestampByDelFromTime(lastruletimestamp, timetodelete_hourly_table, 'hour');
                        var sqlquery = {
                            text: 'DELETE from program_duration_hourly WHERE "programTimestamp"< $1',
                            values: [timestamp]
                        }
                        db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
                            callback('');
                        });
                    } else
                    {
                        callback('');
                    }

                });
            });
        } else
        {
            callback('');
        }

    });
}
function program_duration_daily(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from program_duration_daily WHERE "eodTS"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
}
function alarms(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from alarms WHERE "timestamp"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
    //callback('');
}
function shiftsummary(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from shifts_summary WHERE "timestamp"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
    //callback('');
}
function program_status(callback) {
    var timestamp = utility.getTimestampByDelete(timetodelete_daiytable, 'day');
    var sqlquery = {
        text: 'DELETE from program_status WHERE "timestamp"< $1',
        values: [timestamp]
    }
    db.dbExcuteQuery(sqlquery, function (err, status, resultdata) {
        callback(resultdata);
    });
    //callback('');
}