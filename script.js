"use strict;"
// Author: Naing Htoo Lwin

// Settings
let canvas = document.getElementById("robot_canvas");
let ctx = canvas.getContext("2d");
const WIDTH = canvas.width;
const HEIGHT = canvas.height;
let powerButton = document.getElementById("power_button");
let chargeButton = document.getElementById("charge_button");
chargeButton.disabled = true;
let scale = 0.5;
let robot = {
    powered: false,
    batteryLevel: 3,
    charging: false,
    armRotation: 0,
    body: {
        width: 100 * scale,
        height: 150 * scale
    },
    head: 100 * scale,
    face: {
        width: 80 * scale,
        height: 50 * scale
    },
    eye: {
        width: 10 * scale,
        height: 20 * scale
    },
    arm: {
        width: 40 * scale,
        height: 150 * scale,
        offset: 0
    },
    hand: {
        width: 40 * scale,
        height: 20 * scale
    },
    leg: {
        width: 40 * scale,
        height: 120 * scale,
        offset: 0
    },
    foot: {
        width: 40 * scale,
        height: 20 * scale
    }
};
let coord = {
    x: 220,
    y: 200
};
let tempOffset = {
    dx: 0,
    dy: 0
};

start();

// Start the Program
function start() {
    drawRobot();
}

// Drawing robot
function drawRobot() {
    clearCanvas();

    // Outline color and width
    ctx.lineWidth = "2";
    ctx.strokeStyle = "rgb(98,103,107)";

    // Body
    ctx.fillStyle = "rgb(86, 89, 92)";
    ctx.fillRect(coord.x, coord.y, robot.body.width, robot.body.height);
    ctx.strokeRect(coord.x, coord.y, robot.body.width, robot.body.height);

    // Head
    ctx.fillStyle = "rgb(86, 89, 92)";
    ctx.fillRect(coord.x, coord.y - robot.head, robot.head, robot.head);
    ctx.strokeRect(coord.x, coord.y - robot.head, robot.head, robot.head);

    // Face
    ctx.fillStyle = "rgb(35, 36, 39)";
    ctx.fillRect(coord.x + 10 * scale, coord.y - 75 * scale, robot.face.width, robot.face.height);
    ctx.fillRect(coord.x + 25 * scale, coord.y - 90 * scale, robot.face.height, robot.face.width);

    // Eyes
    ctx.fillStyle = !robot.powered ? "rgb(250, 250, 250)" : robot.batteryLevel == 0 ? "red" : "lightgreen";
    ctx.fillRect(coord.x + 25 * scale, coord.y - 60 * scale, robot.eye.width, robot.eye.height); // Left eye
    ctx.fillRect(coord.x + 65 * scale, coord.y - 60 * scale, robot.eye.width, robot.eye.height); // Right eye

    // Arms and Hands
    drawArmsAndHands();

    // Legs movement
    ctx.fillStyle = "rgb(86, 89, 92)";
    ctx.fillRect(coord.x, coord.y + robot.body.height + robot.leg.offset, robot.leg.width, robot.leg.height); // Left leg
    ctx.fillRect(coord.x + robot.body.width - robot.leg.width, coord.y + robot.body.height - robot.leg.offset, robot.leg.width, robot.leg.height); // Right leg

    // Feet
    ctx.fillStyle = "rgb(117, 122, 126)";
    ctx.fillRect(coord.x, coord.y + robot.body.height + robot.leg.height + robot.leg.offset, robot.foot.width, robot.foot.height); // Left foot
    ctx.fillRect(coord.x + robot.body.width - robot.leg.width, coord.y + robot.body.height + robot.leg.height - robot.leg.offset, robot.foot.width, robot.foot.height); // Right foot

    // Battery Status
    drawBattery(coord.x + robot.body.width / 4, coord.y + robot.body.height / 3.5, robot.body.width / 2, robot.body.height / 2.3, scale);

    // Display Status
    displayResult();
}

function drawArmsAndHands() {
    // Left arm 
    ctx.save();
    ctx.translate(coord.x, coord.y + robot.arm.offset);
    ctx.rotate((robot.armRotation * Math.PI) / 180);
    ctx.fillStyle = "rgb(86, 89, 92)";
    ctx.fillRect(-robot.arm.width, 0, robot.arm.width, robot.arm.height);
    ctx.fillStyle = "rgb(117, 122, 126)";
    ctx.fillRect(-robot.arm.width, robot.arm.height - robot.hand.height, robot.hand.width, robot.hand.height); // Draw hand
    ctx.restore();

    // Right arm 
    ctx.save();
    ctx.translate(coord.x + robot.body.width, coord.y - robot.arm.offset);
    ctx.rotate((-robot.armRotation * Math.PI) / 180);
    ctx.fillStyle = "rgb(86, 89, 92)";
    ctx.fillRect(0, 0, robot.arm.width, robot.arm.height);
    ctx.fillStyle = "rgb(117, 122, 126)";
    ctx.fillRect(robot.arm.width - robot.hand.width, robot.arm.height - robot.hand.height, robot.hand.width, robot.hand.height); // Draw hand
    ctx.restore();
}

