const axios = require('axios');
const cron = require('node-cron');

/// Function to generate a random number between 100 and 300
// const getRandomNumber = () => Math.floor(Math.random() * (300 - 100 + 1)) + 100;
const getRandomNumberInRange = (min, max) => Math.random() * (max - min) + min;

// Define valid ranges for different keys
const valueRanges = {
    target_position: [0, 1000],
    acceleration: [0, 5000],
    angle: [-180, 180],
    temperature: [20, 80],
    target_TCP_speed: [0, 2000],
    TCP_speed: [0, 2000],
    torque: [0, 300],
    current: [0, 50],
    target_velocity: [0, 500],
    TCP_force: [0, 500],
    target_TCP_pose: [-1000, 1000],
    joint_voltage: [0, 48],
    velocity: [0, 500],
    joint_control_output: [-100, 100],
    TCP_pose: [-1000, 1000]
};

const specificKeys = ["shoulder", "wrist1", "wrist2", "wrist3", "base", "elbow"];

// Function to replace "value" and "time" fields
const replaceValues = (obj) => {
    if (typeof obj !== 'object' || obj === null) return obj;

    for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
            obj[key] = replaceValues(obj[key]); // Recursively process nested objects
        }
        if (specificKeys.includes(key) && typeof obj[key] === 'object') {
            for (const subKey in obj[key]) {
                if (obj[key][subKey] && typeof obj[key][subKey] === 'object') {
                    if ('value' in obj[key][subKey]) {
                        obj[key][subKey].value = valueRanges[subKey]
                            ? parseFloat(getRandomNumberInRange(...valueRanges[subKey]).toFixed(2))
                            : parseFloat(getRandomNumberInRange(100, 300).toFixed(2)); // Ensure 2 decimal places
                    }
                    if ('time' in obj[key][subKey]) {
                        obj[key][subKey].time = Date.now();
                    }
                }
            }
        } else {
            obj[key].value = parseFloat(getRandomNumberInRange(100, 300).toFixed(2)); // Ensure 2 decimal places
        }
    }
    return obj;
};

// Function to determine robot state based on time

const getRobotState = () => {
    const now = new Date();
    const minutes = now.getMinutes();

    console.log("Current minutes:", minutes);

    if (minutes === 0) {
        return "Power Off"; // When minutes = 00
    } else if (minutes === 30) {
        return "Idle"; // When minutes = 30
    } else {
        return "Running"; // For all other cases
    }
};

console.log("Robot State:", getRobotState());


// Hardcoded JSON structure
// const jsonData = () => ({

