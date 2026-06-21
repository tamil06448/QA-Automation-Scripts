// export function getShiftHoursFromTimestamps(shift) {
//   const startDate = new Date(shift.st);
//   const endDate = new Date(shift.et);
//   return {
//     stHR: startDate.getHours(),
//     stMin: startDate.getMinutes(),
//     etHR: endDate.getHours(),
//     etMin: endDate.getMinutes()
//   };
// }

// export function getAttendanceButtonState({ attendanceData, facilityId, liveShifts, currentTimeEpoch }) {
//   const currentDate = new Date(currentTimeEpoch * 1000);
//   const year = currentDate.getFullYear();
//   const month = currentDate.getMonth();
//   const date = currentDate.getDate();

//   let currentShiftId = null;
//   const shiftKeys = Object.keys(liveShifts);
//   const shiftTimes = {};

//   for (const shiftId of shiftKeys) {
//     const shift = liveShifts[shiftId];
//     const { stHR, stMin, etHR, etMin } = getShiftHoursFromTimestamps(shift);

//     let start = new Date(year, month, date, stHR, stMin).getTime() / 1000;
//     let end = new Date(year, month, date, etHR, etMin).getTime() / 1000;

//     if (end <= start) {
//       end += 86400;
//       if (currentTimeEpoch < start) {
//         start -= 86400;
//         end -= 86400;
//       }
//     }

//     shiftTimes[shiftId] = { start, end };

//     if (currentTimeEpoch >= (start - 900) && currentTimeEpoch <= end) {
//       currentShiftId = shiftId;
//     }
//   }

//   if (!currentShiftId) {
//     return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId };
//   }

//   const userShifts = attendanceData?.data?.[facilityId] || {};
//   const attendedShifts = [];
//   for (const [shiftId, shiftData] of Object.entries(userShifts)) {
//     if (shiftData.i || shiftData.o) {
//       attendedShifts.push({ shiftId, i: shiftData.i ?? null, o: shiftData.o ?? null });
//     }
//   }

//   attendedShifts.sort((a, b) => b.i - a.i);
//   const lastShiftData = attendedShifts[0] || {};
//   const lastShiftId = lastShiftData.shiftId;
//   const clockedIn = !!lastShiftData.i;
//   const clockedOut = !!lastShiftData.o;

//   const currentDayStart = new Date(year, month, date).getTime() / 1000;
//   const currentDayEnd = currentDayStart + 86400;
//   const shiftEntry = userShifts?.[currentShiftId];
//   const hasClockedInCurrentShift = shiftEntry?.i >= currentDayStart && shiftEntry?.i < currentDayEnd;

//   const currentShift = shiftTimes[currentShiftId];
//   const lastShift = shiftTimes[lastShiftId] || {};
//   const shiftIndexDiff = shiftKeys.indexOf(currentShiftId) - shiftKeys.indexOf(lastShiftId);
//   const currentShiftStartCheck = currentTimeEpoch >= (currentShift.start - 900);
//   const currentShiftEndCheck = currentTimeEpoch >= (currentShift.end - 900);
//   const lastShiftEndCheck = lastShift.end ? currentTimeEpoch >= (lastShift.end - 900) : false;

//   const isEligibleForClockOut = currentShiftId === lastShiftId
//     ? currentShiftEndCheck
//     : shiftIndexDiff === 1
//       ? lastShiftEndCheck || currentShiftEndCheck
//       : true;

//   const lastClockOutDate = lastShiftData?.o ? new Date(lastShiftData.o * 1000) : null;
//   const currentDateObj = new Date(currentTimeEpoch * 1000);
//   const isNewDayAfterLastShift = lastClockOutDate &&
//     (
//       currentDateObj.getFullYear() > lastClockOutDate.getFullYear() ||
//       (currentDateObj.getFullYear() === lastClockOutDate.getFullYear() &&
//         currentDateObj.getMonth() > lastClockOutDate.getMonth()) ||
//       (currentDateObj.getFullYear() === lastClockOutDate.getFullYear() &&
//         currentDateObj.getMonth() === lastClockOutDate.getMonth() &&
//         currentDateObj.getDate() > lastClockOutDate.getDate())
//     ) &&
//     clockedOut && !hasClockedInCurrentShift;

//   if (isNewDayAfterLastShift && currentShiftStartCheck) {
//     return { buttonText: 'Clock In', enabled: true, action: 'clock-in', shiftId: currentShiftId };
//   }

//   if (clockedIn && !clockedOut && shiftIndexDiff > 2) {
//     return { buttonText: 'Clock In', enabled: true, action: 'clock-in', shiftId: currentShiftId };
//   }

//   if (clockedIn && !clockedOut && isEligibleForClockOut) {
//     return { buttonText: 'Clock Out', enabled: true, action: 'clock-out', shiftId: currentShiftId };
//   }

