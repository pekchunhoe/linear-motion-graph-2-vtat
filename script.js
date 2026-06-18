const vc = document.getElementById("velocityCanvas");
const ac = document.getElementById("accCanvas");

const vctx = vc.getContext("2d");
const actx = ac.getContext("2d");

const playBtn = document.getElementById("playBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");

let t = 0;
let playing = false;
let id;

const T = 18;

function resize() {
    vc.width = vc.clientWidth;
    vc.height = vc.clientHeight;

    ac.width = ac.clientWidth;
    ac.height = ac.clientHeight;

    drawAll();
}

window.addEventListener("resize", resize);

function vel(t){

    if(t <= 4){
        return 5*t;
    }

    if(t <= 8){
        return 20;
    }

    if(t <= 12){
        return 20 - 12.5*(t-8);
    }

    if(t <= 18){
        return -30 + 5*(t-12);
    }

    return 0;
}

function acc(t){

    if(t <= 4){
        return 5;
    }

    if(t <= 8){
        return 0;
    }

    if(t <= 12){
        return -12.5;
    }

    if(t <= 18){
        return 5;
    }

    return 0;
}

function pos(t){

    let x;

    if(t <= 4){

        x = 2.5*t*t;
    }

    else if(t <= 8){

        x = 40 + 20*(t-4);
    }

    else if(t <= 12){

        let u = t-8;

        x = 120 + 20*u - 6.25*u*u;
    }

    else{

        let u = t-12;

        x = 100 - 30*u + 2.5*u*u;
    }

    return x;
}

const mx = (t, c) => 60 + t / T * (c.width - 100);

const myV = v =>
    vc.height - 40 - ((v + 35)/60)*(vc.height - 80);

const myA = a =>
    ac.height - 40 - ((a + 15)/25)*(ac.height - 80);


function drawVelocityGrid(){

    let w = vc.width;
    let h = vc.height;

    vctx.strokeStyle = "#dddddd";
    vctx.lineWidth = 1;

    for(let sec=0; sec<=T; sec++){

        let x = mx(sec,vc);

        vctx.beginPath();
        vctx.moveTo(x,20);
        vctx.lineTo(x,h-20);
        vctx.stroke();
    }

    for(let y=20; y<h-20; y+=38){

        vctx.beginPath();
        vctx.moveTo(60,y);
        vctx.lineTo(w-20,y);
        vctx.stroke();
    }
}

function drawAccelerationGrid(){

    let w = ac.width;
    let h = ac.height;

    actx.strokeStyle = "#dddddd";
    actx.lineWidth = 1;

    for(let sec=0; sec<=T; sec++){

        let x = mx(sec,ac);

        actx.beginPath();
        actx.moveTo(x,20);
        actx.lineTo(x,h-20);
        actx.stroke();
    }

    for(let y=20; y<h-20; y+=38){

        actx.beginPath();
        actx.moveTo(60,y);
        actx.lineTo(w-20,y);
        actx.stroke();
    }
}


function drawVel() {

    let w = vc.width;
    let h = vc.height;

    vctx.clearRect(0, 0, w, h);
    drawVelocityGrid();

    let axisY = myV(0);

    vctx.strokeStyle = "black";
    vctx.lineWidth = 1;

    vctx.beginPath();
    vctx.moveTo(60, axisY);
    vctx.lineTo(w - 20, axisY);
    vctx.moveTo(60, 20);
    vctx.lineTo(60, h - 20);
    vctx.stroke();


    vctx.font = "20px Arial";
    ["20","0","-20","-30"].forEach(v=>
        vctx.fillText(v,15,myV(+v)+5)
    );

    vctx.font = "18px Arial";

    for(let sec=0; sec<=T; sec++){

        let x = mx(sec,vc);

        vctx.fillText(sec,x-5,vc.height-5);
    }

    vctx.strokeStyle = "green";
    vctx.lineWidth = 3;
    vctx.beginPath();

    for (let i = 0; i <= T; i += 0.02) {

        let x = mx(i, vc);
        let y = myV(vel(i));

        if (i === 0) {
            vctx.moveTo(x, y);
        } else {
            vctx.lineTo(x, y);
        }
    }

    vctx.stroke();

    let x = mx(t, vc);
    let y = myV(vel(t));

    vctx.fillStyle = "red";
    vctx.beginPath();
    vctx.arc(x, y, 8, 0, Math.PI * 2);
    vctx.fill();

    let slope = acc(t);

    let scaleX = (vc.width - 100) / T;
    let scaleY = (vc.height - 80) / 60;

    /* Convert physical dv/dt into canvas gradient */
    let canvasSlope = -(slope * scaleY) / scaleX;

    let dx = 120;
    let dy = canvasSlope * dx;

    vctx.strokeStyle = "red";
    vctx.lineWidth = 2;
    vctx.setLineDash([8,8]);

    vctx.beginPath();
    vctx.moveTo(x - dx, y - dy);
    vctx.lineTo(x + dx, y + dy);
    vctx.stroke();

    vctx.setLineDash([]);
}

