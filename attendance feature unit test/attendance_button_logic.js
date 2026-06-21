const moment = require('moment');
module.exports = { getAttendanceButtonState };

function dayKey(epochSec, offsetMin) {
  // epochSec -> epochSec of local midnight using offsetMin
  return moment(epochSec * 1000).utcOffset(offsetMin).startOf('day').valueOf() / 1000;
}

function dayStartMoment(epochSec, offsetMin) {
  // returns a moment() at local midnight for the given epochSec
  return moment(epochSec * 1000).utcOffset(offsetMin).startOf('day');
}

// function getAttendanceButtonState({ attendanceData, facilityId, liveShifts, currentTimeEpoch }) {
//   // const currentDate = new Date(currentTimeEpoch * 1000);
//   // const year = currentDate.getFullYear();
//   // const month = currentDate.getMonth();
//   // const date = currentDate.getDate();

//   let next_action = {};
//   try {
//     // var cId = req.customerId;
//     // var uId = req.userId;
//     // var query = {};
//     // query["cId"] = cId
//     // query["uId"] = uId

//     // let options = {
//     //   sort: { day: -1 },
//     //   limit: 1
//     // }

//     // var attendanceData = await mongoCrud.listOfObjects("attendance", query, {}, options);
//     // attendanceData = attendanceData?.[0] || {};
//     // let facilityId = req.body.facilityId;
//     // let liveShifts = req.body.liveShifts;
//     // let currentTimeEpoch = req.body.currentTimeEpoch;
//     const currentDate = new Date(currentTimeEpoch * 1000);
//     const year = currentDate.getFullYear();
//     const month = currentDate.getMonth();
//     const date = currentDate.getDate();

//     // Sort shifts
//     const shiftKeys = Object.keys(liveShifts).sort((a, b) => liveShifts[a].st - liveShifts[b].st);
//     const shiftTimes = {};
//     let currentShiftId = null;

//     // Build shift times
//     const activeShifts = [];
//     for (const shiftId of shiftKeys) {
//       const shift = liveShifts[shiftId];
//       const { stHR, stMin, etHR, etMin } = getShiftHoursFromTimestamps(shift);

//       let start = new Date(year, month, date, stHR, stMin).getTime() / 1000;
//       let end = new Date(year, month, date, etHR, etMin).getTime() / 1000;

//       // Overnight adjustment
//       if (end <= start) {
//         end += 86400;
//         if (currentTimeEpoch < start) {
//           start -= 86400;
//           end -= 86400;
//         }
//       }

//       shiftTimes[shiftId] = { start, end };

//       if (currentTimeEpoch >= start && currentTimeEpoch < end) {
//         currentShiftId = shiftId;
//         //activeShifts.push({ shiftId, start });
//       }
//       // if (activeShifts.length > 1) {
//       //   // Choose the shift that started most recently
//       //   currentShiftId = activeShifts.sort((a, b) => b.start - a.start)[0].shiftId;
//       // }    
//       // console.log('current shift ', currentShiftId);
//     }

//     // Case 0: No current shift
//     let next_action = {}
//     if (!currentShiftId) {
//       next_action = { buttonText: 'No Action', enabled: false, action: 'none', info: "No active shift!", shiftId: null, facilityId, missedEntries: [] };
//       // res.send(next_action);
//       console.log("next_action", next_action);
//     }

//     const currentShiftTiming = shiftTimes[currentShiftId];
//     const lastAttendance = attendanceData?.data?.[facilityId] || {};
//     const attendedShifts = Object.entries(lastAttendance)
//       .map(([id, data]) => ({ shiftId: id, ...data }))
//       .filter(d => d.i)
//       .sort((a, b) => b.i - a.i);

//     const lastShiftData = attendedShifts[0] || {};
//     const lastShiftId = lastShiftData.shiftId;
//     const lastClockOut = lastShiftData.o || null;
//     const lastClockIn = lastShiftData.i || null;

//     // ✅ FIXED DAY DIFFERENCE CALCULATION
//     const currentDayMidnight = moment(currentTimeEpoch * 1000).utcOffset(330).startOf('day');
//     const docMidnight = moment(attendanceData.day * 1000).utcOffset(330).startOf('day');
//     const dayDifference = Math.round((currentDayMidnight.valueOf() - docMidnight.valueOf()) / 86400000);

