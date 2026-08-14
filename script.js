const audioButton = document.querySelector("#sound");
const fullScreenButton = document.querySelector("#fullScreen");
const time = document.querySelector("#timer");
const input = document.querySelector("#setTime");
const pauseBtn = document.querySelector("#pauseBtn");
const startBtn = document.querySelector("#startBtn");
const restartBtn = document.querySelector("#restartBtn");
const overBtn = document.querySelector("#over");
const ring = document.querySelector("#ring");
btnFlag = true
var hours = "00"
var minute = "05"
var seconds = "00"
var totalSec = 0
var secflag = true
var alarmFlag = true
var startFlag = true
var screenFlag = false
var pauseFlag = false
var timerVal = "00:05"
var complete = false
var started = false
let timeout;
let timeout2;
function alarm() {
    if (alarmFlag === true) {
        audioButton.firstElementChild.style.display = "none";
        audioButton.lastElementChild.style.display = "";
        alarmFlag = false
        ring.pause()
    } else if (alarmFlag === false) {
        audioButton.firstElementChild.style.display = "";
        audioButton.lastElementChild.style.display = "none";
        alarmFlag = true
    };
};
function fullScreen() {
    if (screenFlag === false) {
        fullScreenButton.firstElementChild.style.fontSize = "15px";
        document.documentElement.requestFullscreen()
        screenFlag = true
    } else if (screenFlag === true) {
        fullScreenButton.firstElementChild.style.fontSize = "20px";
        document.exitFullscreen()
        screenFlag = false
    }
};

function timer() {
    if (hours === "00" & minute === "00") {
        if (seconds.slice(0,1) === "0") {
            input.value = (seconds.slice(1))
        } else {
            input.value = seconds
        }
    } else if (hours === "00" & minute !== "00") {
        if (minute.slice(0,1) === "0") {
            input.value = minute.slice(1) + ":" + seconds
        } else {
            input.value = minute + ":" + seconds
        }
    } else if (hours !== "00") {
        if (hours.slice(0,1) === "0") {
            input.value = hours.slice(1) + ":" + minute + ":" + seconds
        } else  {
            input.value = hours + ":" + minute + ":" + seconds
        }
    }
    if (Number(seconds) > 59) {
        console.log(seconds)
        seconds = "59"
        timer()
    } 
    if (Number(minute) >= 60) {
        minute = "59"
        seconds = "60"
        timer()
    }
}
timer()
function engine() {
    if (hours === "00" & minute === "00") {
        if (seconds.slice(0,1) === "0") {
            input.value = (seconds.slice(1))
        } else {
            input.value = seconds
        }
    } else if (hours === "00" & minute !== "00") {
        if (minute.slice(0,1) === "0") {
            input.value = minute.slice(1) + ":" + seconds
        } else {
            input.value = minute + ":" + seconds
        }
    } else if (hours !== "00") {
        if (hours.slice(0,1) === "0") {
            input.value = hours.slice(1) + ":" + minute + ":" + seconds
        } else  {
            input.value = hours + ":" + minute + ":" + seconds
        }
    }
}

// input.addEventListener("input", () => {
//     input.value = input.value.replace(/[a-zA-Z]/g, "");
//     if (input.value.length === 9) {
//         seconds = input.value.slice(7)
//         minute = input.value.slice(4,5) + input.value.slice(6,7)
//         hours = input.value.slice(1,2) + input.value.slice(3,4)
//         input.value = hours + ":" + minute + ":" + seconds;
//     } else if (input.value.length === 7) {
//         seconds = input.value.slice(4,5) + input.value.slice(6)
//         minute = input.value.slice(1,2) + input.value.slice(3,4)
//         hours = "0" + input.value.slice(0,1)
//         input.value = hours + ":" + minute + ":" + seconds;
//     }
// });
input.addEventListener("input", () => {

    // only numbers
    let value = input.value.replace(/\D/g, "");
    console.log(value)
    // max 6 digits
    value = value.slice(-6);
    console.log(value)

    // add leading zeros
    value = value.padStart(6, "0");
    console.log(value)

    hours = value.slice(0,2);
    minute = value.slice(2,4);
    seconds = value.slice(4,6);

    input.value = `${hours}:${minute}:${seconds}`;

});


input.addEventListener("focus", () => {
    
    if (started === true) {
        if (startFlag === true) {
            pauseBtn.children[0].style.display = "none";
            pauseBtn.children[1].style.display = "";
            document.body.style.backgroundColor = "rgb(60, 43, 35)";
            pauseBtn.className = "btn3";
            restartBtn.className = "btn3";
            startFlag = false
            input.style.color = "white"
            input.style.color = "rgb(221, 218, 186)";
            time.children[1].style.display = ""
            clearTimeout(timeout)
            clearTimeout(timeout2)
            timer()
            
        }
    } else {
        ring.pause()
        startBtn.style.display = ""
        overBtn.style.display = "none"
        seconds = "00"
        inute = "05"
        hours = "00"
        timer()
        input.style.color = "white";
        time.children[1].style.display = ""
        document.body.style.backgroundColor = "rgb(42, 42, 48)";
    }
    setCursorToEnd()
    time.children[1].innerText = "______________________________________________________________"
    const len = input.value.length;
    input.setSelectionRange(len, len);
    input.value = hours + ":" + minute + ":" + seconds;

})

