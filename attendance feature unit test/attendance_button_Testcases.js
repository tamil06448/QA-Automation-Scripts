				Attendance Flow

"A": { st: getTimestamp("24-07-2025 07:01 AM", 13), et: getTimestamp("24-07-2025 02:00 PM", 13) },
"B": { st: getTimestamp("24-07-2025 02:01 PM", 13), et: getTimestamp("24-07-2025 09:00 PM", 13) },
"C": { st: getTimestamp("24-07-2025 09:01 PM", 13), et: getTimestamp("25-07-2025 07:00 AM", 13) }

// ------------------------------------------------------
// 1. Continuous Shift - No Previous Data  => Pass
// ------------------------------------------------------
InputTime = (getTimestamp('21-09-2025 07:10 AM', 10));
OutPut =>

  no prev.data, new user clock in
    next_action - lastShiftData {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'A',
          shiftInTime: 1758638586,
            facId: 1,
              missedEntries: [],
                day: 1758393000,
                  shiftSt: 1758418260
}
// ------------------------------------------------------
// 2. Day difference >= 2             => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('21-09-2025 09:05 PM', 10),
        // "o": getTimestamp('22-09-2025 03:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('21-09-2025 03:00 PM', 10),
        // "o": getTimestamp('21-09-2025 08:50 PM', 10),
      }
    }
  }
};

InputTime = (getTimestamp('21-09-2025 02:20 PM', 10));
OutPut =>

  old data > 2 days