//     const missedEntries = [];
//     const timeToEnd = currentShiftTiming.end - currentTimeEpoch;

//     function button(text, enabled, action, shiftId, facilityId, missedEntries, day) {
//       if (action === 'clock-in') {
//         return {
//           buttonText: text,
//           enabled,
//           action,
//           shiftId,
//           shiftInTime: Math.floor(Date.now() / 1000),
//           facId: facilityId,
//           missedEntries,
//           day: day.valueOf() / 1000,
//           shiftSt: shiftTimes[shiftId].start
//         };
//       } else {
//         return {
//           buttonText: text,
//           enabled,
//           action,
//           shiftId,
//           shiftInTime: Math.floor(Date.now() / 1000),
//           facId: facilityId,
//           missedEntries,
//           day: day.valueOf() / 1000,
//         };
//       }
//     }

//     // ================= Decision Tree =================

//     // Case 1: No data  
//     if (!lastShiftData.shiftId) {
//       console.log('no prev. data, new user clock in')
//       next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//       // res.send(next_action);
//       console.log("next_action-lastShiftData", next_action);
//     }

//     // Case 2: Day difference >= 2  
//     if (dayDifference >= 2) {
//       console.log('old data > 2 days ')
//       next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//       // res.send(next_action);
//       console.log("next_action-dayDifference", next_action);
//     }

//     const currentIndex = shiftKeys.indexOf(currentShiftId);
//     const lastIndex = shiftKeys.indexOf(lastShiftId);
//     const shiftIndexDiff = currentIndex - lastIndex;
//     const shiftDistance = Math.abs(shiftIndexDiff);



//     // Case 3: Day difference  = 1,
//     // 3.1 clock in not found, clock out found in last attendance
//     // if (dayDifference === 1) {
//     //   if (shiftDistance > 0) {
//     //     if (!lastClockOut) {
//     //       const shiftLen = Object.keys(liveShifts).length;
//     //       const isConsecutive = (shiftIndexDiff < 0 && (shiftDistance === (shiftLen - 1)));
//     //       if (isConsecutive) {
//     //         console.log('day diff isConsecutive ', isConsecutive);
//     //         //mins = (shiftTimes[lastShiftId].end - shiftTimes[lastShiftId].start) / 60;
//     //         //missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end, mins: mins });
//     //         missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end });
//     //         mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
//     //         missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins: mins });
//     //         next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//     //         // if (timeToEnd <= 900) {
//     //         //   mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
//     //         //   missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins:mins });
//     //         //   return button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//     //         // } else {
//     //         //   return button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//     //         // }      
//     //       } else {
//     //         next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//     //       }
//     //     } else {
//     //       next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//     //     }
//     //   } else {
//     //     // shift starts from previous day night, still continues
//     //     if (!lastClockOut) {
//     //       if ((currentTimeEpoch - lastClockIn) > 300)
//     //         next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, docMidnight);
//     //     } else if ((currentTimeEpoch - lastClockOut) > 300) {
//     //       next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//     //     }
//     //   }
//     //   res.send(next_action);      
//     // }
//     if (dayDifference === 1) {
//       // compute day-keys using the provided zoneOffset
//       const lastInDayKey = lastClockIn ? dayKey(lastClockIn, 330) : null;
//       const currentShiftDayKey = dayKey(shiftTimes[currentShiftId].start, 330);
//       const isSameLocalDay = lastInDayKey && (lastInDayKey === currentShiftDayKey);


//       // if (shiftDistance > 0) {
//       if (isSameLocalDay) {
//         if (!lastClockOut) {
//           // Allow Clock Out if the current shift's "start day" equals the day of last clock-in (overnight allowance)

//           // Also keep your original wrap rule (last shift yesterday -> first shift today)
//           const shiftLen = Object.keys(liveShifts).length;
//           const isConsecutiveWrap = (shiftIndexDiff < 0 && (shiftDistance === (shiftLen - 1)));

//           if (isSameLocalDay || isConsecutiveWrap) {
//             // Backfill: close previous open shift and open current shift
//             if (shiftTimes[lastShiftId]) {
//               missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end });
//             }
//             if (shiftTimes[currentShiftId]) {
//               const mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
//               missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins });
//             }