//   if (
//     clockedIn && clockedOut && shiftIndexDiff === 1 &&
//     !hasClockedInCurrentShift && currentShiftEndCheck
//   ) {
//     return { buttonText: 'Clock Out', enabled: true, action: 'clock-out', shiftId: currentShiftId };
//   }

//   if (clockedOut) {
//     if (hasClockedInCurrentShift) {
//       return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId };
//     }
//     return { buttonText: 'Clock In', enabled: currentShiftStartCheck, action: 'clock-in', shiftId: currentShiftId };
//   }

//   if (hasClockedInCurrentShift) {
//     return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId };
//   }

//   return { buttonText: 'Clock In', enabled: currentShiftStartCheck, action: 'clock-in', shiftId: currentShiftId };
// }

// module.exports = {
//   getShiftHoursFromTimestamps,
//   getAttendanceButtonState
// };



function getShiftHoursFromTimestamps(shift) {
  const startDate = new Date(shift.st);
  const endDate = new Date(shift.et);
  return {
    stHR: startDate.getHours(),
    stMin: startDate.getMinutes(),
    etHR: endDate.getHours(),
    etMin: endDate.getMinutes()
  };
}

// function getAttendanceButtonState({ attendanceData, facilityId, liveShifts, currentTimeEpoch }) {
//   const currentDate = new Date(currentTimeEpoch * 1000);
//   const year = currentDate.getFullYear();
//   const month = currentDate.getMonth();
//   const date = currentDate.getDate();

//   let currentShiftId = null;
//   const shiftKeys = Object.keys(liveShifts);
//   const shiftTimes = {};

//   for (const shiftId of shiftKeys) {
//     const shift = liveShifts[shiftId];
//     const { stHR, stMin, etHR, etMin } = getShiftHoursFromTimestamps(shift);

//     let start = new Date(year, month, date, stHR, stMin).getTime() / 1000;
//     let end = new Date(year, month, date, etHR, etMin).getTime() / 1000;

//     if (end <= start) {
//       end += 86400;
//       if (currentTimeEpoch < start) {
//         start -= 86400;
//         end -= 86400;
//       }
//     }

//     shiftTimes[shiftId] = { start, end };

//     if (currentTimeEpoch >= (start - 900) && currentTimeEpoch <= end) {
//       currentShiftId = shiftId;
//     }
//   }

//   if (!currentShiftId) {
//     return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId };
//   }

//   const userShifts = attendanceData?.data?.[facilityId] || {};
//   const attendedShifts = [];
//   for (const [shiftId, shiftData] of Object.entries(userShifts)) {
//     if (shiftData.i || shiftData.o) {
//       attendedShifts.push({ shiftId, i: shiftData.i ?? null, o: shiftData.o ?? null });
//     }
//   }

//   attendedShifts.sort((a, b) => b.i - a.i);
//   const lastShiftData = attendedShifts[0] || {};
//   const lastShiftId = lastShiftData.shiftId;
//   const clockedIn = !!lastShiftData.i;
//   const clockedOut = !!lastShiftData.o;

//   const currentDayStart = new Date(year, month, date).getTime() / 1000;
//   const currentDayEnd = currentDayStart + 86400;
//   const shiftEntry = userShifts?.[currentShiftId];
//   const hasClockedInCurrentShift = shiftEntry?.i >= currentDayStart && shiftEntry?.i < currentDayEnd;

//   const currentShift = shiftTimes[currentShiftId];
//   const lastShift = shiftTimes[lastShiftId] || {};
//   const shiftIndexDiff = shiftKeys.indexOf(currentShiftId) - shiftKeys.indexOf(lastShiftId);
//   const currentShiftStartCheck = currentTimeEpoch >= (currentShift.start - 900);
//   const currentShiftEndCheck = currentTimeEpoch >= (currentShift.end - 900);
//   const lastShiftEndCheck = lastShift.end ? currentTimeEpoch >= (lastShift.end - 900) : false;

//   const isEligibleForClockOut = currentShiftId === lastShiftId
//     ? currentShiftEndCheck
//     : shiftIndexDiff === 1
//       ? lastShiftEndCheck || currentShiftEndCheck
//       : true;

//   const lastClockOutDate = lastShiftData?.o ? new Date(lastShiftData.o * 1000) : null;
//   const currentDateObj = new Date(currentTimeEpoch * 1000);
//   const isNewDayAfterLastShift = lastClockOutDate &&
//     (
//       currentDateObj.getFullYear() > lastClockOutDate.getFullYear() ||
//       (currentDateObj.getFullYear() === lastClockOutDate.getFullYear() &&
//         currentDateObj.getMonth() > lastClockOutDate.getMonth()) ||
//       (currentDateObj.getFullYear() === lastClockOutDate.getFullYear() &&
//         currentDateObj.getMonth() === lastClockOutDate.getMonth() &&
//         currentDateObj.getDate() > lastClockOutDate.getDate())
//     ) &&
//     clockedOut && !hasClockedInCurrentShift;