next_action - dayDifference {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758639397,
            facId: 1,
              missedEntries: [],
                day: 1758393000,
                  shiftSt: 1758443460
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 1 shift clock in done clock out done, next day 1 shift  (show clock in)   => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('22-09-2025 03:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 07:20 AM', 10));
OutPut =>

  dayDifference_1!! {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'A',
          shiftInTime: 1758781578,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758331860
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 1 shift clock in done clock out not done, next day 1 shift  (show clock in)   => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('22-09-2025 03:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 02:20 PM', 10));
OutPut =>

  dayDifference_1!! {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758781686,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758357060
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 2nd shift clock in done / clock out done, next day 2nd shift (show clock in)  => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('22-09-2025 03:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        "i": getTimestamp('19-09-2025 03:00 PM', 10),
        "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 02:20 PM', 10));
OutPut =>

  dayDifference_1!! {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758781817,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758357060
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 2nd shift clock in done / clock out not done, next day 2nd shift (show clock in)  => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('21-09-2025 09:05 PM', 10),
        // "o": getTimestamp('22-09-2025 03:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('21-09-2025 03:00 PM', 10),
        // "o": getTimestamp('21-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 02:20 PM', 10));
OutPut =>

  dayDifference_1!! {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758811066,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758357060
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 3rd shift clock in done / clock out done, next day 3rd or any shift (show clock in) => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        "o": getTimestamp('20-09-2025 06:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 03:20 PM', 10));
OutPut =>

  dayDifference_ % {
    buttonText: 'Clock In',
    enabled: true,
    action: 'clock-in',
    shiftId: 'B',
    shiftInTime: 1758756680,
    facId: 1,
    missedEntries: [],
    day: 1758306600,
    shiftSt: 1758357060
  }// ------------------------------------------------------
// 3. diff = 1
// previous day 3rd shift clock in done / clock out not done, next day 3rd or any shift (show clock in)   => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 06:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 03:20 PM', 10));
OutPut =>

  dayDifference_$ {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758756900,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758357060
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 3rd shift clock in done, next day previous day shift continues overnight, show (clock out) => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 06:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 06:20 AM', 10));
OutPut =>

  dayDifference_1 {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'C',
          shiftInTime: 1758757079,
            facId: 1,
              missedEntries: [],
                day: 1758220200
}
// ------------------------------------------------------
// 3. diff = 1
// previous day 3rd shift clock in done and clock out done, next day previous day shift continues overnight, show (clock out)  => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 06:50 AM', 10));
OutPut =>

  dayDifference_1!! {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'C',
          shiftInTime: 1758757203,
            facId: 1,
              missedEntries: [],
                day: 1758306600
}
// ------------------------------------------------------
//4. Day diff = 0
// shift clock in done / clock out done, 2nd or 3 rd shift (show clock in)   => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('19-09-2025 03:00 PM', 10));
OutPut =>
  dayDifference - 0 {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758757374,
            facId: 1,
              missedEntries: [],
                day: 1758220200,
                  shiftSt: 1758270660
}
// ------------------------------------------------------
//4. Day diff = 0
// 2nd shift clock in done / clock out done, 3 rd shift (show clock in)   => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        "i": getTimestamp('19-09-2025 03:00 PM', 10),
        "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('19-09-2025 09:20 PM', 10));
OutPut =>
  dayDifference - 0 {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'C',
          shiftInTime: 1758757490,
            facId: 1,
              missedEntries: [],
                day: 1758220200,
                  shiftSt: 1758295860
}
// ------------------------------------------------------
//4. Day diff = 0
// 1st or 2nd shift clock in done and clock out not done, next shifth (show clock out)    => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:50 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('19-09-2025 03:20 PM', 10));
OutPut =>
  dayDifference - 0 {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'B',
          shiftInTime: 1758757614,
            facId: 1,
              missedEntries: [
                { shiftId: 'A', o: 1758270600 },
                { shiftId: 'B', i: 1758270660, mins: 419 }
              ],
                day: 1758220200
}
// ------------------------------------------------------
//4. Day diff = 0
// any shift clock in done and clock out done, in the same shift (show clock out)  => Pass
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        "i": getTimestamp('19-09-2025 03:00 PM', 10),
        "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('19-09-2025 08:50 PM', 10));
OutPut =>
  dayDifference - 0 {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'B',
          shiftInTime: 1758757723,
            facId: 1,
              missedEntries: [],
                day: 1758220200
}
// ------------------------------------------------------
//5. Midnight Shift  => Pass
// A Shift only ClockIn
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 06:20 AM', 10));
OutPut =>
  dayDifference_# {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'C',
          shiftInTime: 1758781972,
            facId: 1,
              missedEntries: [
                { shiftId: 'A', o: 1758357000 },
                { shiftId: 'C', i: 1758295860, mins: 599 }
              ],
                day: 1758220200
}
// ------------------------------------------------------
//4. Midnight Shift  => Pass
// B Shift only ClockIn
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 06:20 AM', 10));
OutPut =>
  dayDifference_# {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'C',
          shiftInTime: 1758786856,
            facId: 1,
              missedEntries: [
                { shiftId: 'B', o: 1758382200 },
                { shiftId: 'C', i: 1758295860, mins: 599 }
              ],
                day: 1758220200
}
// ------------------------------------------------------
//4. Midnight Shift  => Pass
// C Shift only ClockIn
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        "i": getTimestamp('19-09-2025 03:00 PM', 10),
        "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 08:20 AM', 10));
OutPut =>
  dayDifference_1!! {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'A',
          shiftInTime: 1758809722,
            facId: 1,
              missedEntries: [
                {
                  shiftId: 'C',
                  o: 1758331800,
                  day: Moment < 2025 -09 - 20T00:00:00+05: 30>
    },
                { shiftId: 'A', i: 1758331860, mins: 419 }
              ],
                day: 1758306600
}
// ------------------------------------------------------
//4. Midnight Shift  => Pass 
// PreviousDay A Shift only ClockIn done next day C shift clockin
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 01:20 AM', 10));
OutPut =>
  dayDifference_# {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'C',
          shiftInTime: 1758809872,
            facId: 1,
              missedEntries: [
                { shiftId: 'A', o: 1758357000 },
                { shiftId: 'C', i: 1758295860, mins: 599 }
              ],
                day: 1758220200
}
// ------------------------------------------------------
//4. Midnight Shift  => Pass 
// PreviousDay B Shift only ClockIn done next day C shift clockin
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        // "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 01:20 AM', 10));
OutPut =>
  dayDifference_# {
  buttonText: 'Clock Out',
    enabled: true,
      action: 'clock-out',
        shiftId: 'C',
          shiftInTime: 1758810001,
            facId: 1,
              missedEntries: [
                { shiftId: 'B', o: 1758382200 },
                { shiftId: 'C', i: 1758295860, mins: 599 }
              ],
                day: 1758220200
}
// ------------------------------------------------------
//4. Midnight Shift  => Pass 
// PreviousDay C Shift only ClockIn done next day B shift clockin
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        // "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};
InputTime = (getTimestamp('20-09-2025 02:20 PM', 10));
OutPut =>
  dayDifference_1!! {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758810491,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758357060
}
// ------------------------------------------------------
//4. Midnight Shift  => Pass 
// PreviousDay C Shift ClockIn & ClockOut Done Next B Shift ClockIn
// ------------------------------------------------------
let attendanceData = {
  "day": getTimestamp('19-09-2025 12:00 AM', 10),
  // "day": getTimestamp('03-08-2025 12:00 AM', 10),
  "mIdx": 2507,
  "cId": 73,
  "uId": 85,
  "data": {
    "1": {//facility
      "C": {//shift
        "i": getTimestamp('19-09-2025 09:05 PM', 10),
        "o": getTimestamp('20-09-2025 05:45 AM', 10)
      },
      "A": {
        // "i": getTimestamp('19-09-2025 07:19 AM', 10),
        // "o": getTimestamp('19-09-2025 01:47 PM', 10),
      },
      "B": {
        // "i": getTimestamp('19-09-2025 03:00 PM', 10),
        // "o": getTimestamp('19-09-2025 08:40 PM', 10),
      }
    }
  }
};

InputTime = (getTimestamp('20-09-2025 02:20 PM', 10));
OutPut =>
  dayDifference_1!! {
  buttonText: 'Clock In',
    enabled: true,
      action: 'clock-in',
        shiftId: 'B',
          shiftInTime: 1758810951,
            facId: 1,
              missedEntries: [],
                day: 1758306600,
                  shiftSt: 1758357060
}