function drawAcc() {

    let w = ac.width;
    let h = ac.height;

    actx.clearRect(0, 0, w, h);
    drawAccelerationGrid();

    let axisY = myA(0);

    actx.strokeStyle = "black";
    actx.lineWidth = 1;

    actx.beginPath();
    actx.moveTo(60, axisY);
    actx.lineTo(w - 20, axisY);
    actx.moveTo(60, 20);
    actx.lineTo(60, h - 20);
    actx.stroke();

    actx.font = "20px Arial";
    [5,0,-10,-12.5].forEach(v=>
        actx.fillText(v,15,myA(v)+5)
    );

    actx.font = "18px Arial";

    for(let sec=0; sec<=T; sec++){

        let x = mx(sec,ac);

        actx.fillText(sec,x-5,ac.height-5);
    }

    actx.strokeStyle = "blue";
    actx.lineWidth = 3;

    actx.beginPath();

    for (let i = 0; i <= T; i += 0.02) {

        let x = mx(i, ac);
        let y = myA(acc(i));

        if (i === 0) {
            actx.moveTo(x, y);
        } else {
            actx.lineTo(x, y);
        }
    }

    actx.stroke();

    let x = mx(t, ac);
    let y = myA(acc(t));

    actx.fillStyle = "red";
    actx.beginPath();
    actx.arc(x, y, 8, 0, Math.PI * 2);
    actx.fill();
}

function car() {

    let p = Math.max(0, Math.min(150, pos(t)));

    let road = document.querySelector(".road");

    let w = road.clientWidth - 80;

    document.getElementById("carContainer").style.left =
        (p / 150) * w + "px";

    document.getElementById("carSVG").style.transform =
        vel(t) < 0 ? "scaleX(-1)" : "scaleX(1)";
}

function drawAll() {
    drawVel();
    drawAcc();
    car();
}

function animate() {

    if (!playing) return;

    t += 0.03;

    if (t >= T) {
        t = T;
        playing = false;
    }

    drawAll();

    if (playing) {
        id = requestAnimationFrame(animate);
    }
}

playBtn.onclick = () => {

    if (!playing) {
        playing = true;
        animate();
    }
};

stopBtn.onclick = () => {

    playing = false;
    cancelAnimationFrame(id);
};

resetBtn.onclick = () => {

    playing = false;
    cancelAnimationFrame(id);

    t = 0;

    drawAll();
};

let drag = false;

function setT(e) {

    let r = vc.getBoundingClientRect();

    let x =
        (e.touches ? e.touches[0].clientX : e.clientX) - r.left;

    t = Math.max(
        0,
        Math.min(
            T,
            ((x - 60) / (vc.width - 100)) * T
        )
    );

    drawAll();
}

vc.addEventListener("mousedown", e => {
    drag = true;
    setT(e);
});

window.addEventListener("mousemove", e => {
    if (drag) setT(e);
});

window.addEventListener("mouseup", () => {
    drag = false;
});

vc.addEventListener("touchstart", e => {
    drag = true;
    setT(e);
});

vc.addEventListener("touchmove", e => {
    setT(e);
});

vc.addEventListener("touchend", () => {
    drag = false;
});

resize();