//             // Use the current shift's local "day" for continuity
//             // const currentShiftDayMoment = dayStartMoment(shiftTimes[currentShiftId].start, zoneOffset);
//             const currentShiftDayMoment = dayStartMoment(shiftTimes[currentShiftId].start, 330);

//             next_action = button(
//               'Clock Out',
//               true,
//               'clock-out',
//               currentShiftId,
//               facilityId,
//               missedEntries,
//               currentShiftDayMoment
//             );
//             console.log("dayDifference_#", next_action)
//           } else {
//             next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//             console.log("dayDifference_$", next_action)
//           }
//         } else {
//           next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           console.log("dayDifference_%", next_action)
//         }
//       } else {
//         // same shift continuing from previous day night
//         // if (!lastClockOut) {
//         //   if ((currentTimeEpoch - lastClockIn) > 300) {
//         //     next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, docMidnight);
//         //     console.log("dayDifference_1",next_action)
//         //   }
//         // } else if ((currentTimeEpoch - lastClockOut) > 300) {
//         //   next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//         //   console.log("dayDifference_1!!",next_action)
//         // }
//         const shiftLen = Object.keys(liveShifts).length;
//         const isConsecutiveWrap = (shiftIndexDiff < 0 && (shiftDistance === (shiftLen - 1)));
//         if (isConsecutiveWrap && !lastClockOut) {
//           if (shiftTimes[lastShiftId]) {
//             missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end, day: dayStartMoment(shiftTimes[lastShiftId].end, 330) });
//           }
//           if (shiftTimes[currentShiftId]) {
//             const mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
//             missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins });
//           }
//           next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           console.log("dayDifference_1!!", next_action)
//         }
//         else {
//           next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           console.log("dayDifference_1!!", next_action)
//         }

//       }

//       // return res.send(next_action);
//       console.log("next_action$", next_action);
//     }