//   if (isNewDayAfterLastShift && currentShiftStartCheck) {
//     return { buttonText: 'Clock In', enabled: true, action: 'clock-in', shiftId: currentShiftId };
//   }

//   if (clockedIn && !clockedOut && shiftIndexDiff > 2) {
//     return { buttonText: 'Clock In', enabled: true, action: 'clock-in', shiftId: currentShiftId };
//   }

//   if (clockedIn && !clockedOut && isEligibleForClockOut) {
//     return { buttonText: 'Clock Out', enabled: true, action: 'clock-out', shiftId: currentShiftId };
//   }

//   if (
//     clockedIn && clockedOut && shiftIndexDiff === 1 &&
//     !hasClockedInCurrentShift && currentShiftEndCheck
//   ) {
//     return { buttonText: 'Clock Out', enabled: true, action: 'clock-out', shiftId: currentShiftId };
//   }

//   if (clockedOut) {
//     if (hasClockedInCurrentShift) {
//       return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId };
//     }
//     return { buttonText: 'Clock In', enabled: currentShiftStartCheck, action: 'clock-in', shiftId: currentShiftId };
//   }

//   if (hasClockedInCurrentShift) {
//     return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId };
//   }

//   return { buttonText: 'Clock In', enabled: currentShiftStartCheck, action: 'clock-in', shiftId: currentShiftId };
// }

let displayInOutObj = {};

function setDisplayInOutObj(obj) {
  displayInOutObj = obj;
}