input.addEventListener("blur", () => {
    timer()
    time.children[1].innerText = "________________________________"
})


input.addEventListener("click", setCursorToEnd);
input.addEventListener("input", () => {


});
input.addEventListener("keydown", () => {
    setTimeout(setCursorToEnd, 0);
});


function setCursorToEnd() {
    const len = input.value.length;
    input.setSelectionRange(len, len);
}

startBtn.addEventListener("click", () => {
    if (input.value != "0"){
        started = false
        totalSec = 0
        input.style.color = "rgb(214, 200, 200)"
        time.children[1].style.display = "none"
        startBtn.style.display = "none"
        restartBtn.style.display = "";
        pauseBtn.style.display = ""
        pauseBtn.children[0].style.display = "";
        pauseBtn.children[1].style.display = "none";
        startFlag = true
        timeout2 = setTimeout(() => {
            start()
        }, 1000);
    }
})

pauseBtn.addEventListener("click", () => {
    if (startFlag === true) {
        pauseBtn.children[0].style.display = "none";
        pauseBtn.children[1].style.display = "";
        startFlag = false
        input.style.color = "white"
        time.children[1].style.display = ""
        clearTimeout(timeout)
        clearTimeout(timeout2)
        document.body.style.backgroundColor = "rgb(60, 43, 35)";
        pauseBtn.className = "btn3";
        restartBtn.className = "btn3";
        input.style.color = "rgb(221, 218, 186)";

    } else {
        pauseBtn.children[0].style.display = "";
        pauseBtn.children[1].style.display = "none";
        startFlag = true
        time.children[1].style.display = "none"
        input.style.color = "rgb(214, 200, 200)"
        document.body.style.backgroundColor = "rgb(42, 42, 48)";
        pauseBtn.className = "btn2";
        restartBtn.className = "btn2";
        start()
    }
})

restartBtn.addEventListener("click", () => {
    startBtn.style.display = ""
    restartBtn.style.display = "none";
    pauseBtn.style.display = "none";
    clearTimeout(timeout)
    clearTimeout(timeout2)
    seconds = "00"
    minute = "05"
    hours = "00"
    input.style.color = "white";
    timer()
    time.children[1].style.display = ""
    document.body.style.backgroundColor = "rgb(42, 42, 48)";
    pauseBtn.className = "btn2";
    restartBtn.className = "btn2";
})

function start() {
    started = true
    if (hours === "00" & minute === "00" & seconds === "01") {
        document.body.style.backgroundColor = "rgb(72, 48, 60)";
        overBtn.className = "btn4"
        complete = true
        input.value = "0"
        ring.currentTime = 0;
        if (alarmFlag === true) {
            ring.play()
        } 
        over()
    }
    if (minute === "00" & hours != "00" & seconds === "00") {
        hours = String(Number(hours) - 1)
        minute = "60"
    }
    if (totalSec === 0 ) {
        input.blur()
        let totalmin = Number(hours) * 60
        let total = ((totalmin + Number(minute)) * 60) + Number(seconds)
        totalSec = total * 1000
        console.log(totalSec)
        timer()
    }
    if (seconds === "00") {
        console.log("hrllo")
        minute = String(Number(minute) - 1)
        console.log("hello")
        if (hours.length != "00" & minute === "00" ) {
            minute = "0" + minute
        }  
        seconds = "60"   
    }


    seconds = String(Number(seconds) - 1)
    if (minute.length != 2) {
        minute = "0" + minute
    }   
    if (seconds.length != 2) {
        seconds = "0" + seconds
    }
    if (hours.length != 2) {
        hours = "0" + hours
    }

    console.log(seconds)
    
    timer()
    if (complete === false) {
        timeout = setTimeout(start, 1000)
    }
}

function over() {
    pauseBtn.style.display = "none";
    restartBtn.style.display = "none";
    overBtn.style.display = "";
    started = false
}
overBtn.addEventListener("click", () => {
    ring.pause()
    document.body.style.backgroundColor = "rgb(42, 42, 48)";
    overBtn.className = "btn2"
    startBtn.style.display = ""
    overBtn.style.display = "none"
    seconds = "00"
    minute = "05"
    hours = "00"
    input.style.color = "white";
    timer()
    time.children[1].style.display = ""
})