// Clear the canvas
function clearCanvas() {
    ctx.clearRect(0, 0, WIDTH, HEIGHT);
}

// Battery setting
function drawBattery(x, y, width, height, scale) {
    // Draw the outer battery rectangle
    ctx.strokeStyle = "rgb(98,103,107)";
    ctx.lineWidth = 2 * scale;
    ctx.strokeRect(x, y, width, height);
    ctx.fillStyle = "rgb(35, 36, 39)";
    ctx.fillRect(x - 1, y - 1, width + 2, height + 5);

    // Top terminal of the battery
    let terminalWidth = width * 0.3;
    let terminalHeight = height * 0.1;
    ctx.fillRect(x + width / 2 - terminalWidth / 2, y - terminalHeight, terminalWidth, terminalHeight);

    // Low Battery Indicator
    if (robot.batteryLevel == 0 && robot.powered) {
        ctx.strokeStyle = "rgb(183, 0, 0)";
        ctx.strokeRect(x, y + 1, width, height);
    }

    // Determine battery bar colors based on battery level
    let barHeight = (height - 4 * scale) / 3;
    let barWidth = width - 4 * scale;
    let padding = 2 * scale;
    let barColors = ["red", "yellow", "green"];

    if (robot.powered) {
        for (let i = 0; i < robot.batteryLevel; i++) {
            ctx.fillStyle = i < robot.batteryLevel ? barColors[robot.batteryLevel - 1] : "rgb(200, 200, 200)";
            ctx.fillRect(x + padding, y + height + 2 - (i + 1) * (barHeight + padding), barWidth, barHeight);
        }
    }
}

function consumeBattery() {
    if (robot.batteryLevel > 0) {
        robot.batteryLevel--;
        chargeButton.disabled = false;
        checkBatteryLevel();
        drawRobot();
    }
}

function checkBatteryLevel() {
    if (robot.batteryLevel < 3) {
        chargeButton.disabled = false;
        updateChargeButton("rgb(68, 103, 196)", "white", "Charge");
    }
    else {
        chargeButton.disabled = true;
        updateChargeButton("green", "white", "Fully Charged");
    }
}

// Power On/Off 
powerButton.addEventListener('click', () => {
    if (!robot.powered && robot.batteryLevel > 0) {
        robot.powered = true;
        powerButton.innerText = "Power Off";
    }
    else {
        robot.powered = false;
        powerButton.innerText = "Power On";
    }
    drawRobot();
});

// Charge Battery
chargeButton.addEventListener('click', () => {
    if (!robot.charging) {
        robot.charging = true;
        chargeButton.disabled = false;
        recharge();
    }
});

function recharge() {
    let chargeInterval = setInterval(() => {
        if (robot.batteryLevel < 3) {
            robot.batteryLevel += 1;
            updateButtonSmoothly();
            checkBatteryLevel();
            drawRobot(); // Redraw robot with updated battery level
        }
        else {
            chargeButton.textContent = "Charged";
            robot.charging = false;
            chargeButton.disabled = true;
            checkBatteryLevel();
            drawRobot(); // Redraw robot with updated battery level
            clearInterval(chargeInterval); // Stop the interval
        }
    }, 1000);

    // Smooth button updates using requestAnimationFrame
    function updateButtonSmoothly() {
        updateChargeButton("yellow", "black", "Charging...");
        requestAnimationFrame(() => {
            if (robot.batteryLevel < 3) {
                updateButtonSmoothly(); // Continue to update until fully charged
            }
        });
    }
    updateButtonSmoothly();
}

function updateChargeButton(bgColor, textColor, text) {
    chargeButton.style.transition = "background-color 0.3s ease, color 0.3s ease";
    chargeButton.style.backgroundColor = bgColor;
    chargeButton.style.color = textColor;
    chargeButton.textContent = text;
}

// Action #1: Shooting lasers from eyes
canvas.addEventListener('click', (event) => {
    if (robot.powered && robot.batteryLevel > 0) {
        let pos = getMouseXY(event);

        if (!isClickOnRobot(pos)) {
            consumeBattery();

            let leftEyeX = coord.x + 25 * scale;
            let leftEyeY = coord.y - 60 * scale;
            let rightEyeX = coord.x + 65 * scale;
            let rightEyeY = coord.y - 60 * scale;

            shootLaser(leftEyeX, leftEyeY, pos.x, pos.y, "red");
            shootLaser(rightEyeX, rightEyeY, pos.x, pos.y, "red");
        }
    }
});

function shootLaser(startX, startY, endX, endY, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = "2";
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.stroke();

    setTimeout(() => {
        drawRobot();
    }, 500);
}

function getMouseXY(event) {
    let rect = canvas.getBoundingClientRect();
    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    }
}