function getAttendanceButtonState({
    attendanceData,
    facilityId,
    liveShifts,
    currentTimeEpoch
  }) {
    console.log(" attendanceData ", attendanceData, " facilityId ", facilityId, " liveShifts ", liveShifts, " currentTimeEpoch ", currentTimeEpoch)
    const currentDate = new Date(currentTimeEpoch * 1000);
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = currentDate.getDate();
 
    let currentShiftId = null;
    const shiftKeys = Object.keys(liveShifts);
    const shiftTimes = {};
 
    // 🔁 Build shift timings and determine current shift
    for (const shiftId of shiftKeys) {
      const shift = liveShifts[shiftId];
      const { stHR, stMin, etHR, etMin } = getShiftHoursFromTimestamps(shift);
 
      let start = new Date(year, month, date, stHR, stMin).getTime() / 1000;
      let end = new Date(year, month, date, etHR, etMin).getTime() / 1000;
 
      // Handle overnight shift
      if (end <= start) {
        end += 24 * 3600;
        if (currentTimeEpoch < start) {
          start -= 24 * 3600;
          end -= 24 * 3600;
        }
      }
 
      shiftTimes[shiftId] = { start, end };
 
      // ✅ Allow detection from 15 min before shift start to end
      // if (currentTimeEpoch >= (start - 900) && currentTimeEpoch <= end) {
      if (currentTimeEpoch >= start && currentTimeEpoch <= end) {
        currentShiftId = shiftId;
      }
    }
 
    if (!currentShiftId) {
      return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId, facId: facilityId };
    }
 
    const userShifts = attendanceData?.data?.[facilityId] || {};
 
    // ✅ Flatten nested shifts and sort by latest clock-in
    const attendedShifts = [];
    for (const [shiftId, shiftData] of Object.entries(userShifts)) {
      if (shiftData.i || shiftData.o) {
        attendedShifts.push({
          shiftId,
          i: shiftData.i ?? null,
          o: shiftData.o ?? null
        });
      }
    }
 
    attendedShifts.sort((a, b) => b.i - a.i);
 
    const lastShiftData = attendedShifts[0] || {};
    const lastShiftId = lastShiftData.shiftId;
    const clockedIn = !!lastShiftData.i;
    const clockedOut = !!lastShiftData.o;
 
 
    const shiftDurationMins = shiftTimes[lastShiftId]
      ? Math.round((shiftTimes[lastShiftId].end - shiftTimes[lastShiftId].start) / 60)
      : null;
 
    if (lastShiftData?.o) {
      setDisplayInOutObj({
        type: 'Clock Out',
        value: lastShiftData.o * 1000,
        shiftDurationMins
      })
      console.log("Clock Out:", new Date(lastShiftData.o * 1000).toLocaleString());
    } else if (lastShiftData?.i) {
      setDisplayInOutObj({
        type: 'Clock In',
        value: lastShiftData.i * 1000,
        shiftDurationMins
      })
      console.log("Clock In:", new Date(lastShiftData.i * 1000).toLocaleString());
    }
    // const hasClockedInCurrentShift = !!userShifts[currentShiftId]?.i;
 
    const currentDayStart = new Date(year, month, date, 0, 0, 0).getTime() / 1000;
    const currentDayEnd = currentDayStart + 86400;
 
    // const hasClockedInCurrentShift = !!Object.values(userShifts?.[currentShiftId] || {}).find(entry =>
    //   entry?.i >= currentDayStart && entry?.i < currentDayEnd
    // );
 
    const shiftEntry = userShifts?.[currentShiftId];
 
    const hasClockedInCurrentShift =
      shiftEntry?.i >= currentDayStart &&
      shiftEntry?.i < currentDayEnd;
    const currentShift = shiftTimes[currentShiftId];
    const currentShiftStartTime = currentShift?.start ?? null;
    const lastShift = shiftTimes[lastShiftId] || {};
 
    const shiftIndexDiff = shiftKeys.indexOf(currentShiftId) - shiftKeys.indexOf(lastShiftId);
 
    let shiftNote = '';
 
    if (shiftIndexDiff === 1 && !!lastShiftData?.o && !hasClockedInCurrentShift) {
      shiftNote = 'continuous-second-shift';
    } else if (!lastShiftData?.i && !lastShiftData?.o) {
      shiftNote = 'first-shift';
    } else if (shiftIndexDiff > 1) {
      shiftNote = 'missed-previous-shifts';
    } else {
      shiftNote = 'regular-shift';
    }
 
    // ✅ Time checks
    const currentShiftStartCheck = currentTimeEpoch >= (currentShift.start - 900);
    const currentShiftEndCheck = currentTimeEpoch >= (currentShift.end - 900);
    const lastShiftEndCheck = lastShift.end ? currentTimeEpoch >= (lastShift.end - 900) : false;
 
    const isEligibleForClockOut =
      currentShiftId === lastShiftId
        ? currentShiftEndCheck
        : shiftIndexDiff === 1
          ? lastShiftEndCheck || currentShiftEndCheck
          : true;
 
    // ✅ New: If all previous shift done, now a new day and no entry yet → allow clock in
    const lastClockOutDate = lastShiftData?.o ? new Date(lastShiftData.o * 1000) : null;
    const currentDateObj = new Date(currentTimeEpoch * 1000);
 
    const isNewDayAfterLastShift =
      lastClockOutDate &&
      (
        currentDateObj.getFullYear() > lastClockOutDate.getFullYear() ||
        (currentDateObj.getFullYear() === lastClockOutDate.getFullYear() &&
          currentDateObj.getMonth() > lastClockOutDate.getMonth()) ||
        (currentDateObj.getFullYear() === lastClockOutDate.getFullYear() &&
          currentDateObj.getMonth() === lastClockOutDate.getMonth() &&
          currentDateObj.getDate() > lastClockOutDate.getDate())
      ) &&
      clockedOut && !hasClockedInCurrentShift;
 
    if (isNewDayAfterLastShift && currentShiftStartCheck) {
      return { buttonText: 'Clock In', enabled: true, action: 'clock-in', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
    }
 
    // ✅ Case 1: missed 2+ shifts → force Clock In
    if (clockedIn && !clockedOut && shiftIndexDiff > 2) {
      return { buttonText: 'Clock In', enabled: true, action: 'clock-in', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
    }
 
    // ✅ Case 2/4: still clocked in, shift end approaching → allow Clock Out
    if (clockedIn && !clockedOut && isEligibleForClockOut) {
      return { buttonText: 'Clock Out', enabled: true, action: 'clock-out', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
    }
 
    // ✅ Case: finished shift 1, now in shift 2 end, forgot to clock in → allow clock out
    if (
      clockedIn &&
      clockedOut &&
      shiftIndexDiff === 1 &&
      !hasClockedInCurrentShift &&
      currentShiftEndCheck
    ) {
      return { buttonText: 'Clock Out', enabled: true, action: 'clock-out', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
    }
 
    // ✅ Case: fully clocked previous shift → allow Clock In (unless already clocked in current)
    if (clockedOut) {
      if (hasClockedInCurrentShift) {
        return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
      }
      return { buttonText: 'Clock In', enabled: currentShiftStartCheck, action: 'clock-in', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
    }
 
    // ✅ Default: no prior entry → allow Clock In if in clock-in window
    if (hasClockedInCurrentShift) {
      return { buttonText: 'Clock In', enabled: false, action: 'clock-in', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };
    }
 
    return { buttonText: 'Clock In', enabled: currentShiftStartCheck, action: 'clock-in', shiftId: currentShiftId, shiftNote, shiftInTime: currentShiftStartTime, facId: facilityId };

    return displayInOutObj;
  }


 

module.exports = {
  getShiftHoursFromTimestamps,
  getAttendanceButtonState
};
