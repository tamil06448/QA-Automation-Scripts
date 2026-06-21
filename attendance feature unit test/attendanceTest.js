const moment = require('moment');

// ==== IMPORT THE FUNCTION FROM YOUR FILE ====
// If function is in the same file, copy-paste the implementation here
const { getAttendanceButtonState } = require('./attendance_button_logic'); // <-- adjust path

// ==== Helper function to get timestamps ====
function getTimestamp(dateStr, type = 10) {
    const [datePart, timePart, period] = dateStr.split(' ');
    const [day, month, year] = datePart.split('-');
    let [hour, minute] = timePart.split(':');
    hour = parseInt(hour, 10);
    minute = parseInt(minute, 10);
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;
    const date = new Date(year, month - 1, day, hour, minute);
    return type === 13 ? date.getTime() : Math.floor(date.getTime() / 1000);
}

// ==== Define live shifts ====
const liveShifts = {
    "1": { st: getTimestamp("24-07-2025 08:00 AM", 13), et: getTimestamp("24-07-2025 04:00 PM", 13) },
    "2": { st: getTimestamp("24-07-2025 04:01 PM", 13), et: getTimestamp("24-07-2025 11:00 PM", 13) },
    "3": { st: getTimestamp("24-07-2025 11:01 PM", 13), et: getTimestamp("25-07-2025 08:00 AM", 13) }
};

const facilityId = 1;

// ==== Define test cases ====
const testCases = [

    {
        name: "No Data - Should show Clock In",
        attendanceData: {
            day: getTimestamp("02-08-2025 12:00 AM"),
            data: { "1": {} }
        },
        currentTime: getTimestamp("02-08-2025 09:00 AM")
    },

    {
        name: "Day difference >=2",
        attendanceData: {
            day: getTimestamp("30-07-2025 12:00 AM"),
            data: {
                "1": {
                    "1": { i: getTimestamp("30-07-2025 08:10 AM") }
                }
            }
        },
        currentTime: getTimestamp("02-08-2025 09:00 AM")
    },

    {
        name: "Day diff=1, no clock-out, same shift diff=shiftLen-1",
        attendanceData: {
            day: getTimestamp("01-08-2025 12:00 AM"),
            data: {
                "1": {
                    "3": { i: getTimestamp("01-08-2025 11:10 PM") }
                }
            }
        },
        currentTime: getTimestamp("02-08-2025 08:05 AM")
    },

    {
        name: "Day diff=0, clocked in, same shift < 15 min before end",
        attendanceData: {
            day: getTimestamp("02-08-2025 12:00 AM"),
            data: {
                "1": {
                    "1": { i: getTimestamp("02-08-2025 08:10 AM") }
                }
            }
        },
        currentTime: getTimestamp("02-08-2025 03:50 PM")
    },

    {
        name: "Day diff=0, clocked in, same shift not near end",
        attendanceData: {
            day: getTimestamp("02-08-2025 12:00 AM"),
            data: {
                "1": {
                    "1": { i: getTimestamp("02-08-2025 08:10 AM") }
                }
            }
        },
        currentTime: getTimestamp("02-08-2025 12:00 PM")
    },

    {
        name: "Day diff=0, clock-out done, next shift active",
        attendanceData: {
            day: getTimestamp("02-08-2025 12:00 AM"),
            data: {
                "1": {
                    "1": {
                        i: getTimestamp("02-08-2025 08:10 AM"),
                        o: getTimestamp("02-08-2025 03:55 PM")
                    }
                }
            }
        },
        currentTime: getTimestamp("02-08-2025 04:15 PM")
    },

    {
        name: "No current shift (time outside all shifts)",
        attendanceData: {
            day: getTimestamp("02-08-2025 12:00 AM"),
            data: {}
        },
        currentTime: getTimestamp("02-08-2025 07:00 AM")
    }

];

// ==== Run test cases ====
for (const test of testCases) {
    const result = getAttendanceButtonState({
        attendanceData: test.attendanceData,
        facilityId,
        liveShifts,
        currentTimeEpoch: test.currentTime
    });
    console.log("\n=== " + test.name + " ===");
    console.log(result);
}