//     if (dayDifference === 0) {
//       if (shiftDistance > 0) {
//         const isConsecutive = (shiftIndexDiff > 0 && shiftDistance === 1)
//         if (isConsecutive && !lastClockOut) {
//           //mins = (shiftTimes[lastShiftId].end - shiftTimes[lastShiftId].start) / 60;
//           missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end });
//           mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
//           missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins: mins });
//           next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           console.log("next_action[Clock Out]", next_action)
//           // return timeToEnd <= 900
//           //   ? button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight)
//           //   : button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//         } else {
//           next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           console.log("next_action[Clock In]", next_action)
//         }
//       } else {
//         // in same shift of last clock in
//         if (!lastClockOut) {
//           if ((currentTimeEpoch - lastClockIn) > 300)
//             next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           console.log("next_action[Clock Out-2]", next_action)
//         } else if ((currentTimeEpoch - lastClockOut) > 300) {
//           next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           // next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
//           // console.log("next_action[Clock In-2]", next_action)
//         }
//       }
//       // res.send(next_action);
//       console.log("dayDifference-0", next_action);
//     }
//   } catch (err) {
//     console.error("Error in getAttendanceButtonState:", err);
//     // return a safe fallback that signals “no action”
//     next_action = { buttonText: 'No Action', enabled: false, action: 'none', info: "No active shift!", shiftId: null, facilityId, missedEntries: [] };
//     // res.send(next_action);
//     console.log("next_action!", next_action);
//   }
// }
function getAttendanceButtonState({ attendanceData, facilityId, liveShifts, currentTimeEpoch }) {
  // const currentDate = new Date(currentTimeEpoch * 1000);
  // const year = currentDate.getFullYear();
  // const month = currentDate.getMonth();
  // const date = currentDate.getDate();

  let next_action = {};
  try {
    // var cId = req.customerId;
    // var uId = req.userId;
    // var query = {};
    // query["cId"] = cId
    // query["uId"] = uId

    // let options = {
    //   sort: { day: -1 },
    //   limit: 1
    // }

    // var attendanceData = await mongoCrud.listOfObjects("attendance", query, {}, options);
    // attendanceData = attendanceData?.[0] || {};
    // let facilityId = req.body.facilityId;
    // let liveShifts = req.body.liveShifts;
    // let currentTimeEpoch = req.body.currentTimeEpoch;
    const currentDate = new Date(currentTimeEpoch * 1000);
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const date = currentDate.getDate();

    // Sort shifts
    const shiftKeys = Object.keys(liveShifts).sort((a, b) => liveShifts[a].st - liveShifts[b].st);
    const shiftTimes = {};
    let currentShiftId = null;

    // Build shift times
    const activeShifts = [];
    for (const shiftId of shiftKeys) {
      const shift = liveShifts[shiftId];
      const { stHR, stMin, etHR, etMin } = getShiftHoursFromTimestamps(shift);

      let start = new Date(year, month, date, stHR, stMin).getTime() / 1000;
      let end = new Date(year, month, date, etHR, etMin).getTime() / 1000;

      // Overnight adjustment
      if (end <= start) {
        end += 86400;
        if (currentTimeEpoch < start) {
          start -= 86400;
          end -= 86400;
        }
      }

      shiftTimes[shiftId] = { start, end };

      if (currentTimeEpoch >= start && currentTimeEpoch < end) {
        currentShiftId = shiftId;
        //activeShifts.push({ shiftId, start });
      }
      // if (activeShifts.length > 1) {
      //   // Choose the shift that started most recently
      //   currentShiftId = activeShifts.sort((a, b) => b.start - a.start)[0].shiftId;
      // }    
      // console.log('current shift ', currentShiftId);
    }

    // Case 0: No current shift
    // let next_action = {}
    // if (!currentShiftId) {
    //   next_action = { buttonText: 'No Action', enabled: false, action: 'none', info: "No active shift!", shiftId: null, facilityId, missedEntries: [] };
    //   // res.send(next_action);
    //   console.log("next_action", next_action);
    // }
      // Case 0: No active shift at the moment
    if (!currentShiftId) {
      const next_action = { buttonText: 'No Action', enabled: false, action: 'none', info: "No active shift!", shiftId: null, facilityId, missedEntries: [] };
      return res.send(next_action);
      console.log("currentShiftId", next_action);
    }

    const currentShiftTiming = shiftTimes[currentShiftId];
    const lastAttendance = attendanceData?.data?.[facilityId] || {};
    const attendedShifts = Object.entries(lastAttendance)
      .map(([id, data]) => ({ shiftId: id, ...data }))
      .filter(d => d.i)
      .sort((a, b) => b.i - a.i);

    const lastShiftData = attendedShifts[0] || {};
    const lastShiftId = lastShiftData.shiftId;
    const lastClockOut = lastShiftData.o || null;
    const lastClockIn = lastShiftData.i || null;

    // ✅ FIXED DAY DIFFERENCE CALCULATION
    const currentDayMidnight = moment(currentTimeEpoch * 1000).utcOffset(330).startOf('day');
    const docMidnight = moment(attendanceData.day * 1000).utcOffset(330).startOf('day');
    const dayDifference = Math.round((currentDayMidnight.valueOf() - docMidnight.valueOf()) / 86400000);

    const missedEntries = [];
    const timeToEnd = currentShiftTiming.end - currentTimeEpoch;

    function button(text, enabled, action, shiftId, facilityId, missedEntries, day) {
      if (action === 'clock-in') {
        return {
          buttonText: text,
          enabled,
          action,
          shiftId,
          shiftInTime: Math.floor(Date.now() / 1000),
          facId: facilityId,
          missedEntries,
          day: day.valueOf() / 1000,
          shiftSt: shiftTimes[shiftId].start
        };
      } else {
        return {
          buttonText: text,
          enabled,
          action,
          shiftId,
          shiftInTime: Math.floor(Date.now() / 1000),
          facId: facilityId,
          missedEntries,
          day: day.valueOf() / 1000,
        };
      }
    }

    // ================= Decision Tree =================

    // Case 1: No data  
    if (!lastShiftData.shiftId) {
      console.log('no prev. data, new user clock in')
      next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
      // res.send(next_action);
      console.log("lastShiftData.shiftId", next_action);
    }

    // Case 2: Day difference >= 2  
    if (dayDifference >= 2) {
      console.log('old data > 2 days ')
      next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
      // res.send(next_action);
      console.log("DayDifference2", next_action);
    }

    const currentIndex = shiftKeys.indexOf(currentShiftId);
    const lastIndex = shiftKeys.indexOf(lastShiftId);
    const shiftIndexDiff = currentIndex - lastIndex;
    const shiftDistance = Math.abs(shiftIndexDiff);



    // Case 3: Day difference  = 1,
    // 3.1 clock in not found, clock out found in last attendance
    // if (dayDifference === 1) {
    //   if (shiftDistance > 0) {
    //     if (!lastClockOut) {
    //       const shiftLen = Object.keys(liveShifts).length;
    //       const isConsecutive = (shiftIndexDiff < 0 && (shiftDistance === (shiftLen - 1)));
    //       if (isConsecutive) {
    //         console.log('day diff isConsecutive ', isConsecutive);
    //         //mins = (shiftTimes[lastShiftId].end - shiftTimes[lastShiftId].start) / 60;
    //         //missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end, mins: mins });
    //         missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end });
    //         mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
    //         missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins: mins });
    //         next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
    //         // if (timeToEnd <= 900) {
    //         //   mins = (shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60;
    //         //   missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins:mins });
    //         //   return button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
    //         // } else {
    //         //   return button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
    //         // }      
    //       } else {
    //         next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
    //       }
    //     } else {
    //       next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
    //     }
    //   } else {
    //     // shift starts from previous day night, still continues
    //     if (!lastClockOut) {
    //       if ((currentTimeEpoch - lastClockIn) > 300)
    //         next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, docMidnight);
    //     } else if ((currentTimeEpoch - lastClockOut) > 300) {
    //       next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
    //     }
    //   }
    //   res.send(next_action);      
    // }

    // const isWrap = false;
    const isWrap = true;
    const isLaterSameDay = (currentIndex > lastIndex);     // our same-day rule: any later shift
    const isLaterOrWrap  = isWrap || isLaterSameDay;

    if (dayDifference === 1) {
      const firstShiftId = shiftKeys[0];
      const isFirstShiftToday = (currentIndex === 0);
 
      const overnightEndedThisMorning =
        !lastClockOut &&
        shiftTimes[lastShiftId] &&
        (currentTimeEpoch >= shiftTimes[lastShiftId].end) &&
        // ensure the end actually fell on "today" in local time
        (dayKey(shiftTimes[lastShiftId].end, 330) === dayKey(currentTimeEpoch, 330));
 
      if (shiftDistance > 0) {
        console.log("overnightEndedThisMorning", overnightEndedThisMorning);
        console.log("isFirstShiftToday", isFirstShiftToday);
        console.log("isLaterOrWrap", isLaterOrWrap);
        if (overnightEndedThisMorning && isFirstShiftToday) {
          // close yesterday's open overnight at scheduled end
          missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end });
 
          // open today's first shift at scheduled start
          const mins = Math.floor((shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60);
          missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins });
 
          // const dayMoment = dayStartMoment(shiftTimes[currentShiftId].start, zoneOffset);
          const dayMoment = dayStartMoment(shiftTimes[currentShiftId].start, 330);
          const next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, dayMoment);
          // return res.send(next_action);
          console.log("DayDifference1-Clock Out", next_action);
        }
 
        // NOT the first shift → no exception → Clock In
        const next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
        // return res.send(next_action);
        console.log("DayDifference1-Clock In", next_action);
      } else {
        // same shift continuing across midnight (unchanged)
        if (!lastClockOut) {
          if ((currentTimeEpoch - lastClockIn) > 300) {
            const next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, docMidnight);
            // return res.send(next_action);
            console.log("DayDifference1-lastClockOut", next_action);
          }
        } else if ((currentTimeEpoch - lastClockOut) > 300) {
          const next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
          // return res.send(next_action);
          console.log("DayDifference1-Clock Out", next_action);
        }
        const next_action = button('No Action', false, 'none', currentShiftId, facilityId, missedEntries, currentDayMidnight);
        // return res.send(next_action);
        console.log("DayDifference1-No Action", next_action);
      }
    }

    if (dayDifference === 0) {
      if (shiftDistance > 0) {
        // const isLaterSameDay = (currentIndex > lastIndex);     // our same-day rule: any later shift
        if (!lastClockOut) {
          // close previous open shift at scheduled end
          missedEntries.push({ shiftId: lastShiftId, o: shiftTimes[lastShiftId].end });
          // open the current (later) shift at scheduled start
          const mins = Math.floor((shiftTimes[currentShiftId].end - shiftTimes[currentShiftId].start) / 60);
          missedEntries.push({ shiftId: currentShiftId, i: shiftTimes[currentShiftId].start, mins });
          const next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
          // return res.send(next_action);
          console.log("DayDifference-0-Clock Out", next_action);
        } else {
          const next_action = button('Clock In', true, 'clock-in', currentShiftId, facilityId, missedEntries, currentDayMidnight);
          // return res.send(next_action);
          console.log("DayDifference-0-Clock In", next_action);
        }
      } else {
        // same shift as last clock-in (unchanged)
        if (!lastClockOut) {
          if ((currentTimeEpoch - lastClockIn) > 300) {
            const next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
            // return res.send(next_action);
            console.log("DayDifference-0-lastClockOut", next_action);
          }
        } else if ((currentTimeEpoch - lastClockOut) > 300) {
          const next_action = button('Clock Out', true, 'clock-out', currentShiftId, facilityId, missedEntries, currentDayMidnight);
          // return res.send(next_action);
          console.log("DayDifference-0-Clock Out", next_action);
        }
        const next_action = button('No Action', false, 'none', currentShiftId, facilityId, missedEntries, currentDayMidnight);
        // return res.send(next_action);
        console.log("DayDifference-0-No Action", next_action);
      }
    }
        // Fallback
    const next_action = button('No Action', false, 'none', currentShiftId, facilityId, [], currentDayMidnight);
    // return res.send(next_action);
    console.log("DayDifference-0-No Action", next_action);
 
  } catch (err) {
    console.error("Error in getAttendanceNextActionV2:", err);
    // const facilityId = req.body?.facilityId ?? null;
    const next_action = { buttonText: 'No Action', enabled: false, action: 'none', info: "No active shift!", shiftId: null, facilityId, missedEntries: [] };
    // return res.send(next_action);
    console.log("DayDifference-0-No Action", next_action);
  }