function isClickOnRobot(pos) {
    let body = {
        left: coord.x,
        right: coord.x + robot.body.width,
        top: coord.y,
        bottom: coord.y + robot.body.height
    };
    let head = {
        left: coord.x,
        right: coord.x + robot.head,
        top: coord.y - robot.head,
        bottom: coord.y
    };
    let arm = {
        left: {
            left: coord.x - robot.arm.width,
            right: coord.x,
            top: coord.y - robot.arm.offset,
            bottom: coord.y + robot.arm.height - robot.arm.offset
        },
        right: {
            left: coord.x + robot.body.width,
            right: coord.x + robot.body.width + robot.arm.width,
            top: coord.y + robot.arm.offset,
            bottom: coord.y + robot.arm.height + robot.arm.offset
        }
    };
    let leg = {
        left: {
            left: coord.x,
            right: coord.x + robot.leg.width,
            top: coord.y + robot.body.height + robot.leg.offset,
            bottom: coord.y + robot.body.height + robot.leg.height + robot.leg.offset
        },
        right: {
            left: coord.x + robot.body.width - robot.leg.width,
            right: coord.x + robot.body.width,
            top: coord.y + robot.body.height - robot.leg.offset,
            bottom: coord.y + robot.body.height + robot.leg.height - robot.leg.offset
        }
    };

    if (
        (pos.x >= body.left && pos.x <= body.right && pos.y >= body.top && pos.y <= body.bottom) || // Body
        (pos.x >= head.left && pos.x <= head.right && pos.y >= head.top && pos.y <= head.bottom) || // Head
        (pos.x >= arm.left.left && pos.x <= arm.left.right && pos.y >= arm.left.top && pos.y <= arm.left.bottom) || // Left Arm
        (pos.x >= arm.right.left && pos.x <= arm.right.right && pos.y >= arm.right.top && pos.y <= arm.right.bottom) || // Right Arm
        (pos.x >= leg.left.left && pos.x <= leg.left.right && pos.y >= leg.left.top && pos.y <= leg.left.bottom) || // Left Leg
        (pos.x >= leg.right.left && pos.x <= leg.right.right && pos.y >= leg.right.top && pos.y <= leg.right.bottom) // Right Leg
    ) return true;

    return false;

}

// Action #2: Moving robot, keyboard controlled
document.addEventListener("keydown", (event) => {
    let movementKeys = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];

    if (robot.powered && robot.batteryLevel > 0) {
        if (movementKeys.includes(event.key)) {
            let steps = 3;
            let distance = 10;
            let dx = 0; dy = 0;
            robot.arm.offset = 10 * scale;
            robot.leg.offset = 10 * scale;
            switch (event.key) {
                case "ArrowLeft":
                    dx = -distance;
                    break;
                case "ArrowRight":
                    dx = distance;
                    break;
                case "ArrowUp":
                    dy = distance;
                    break;
                case "ArrowDown":
                    dy = -distance;
                    break;
            }

            let stepCount = 0;

            let interval = setInterval(() => {
                if (stepCount < steps) {
                    coord.x += dx;
                    coord.y -= dy;
                    robot.arm.offset = -1 * robot.arm.offset;
                    robot.leg.offset = -1 * robot.leg.offset;
                    drawRobot();
                    stepCount++;
                }
                else {
                    clearInterval(interval);
                    resetMovement();
                }
            }, 700);
        }
    }
});

function resetMovement() {
    robot.arm.offset = 0;
    robot.leg.offset = 0;
    drawRobot();
    consumeBattery();
}

// Action #3: Raises arms when clicked on body
canvas.addEventListener('click', (event) => {
    if (robot.powered && robot.batteryLevel > 0) {
        let pos = getMouseXY(event);
        if (isClickOnRobot(pos)) {
            rotateArmsOutward();
            let interval = setInterval(() => {
                if (robot.armRotation == 0) {
                    rotateArmsOutward();
                }
                else {
                    clearInterval(interval);
                    rotateArmInward();
                }
            }, 500);
            consumeBattery();
        }
    }
});

function rotateArmsOutward() {
    let targetRotation = 100; // Target arm rotation in degrees
    let rotationSpeed = 5; // Speed of rotation per frame

    function animate() {
        if (robot.armRotation < targetRotation) {
            robot.armRotation += rotationSpeed; // Increment rotation
            drawRobot(); // Redraw the robot with updated rotation
            requestAnimationFrame(animate); // Continue animation
        } else {
            robot.armRotation = targetRotation; // Ensure exact target reached
        }
    }
    animate();
}

function rotateArmInward() {
    let targetRotation = 0; // Target arm rotation in degrees
    let rotationSpeed = 5; // Speed of rotation per frame

    function animate() {
        if (robot.armRotation > targetRotation) {
            robot.armRotation -= rotationSpeed; // Decrement rotation
            drawRobot(); // Redraw the robot with updated rotation
            requestAnimationFrame(animate); // Continue animation
        } else {
            robot.armRotation = targetRotation; // Ensure exact target reached
        }
    }
    animate();
}

// Display Result
function display(result) {
    let outputArea = document.getElementById("output_area");
    let myElement = document.createElement("p");

    myElement.innerHTML = result;

    if (outputArea.firstChild)
        outputArea.replaceChild(myElement, outputArea.firstChild);
    else
        outputArea.appendChild(myElement);
}

function displayResult() {
    let str = "Powered: " + robot.powered + "<br>" +
        "BatteryLevel: " + robot.batteryLevel + "<br>" +
        "Charging: " + robot.charging;
    display(str);
}