// Function returning robot health data
const robot_health_data = () => ({
    "NTPSync": false,
    "data": replaceValues({
        "shoulder": {
            "target_position": {
                "value": -1.73,
                "time": 1741916367480
            },
            "acceleration": {
                "value": 0,
                "time": 1741916367480
            },
            "angle": {
                "value": -1.73,
                "time": 1741916367480
            },
            "temperature": {
                "value": 25,
                "time": 1741916367480
            },
            "target_TCP_speed": {
                "value": 0,
                "time": 1741916367480
            },
            "TCP_speed": {
                "value": 0,
                "time": 1741916367480
            },
            "torque": {
                "value": 70.44,
                "time": 1741916367480
            },
            "current": {
                "value": 4.36,
                "time": 1741916367480
            },
            "target_velocity": {
                "value": 0,
                "time": 1741916367480
            },
            "TCP_force": {
                "value": 0,
                "time": 1741916367480
            },
            "target_TCP_pose": {
                "value": -0.6,
                "time": 1741916367480
            },
            "joint_voltage": {
                "value": 0,
                "time": 1741916367480
            },
            "velocity": {
                "value": 0,
                "time": 1741916367480
            },
            "joint_control_output": {
                "value": 4.36,
                "time": 1741916367480
            },
            "TCP_pose": {
                "value": -0.6,
                "time": 1741916367480
            }
        },
        "wrist1": {
            "target_position": {
                "value": -0.81,
                "time": 1741916367480
            },
            "acceleration": {
                "value": 0,
                "time": 1741916367480
            },
            "angle": {
                "value": -0.81,
                "time": 1741916367480
            },
            "temperature": {
                "value": 24,
                "time": 1741916367480
            },
            "target_TCP_speed": {
                "value": 0,
                "time": 1741916367480
            },
            "TCP_speed": {
                "value": 0,
                "time": 1741916367480
            },
            "torque": {
                "value": 7.2,
                "time": 1741916367480
            },
            "current": {
                "value": 0.79,
                "time": 1741916367480
            },
            "target_velocity": {
                "value": 0,
                "time": 1741916367480
            },
            "TCP_force": {
                "value": 0,
                "time": 1741916367480
            },
            "target_TCP_pose": {
                "value": 0,
                "time": 1741916367480
            },
            "joint_voltage": {
                "value": 0,
                "time": 1741916367480
            },
            "velocity": {
                "value": 0,
                "time": 1741916367480
            },
            "joint_control_output": {
                "value": 0.79,
                "time": 1741916367480
            },
            "TCP_pose": {
                "value": 0,
                "time": 1741916367480
            }
        },
        // "wrist3": {
        //     "target_position": {
        //         "value": -0.03,
        //         "time": 1741916367480
        //     },
        //     "acceleration": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "angle": {
        //         "value": -0.03,
        //         "time": 1741916367480
        //     },
        //     "temperature": {
        //         "value": 23,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "torque": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "current": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "target_velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_force": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_pose": {
        //         "value": 0.04,
        //         "time": 1741916367480
        //     },
        //     "joint_voltage": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "joint_control_output": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_pose": {
        //         "value": 0.04,
        //         "time": 1741916367480
        //     }
        // },
        // "wrist2": {
        //     "target_position": {
        //         "value": 1.6,
        //         "time": 1741916367480
        //     },
        //     "acceleration": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "angle": {
        //         "value": 1.6,
        //         "time": 1741916367480
        //     },
        //     "temperature": {
        //         "value": 23.5,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "torque": {
        //         "value": 0.05,
        //         "time": 1741916367480
        //     },
        //     "current": {
        //         "value": 0.01,
        //         "time": 1741916367480
        //     },
        //     "target_velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_force": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_pose": {
        //         "value": 3.12,
        //         "time": 1741916367480
        //     },
        //     "joint_voltage": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "joint_control_output": {
        //         "value": 0.01,
        //         "time": 1741916367480
        //     },
        //     "TCP_pose": {
        //         "value": 3.12,
        //         "time": 1741916367480
        //     }
        // },
        // "tool": {
        //     "accelerometer": {
        //         "value": [
        //             -0.24626992031694836,
        //             0.24493893696896454,
        //             -9.813855309892418
        //         ],
        //         "time": 1741916367480
        //     },
        //     "tcp_speed": {
        //         "value": [
        //             0,
        //             0,
        //             0,
        //             0,
        //             0,
        //             0
        //         ],
        //         "time": 1741916367480
        //     },
        //     "tool_output_voltage": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "tcp_force": {
        //         "value": [
        //             0,
        //             0,
        //             0,
        //             0,
        //             0,
        //             0
        //         ],
        //         "time": 1741916367480
        //     },
        //     "tool_temperature": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "tool_output_current": {
        //         "value": 0,
        //         "time": 1741916367480
        //     }
        // },
        // "serialNumber": "20236999999",
        // "payload": {
        //     "value": 0,
        //     "time": 1741916367480
        // },
        // "main_voltage": {
        //     "value": 48,
        //     "time": 1741916367480
        // },
        // "base": {
        //     "target_position": {
        //         "value": -1.6,
        //         "time": 1741916367480
        //     },
        //     "acceleration": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "angle": {
        //         "value": -1.6,
        //         "time": 1741916367480
        //     },
        //     "temperature": {
        //         "value": 25.5,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "torque": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "current": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "target_velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_force": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_pose": {
        //         "value": -0.22,
        //         "time": 1741916367480
        //     },
        //     "joint_voltage": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "joint_control_output": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_pose": {
        //         "value": -0.22,
        //         "time": 1741916367480
        //     }
        // },
        // "payload_cog": {
        //     "value": [
        //         0,
        //         0,
        //         0
        //     ],
        //     "time": 1741916367480
        // },
        // "robotCurrent": {
        //     "value": 0,
        //     "time": 1741916367480
        // },
        // "elbow": {
        //     "target_position": {
        //         "value": -2.2,
        //         "time": 1741916367480
        //     },
        //     "acceleration": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "angle": {
        //         "value": -2.2,
        //         "time": 1741916367480
        //     },
        //     "temperature": {
        //         "value": 24.5,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_speed": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "torque": {
        //         "value": 45.74,
        //         "time": 1741916367480
        //     },
        //     "current": {
        //         "value": 3.93,
        //         "time": 1741916367480
        //     },
        //     "target_velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "TCP_force": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "target_TCP_pose": {
        //         "value": 0.35,
        //         "time": 1741916367480
        //     },
        //     "joint_voltage": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "velocity": {
        //         "value": 0,
        //         "time": 1741916367480
        //     },
        //     "joint_control_output": {
        //         "value": 3.93,
        //         "time": 1741916367480
        //     },
        //     "TCP_pose": {
        //         "value": 0.35,
        //         "time": 1741916367480
        //     }
        // },
        // "robot_voltage": {
        //     "value": 48,
        //     "time": 1741916367480
        // },
        // "ioCurrent": {
        //     "value": 0,
        //     "time": 1741916367480
        // },
        // "momentum": {
        //     "value": 0,
        //     "time": 1741916367480
        // },
        "rtde": "rtde"
    }),
    "NTPTime": -1,
    "ver": true,
    "robotTime": 1741916367480


});