//   } catch (err) {
//     console.error("Error in getAttendanceButtonState:", err);
//     // return a safe fallback that signals “no action”
//     next_action = { buttonText: 'No Action', enabled: false, action: 'none', info: "No active shift!", shiftId: null, facilityId, missedEntries: [] };
//     // res.send(next_action);
//     console.log("next_action!", next_action);
//   }
}
// Helper function to build button object
function button(text, enabled, action, shiftId, facilityId, missedEntries, day) {
  if (action === 'clock-in') {
    return {
      buttonText: text,
      enabled,
      action,
      shiftId,
      shiftInTime: Math.floor(Date.now() / 1000),
      facId: facilityId,
      missedEntries,
      day: day.valueOf() / 1000,
      shiftSt: shiftTimes[shiftId].start
    };
  } else {
    return {
      buttonText: text,
      enabled,
      action,
      shiftId,
      shiftInTime: Math.floor(Date.now() / 1000),
      facId: facilityId,
      missedEntries,
      day: day.valueOf() / 1000,
      shiftSt: shiftTimes[shiftId].start
    };
  }
}

function buttonWithInfo(text, enabled, action, info, shiftId, facilityId, missedEntries, day) {
  if (action === 'clock-in') {
    return {
      buttonText: text,
      enabled,
      action,
      shiftId,
      shiftInTime: Math.floor(Date.now() / 1000),
      facId: facilityId,
      missedEntries,
      day: day.valueOf() / 1000,
      info: info,
      shiftSt: shiftTimes[shiftId].start
    };
  } else {
    return {
      buttonText: text,
      enabled,
      action,
      shiftId,
      shiftInTime: Math.floor(Date.now() / 1000),
      facId: facilityId,
      missedEntries,
      day: day.valueOf() / 1000,
      info: info
    };
  }
}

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


