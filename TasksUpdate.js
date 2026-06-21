const fs = require('fs')


TaskList = []
task1 = {}

task1["desc"] = "No of Up stoke/min (6 - 12)",
    task1["wti"] = "Check no of Upstock/min",
    task1["hti"] = "Check no of Upstock/min",
    task1["action"] = "Correct it",
    task1["expRes"] = "6 - 12",
    task1["eqType"] = "PL1-PMR",
    task1["frequency"] = "Daily"
TaskList.push(task1)

task2 = {}

task2["desc"] = "No of Down stoke/min (6 - 12)",
    task2["wti"] = "Check no of Down stoke/min",
    task2["hti"] = "Check no of Down stoke/min",
    task2["action"] = "Correct it",
    task2["expRes"] = "6 - 12",
    task2["eqType"] = "PL1-PMR",
    task2["frequency"] = "Daily"
TaskList.push(task2)

task3 = {}

task3["desc"] = "Pump stoke condition",
    task3["wti"] = "Check Pump stoke condition",
    task3["hti"] = "Check Pump stoke condition",
    task3["action"] = "Correct it",
    task3["expRes"] = "Ok",
    task3["eqType"] = "PL1-PMR",
    task3["frequency"] = "Daily"
TaskList.push(task3)

task4 = {}

task4["desc"] = "Piston Rod Scrolling marks",
    task4["wti"] = "Check Piston Rod Scrolling marks",
    task4["hti"] = "Check Piston Rod Scrolling marks",
    task4["action"] = "Correct it",
    task4["expRes"] = "Ok",
    task4["eqType"] = "PL1-PMR",
    task4["frequency"] = "Daily"
TaskList.push(task4)

task5 = {}

task5["desc"] = "Throat Seal Leakage",
    task5["wti"] = "Check Throat Seal Leakage",
    task5["hti"] = "Check Throat Seal Leakage",
    task5["action"] = "Correct it",
    task5["expRes"] = "Ok",
    task5["eqType"] = "PL1-PMR",
    task5["frequency"] = "Daily"
TaskList.push(task5)

task6 = {}

task6["desc"] = "Rusting",
    task6["wti"] = "Check Rusting",
    task6["hti"] = "Check Rusting",
    task6["action"] = "Correct it",
    task6["expRes"] = "Ok",
    task6["eqType"] = "PL1-PMR",
    task6["frequency"] = "Daily"
TaskList.push(task6)

task7 = {}

task7["desc"] = "bolts",
    task7["wti"] = "Check bolts",
    task7["hti"] = "Check bolts",
    task7["action"] = "Correct it",
    task7["expRes"] = "Ok",
    task7["eqType"] = "PL1-PMR",
    task7["frequency"] = "Daily"
TaskList.push(task7)

task8 = {}

task8["desc"] = "Air motor Shaft",
    task8["wti"] = "Check Air motor Shaft",
    task8["hti"] = "Check Air motor Shaft",
    task8["action"] = "Correct it",
    task8["expRes"] = "Ok",
    task8["eqType"] = "PL1-PMR",
    task8["frequency"] = "Daily"
TaskList.push(task8)

task9 = {}

task9["desc"] = "Air Pressure (bar) (2 - 2.5)",
    task9["wti"] = "Check Air Pressure (bar)",
    task9["hti"] = "Check Air Pressure (bar)",
    task9["action"] = "Correct it",
    task9["expRes"] = "2 - 2.5",
    task9["eqType"] = "PL1-PMR",
    task9["frequency"] = "Daily"
TaskList.push(task9)

task10 = {}

task10["desc"] = "Pressure at Filter IN (bar) (5.5 - 6.5)",
    task10["wti"] = "Check Pressure at Filter IN (bar)",
    task10["hti"] = "Check Pressure at Filter IN (bar)",
    task10["action"] = "Correct it",
    task10["expRes"] = "5.5 - 6.5",
    task10["eqType"] = "PL1-PMR",
    task10["frequency"] = "Daily"
TaskList.push(task10)

task11 = {}

task11["desc"] = "Pressure at Filter OUT (bar) (5.5 - 6)",
    task11["wti"] = "Check Pressure at Filter OUT (bar)",
    task11["hti"] = "Check Pressure at Filter OUT (bar)",
    task11["action"] = "Correct it",
    task11["expRes"] = "5.5 - 6",
    task11["eqType"] = "PL1-PMR",
    task11["frequency"] = "Daily"
TaskList.push(task11)

task12 = {}

task12["desc"] = "Δ Pressure (0 - 0.5)",
    task12["wti"] = "Check Δ Pressure",
    task12["hti"] = "Check Δ Pressure",
    task12["action"] = "Correct it",
    task12["expRes"] = "0 - 0.5",
    task12["eqType"] = "PL1-PMR",
    task12["frequency"] = "Daily"
TaskList.push(task12)

task13 = {}

task13["desc"] = "Back Pressure (bar) (4 - 4.5)",
    task13["wti"] = "Check Back Pressure (bar)",
    task13["hti"] = "Check Back Pressure (bar)",
    task13["action"] = "Correct it",
    task13["expRes"] = "4 - 4.5",
    task13["eqType"] = "PL1-PMR",
    task13["frequency"] = "Daily"
TaskList.push(task13)

task14 = {}

task14["desc"] = "Nitrogen pressure (bar) (0.5 - 2)",
    task14["wti"] = "Check Nitrogen pressure (bar)",
    task14["hti"] = "Check Nitrogen pressure (bar)",
    task14["action"] = "Correct it",
    task14["expRes"] = "0.5 - 2",
    task14["eqType"] = "PL1-PMR",
    task14["frequency"] = "Daily"
TaskList.push(task14)
// console.log("3333", TaskList)

taskArray = []
finaltask = []
// for (let i = 1; i <= 1; i++) {
for (let j = 0; j < 14; j++) {
    var taskNew = {}
    // var Name = "BC"
    // var desc = Name + [i] + ' ' + TaskList[j]["desc"]
    var desc = TaskList[j]["desc"]
    console.log("123", desc)
    taskNew["cId"] = 1;
    taskNew["id"] = j + 1;
    taskNew["desc"] = desc;
    taskNew["wti"] = TaskList[j].wti
    taskNew["hti"] = TaskList[j].hti
    taskNew["action"] = TaskList[j].action
    taskNew["expRes"] = TaskList[j].expRes
    taskNew["eqType"] = TaskList[j].eqType
    taskNew["frequency"] = TaskList[j].frequency
    finaltask.push(taskNew)
    console.log("!!!!!", finaltask)
    console.log("$$$$", taskNew)
    console.log("******", desc)
}

// }
console.log(" json ", finaltask)
fs.writeFile('D:/jsonArray.json', JSON.stringify(finaltask), (err) => {
    // In case of a error throw err.
    if (err) throw err;
})
// console.log("222", taskNew)
// console.log("123", desc)
// console.log("11111", finaltask)