// const jsonData_2 = () => ({
// Function returning robot state data
const robot_state_data = () => ({
    "NTPSync": false,
    "NTPTime": -1,
    "robotTime": 1742283504739,
    "data": {
        "serialNumber": "20236999999",
        "state": getRobotState(),
        "time": Date.now()
    }
});

// Function to send Robot Health Data every 10 seconds
const sendRobotHealthData = async () => {
    const modifiedRobotHealthData = {
        ...robot_health_data(),
        data: replaceValues(robot_health_data().data) // Only modify 'data' while keeping other fields intact
    };

    try {
        const response = await axios.post('http://your-api-endpoint.com/store', {
            robot_health_data: modifiedRobotHealthData
        });
        // console.log('Robot Health Data sent successfully:', modifiedRobotHealthData);
        console.log('$$$$Robot Health Data sent successfully:$$$$$$$$$$', JSON.stringify(modifiedRobotHealthData, null, 2));
    } catch (error) {
        console.error('Error sending Robot Health Data:', error.message);
    }
};

// Function to send Robot State Data every 1 minute
const sendRobotStateData = async () => {
    const modifiedRobotStateData = {
        ...robot_state_data(),
        robotTime: Date.now(),
        data: {
            ...robot_state_data().data,
            state: getRobotState(),
            time: Date.now()
        }
    };

    try {
        const response = await axios.post('http://your-api-endpoint.com/store', {
            robot_state_data: modifiedRobotStateData
        });
        // console.log('Robot State Data sent successfully:', modifiedRobotStateData);
        console.log('^^^^^^^^^^^^^^Robot State Data sent successfully:^^^^^^^^^', JSON.stringify(modifiedRobotStateData, null, 2));
    } catch (error) {
        console.error('Error sending Robot State Data:', error.message);
    }
};

let Start_minutes = Date.now();
console.log("^^Start_minutes^^", Start_minutes)

const wait_Start = (startTime, endTime) => ({
    "NTPSync": false,
    "NTPTime": -1,
    "robotTime": 1742283079384,
    "data": {
        "serialNumber": "20236999999",
        "waitStartTime": startTime,
        "waitEndTime": endTime,
        "waitReason": "comp1"
    }
});

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const waitData = async () => {
    // 1st JSON output with 0,0
    console.log(JSON.stringify(wait_Start(0, 0), null, 2));

    // Record the start time before sleeping
    const waitStartTime = Date.now();
    console.log("^^^waitStartTime^^", waitStartTime)

    // Sleep for a random time between 5 and 30 seconds
    const randomSleepTime = Math.floor(Math.random() * (30000 - 5000 + 1)) + 5000;
    await sleep(randomSleepTime);

    // Record the end time after sleep
    const waitEndTime = Date.now();
    console.log("####waitEndTime####", waitEndTime)

    // 2nd JSON output with actual timestamps
    console.log(JSON.stringify(wait_Start(waitStartTime, waitEndTime), null, 2));
};

// //   Schedule Robot Health Data every 30 seconds
// cron.schedule('*/30 * * * * *', () => {
//     sendRobotHealthData();
// });

// // Schedule Robot State Data every 1 minute
// cron.schedule('0 * * * * *', () => {
//     sendRobotStateData();
// });

// // Schedule the cron job to run every minute
// cron.schedule('* * * * *', () => {
//     waitData();
// });

// console.log('Cron job scheduled to run every minute.');

// Main function to orchestrate the execution
const main = async () => {
    console.log("Robot State:", getRobotState());
    // Optionally, you can await any initial setup or data sending here
    // await sendRobotHealthData(); // Send initial health data
    // await sendRobotStateData();   // Send initial state data

    console.log('Cron job scheduled to run every minute.');

    // Schedule Robot Health Data every 30 seconds
    cron.schedule('*/30 * * * * *', () => {
        // sendRobotHealthData();
    });

    // Schedule Robot State Data every 1 minute
    cron.schedule('0 * * * * *', () => {
        // sendRobotStateData();
    });

    // Schedule the cron job to run every minute
    cron.schedule('* * * * *', () => {
        waitData();
    });
};

//  Start the main function
main().catch(error => {
    console.error('Error in main function:', error);
});