function getTimestamp(dateStr, timestampType) {
  // Step 1: Parse the date and time using native JavaScript Date
  const [datePart, timePart, period] = dateStr.split(' '); // Splitting the date, time, and AM/PM parts
  const [day, month, year] = datePart.split('-');  // Splitting day, month, year
  let [hour, minute] = timePart.split(':');
  hour = parseInt(hour, 10);
  minute = parseInt(minute, 10);  // ✅ Add this line

  if (period === 'PM' && hour !== 12) {
    hour += 12;
  } else if (period === 'AM' && hour === 12) {
    hour = 0;  // Midnight case
  }

  // Create a new Date object using the parsed values
  const date = new Date(year, month - 1, day, hour, minute);  // month is 0-indexed in JavaScript

  // Step 2: Get the timestamp based on the argument
  if (timestampType === 10) {
    return Math.floor(date.getTime() / 1000);  // 10-digit timestamp (seconds)
  } else if (timestampType === 13) {
    return date.getTime();  // 13-digit timestamp (milliseconds)
  } else {
    throw new Error("Invalid timestamp type. Use 10 or 13.");
  }
}

// Helper function to build button object
// function button(text, enabled, action, shiftId, missedEntries, day) {
//   return {
//     buttonText: text,
//     enabled,
//     action,
//     shiftId,
//     shiftInTime: Math.floor(Date.now() / 1000),
//     facId: 1,
//     missedEntries,
//     day: day.valueOf() / 1000
//   };
// }

// function getShiftHoursFromTimestamps(shift) {
//   const startDate = new Date(shift.st);
//   const endDate = new Date(shift.et);

//   return {
//     stHR: startDate.getHours(),
//     stMin: startDate.getMinutes(),
//     etHR: endDate.getHours(),
//     etMin: endDate.getMinutes()
//   };
// }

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

const facilityId = 1;

const liveShifts = {
  "A": { st: getTimestamp("24-07-2025 07:01 AM", 13), et: getTimestamp("24-07-2025 02:00 PM", 13) },
  "B": { st: getTimestamp("24-07-2025 02:01 PM", 13), et: getTimestamp("24-07-2025 09:00 PM", 13) },
  "C": { st: getTimestamp("24-07-2025 09:01 PM", 13), et: getTimestamp("25-07-2025 07:00 AM", 13) },
  // "G": { st: getTimestamp("24-07-2025 10:00 AM", 13), et: getTimestamp("24-07-2025 06:00 PM", 13) },
};

// console.log(" liveShifts ", liveShifts, " attendanceData ", JSON.stringify(attendanceData))

let ts = (getTimestamp('20-09-2025 06:20 AM', 10));
const result = getAttendanceButtonState({ attendanceData: attendanceData, facilityId: facilityId, liveShifts: liveShifts, currentTimeEpoch: ts })
console.log(" result---000 ", result)





// 0. No current shift
// 	return no active shift
// 1. No data
// 	return clock in
// 2. Data exists (day difference calculated between last attendance day midnight 12 to current time's midnight 12)
// 	day difference >= 2,
// 		return clock in
// 	day difference == 1 && !clockout
// 		shiftIndexDiff = current shift index - clock in shift index
// 		if (shiftIndexDiff < 1)
// 			shiftIndexDiff = shiftIndexDiff * -1
// 		shiftIndexDiff == (shiftLen - 1) // overnight shift
// 			add missing clock out
// 			if <= 15 for end
// 				return clock out
// 			else
// 				return clock in
// 		shiftIndexDiff < (shiftLen - 1)
// 			add missing clock out
// 			if <= 15 for end
// 				return clock out
// 			else
// 				return clock in
// 	day difference == 1 && clock out
// 			return clock in
// 	day difference == 0 && !clockout
// 		shiftIndexDiff = current shift index - clock in shift index
// 		shiftIndexDiff > 1
// 			return clock in
// 		shiftIndexDiff == 1
// 			add missing clock out
// 			if <= 15 for end
// 				return clock out
// 			else
// 				return clock in
// 		shiftIndexDiff == 0
// 			if <= 15 for end
// 				return clock out
// 			else
// 				return clock out in <number> minutes
// 	day difference == 0 && clock out
// 		shiftIndexDiff = current shift index - clock out shift index
// 		shiftIndexDiff >= 1
// 			return clock in
// 		else
// 			return nothing
