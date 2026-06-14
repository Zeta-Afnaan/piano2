let b = document.querySelector("li.white.b");
let as = document.querySelector("li.black.as");
let a = document.querySelector("li.white.a");
let gs = document.querySelector("li.black.gs");
let g = document.querySelector("li.white.g");
let fs = document.querySelector("li.black.fs");
let f = document.querySelector("li.white.f");
let e = document.querySelector("li.white.e");
let ds = document.querySelector("li.black.ds");
let d = document.querySelector("li.white.d");
let cs = document.querySelector("li.black.cs");
let c = document.querySelector("li.white.c");


const keys = document.querySelectorAll(".set li");


document.body.addEventListener("keydown", function(dets) {

    let sound = new Audio("p1.mp3");
    let sound1 = new Audio("p2.mp3");
    let sound2 = new Audio("p3.mp3");
    let sound3 = new Audio("p4.mp3");
    let sound4 = new Audio("p5.mp3");
    let sound5 = new Audio("p6.mp3");
    let sound6 = new Audio("p7.mp3");
    let sound7 = new Audio("p8.mp3");
    let sound8 = new Audio("p9.mp3");
    let sound9 = new Audio("p10.mp3");
    let sound10 = new Audio("p11.mp3");
    let sound11 = new Audio("p12.mp3");



    if(dets.code === "KeyA"){
        sound.play(b);
       
        b.style.borderTop = "1px solid #777";
        b.style.borderLeft = "1px solid #999";
        b.style.borderBottom = "1px solid #999";
        b.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        b.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            b.style.borderTop = "";
            b.style.borderLeft = "";
            b.style.borderBottom = "";
            b.style.boxShadow = "";
            b.style.background = "";
        }, 100);
    }


    if(dets.code === "KeyS"){
        sound1.play(as);

        as.style.boxShadow = "-1px -1px 2px rgba(255,255,255,0.2) inset, 0 -2px 2px 3px rgba(0,0,0,0.6) inset, 0 1px 2px rgba(0,0,0,0.5)";
        as.style.background = "linear-gradient(to right, #444 0%, #222 100%)";

        setTimeout(() => {
            as.style.boxShadow = "";
            as.style.background = "";

        }, 100);
    }



    if(dets.code === "KeyD"){
        sound2.play(a);
        
       
        a.style.borderTop = "1px solid #777";
        a.style.borderLeft = "1px solid #999";
        a.style.borderBottom = "1px solid #999";
        a.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        a.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            a.style.borderTop = "";
            a.style.borderLeft = "";
            a.style.borderBottom = "";
            a.style.boxShadow = "";
            a.style.background = "";
        }, 100);
    
    }


    if(dets.code === "KeyF"){
        sound3.play(gs);

        gs.style.boxShadow = "-1px -1px 2px rgba(255,255,255,0.2) inset, 0 -2px 2px 3px rgba(0,0,0,0.6) inset, 0 1px 2px rgba(0,0,0,0.5)";
        gs.style.background = "linear-gradient(to right, #444 0%, #222 100%)";

        setTimeout(() => {
            gs.style.boxShadow = "";
            gs.style.background = "";

        }, 100);
    }


    if(dets.code === "KeyG"){
        sound4.play(g);

        g.style.borderTop = "1px solid #777";
        g.style.borderLeft = "1px solid #999";
        g.style.borderBottom = "1px solid #999";
        g.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        g.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            g.style.borderTop = "";
            g.style.borderLeft = "";
            g.style.borderBottom = "";
            g.style.boxShadow = "";
            g.style.background = "";
        }, 100);
    }


    if(dets.code === "KeyH"){
        sound5.play(fs);

        fs.style.boxShadow = "-1px -1px 2px rgba(255,255,255,0.2) inset, 0 -2px 2px 3px rgba(0,0,0,0.6) inset, 0 1px 2px rgba(0,0,0,0.5)";
        fs.style.background = "linear-gradient(to right, #444 0%, #222 100%)";

        setTimeout(() => {
            fs.style.boxShadow = "";
            fs.style.background = "";

        }, 100);
    }

    if(dets.code === "KeyJ"){
        sound6.play(f);

        f.style.borderTop = "1px solid #777";
        f.style.borderLeft = "1px solid #999";
        f.style.borderBottom = "1px solid #999";
        f.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        f.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            f.style.borderTop = "";
            f.style.borderLeft = "";
            f.style.borderBottom = "";
            f.style.boxShadow = "";
            f.style.background = "";
        }, 100);
    }

    if(dets.code === "KeyK"){
        sound7.play(e);
        e.style.borderTop = "1px solid #777";
        e.style.borderLeft = "1px solid #999";
        e.style.borderBottom = "1px solid #999";
        e.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        e.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            e.style.borderTop = "";
            e.style.borderLeft = "";
            e.style.borderBottom = "";
            e.style.boxShadow = "";
            e.style.background = "";
        }, 100);
       
    }


    if(dets.code === "KeyL"){
        sound8.play(ds);

        ds.style.boxShadow = "-1px -1px 2px rgba(255,255,255,0.2) inset, 0 -2px 2px 3px rgba(0,0,0,0.6) inset, 0 1px 2px rgba(0,0,0,0.5)";
        ds.style.background = "linear-gradient(to right, #444 0%, #222 100%)";

        setTimeout(() => {
         
            ds.style.boxShadow = "";
            ds.style.background = "";

        }, 100);
    }


    if(dets.code === "KeyM"){
        sound7.play(e);
        d.style.borderTop = "1px solid #777";
        d.style.borderLeft = "1px solid #999";
        d.style.borderBottom = "1px solid #999";
        d.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        d.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            d.style.borderTop = "";
            d.style.borderLeft = "";
            d.style.borderBottom = "";
            d.style.boxShadow = "";
            d.style.background = "";
        }, 100);
       
    }

    if(dets.code === "KeyN"){
        sound9.play(cs);

        cs.style.boxShadow = "-1px -1px 2px rgba(255,255,255,0.2) inset, 0 -2px 2px 3px rgba(0,0,0,0.6) inset, 0 1px 2px rgba(0,0,0,0.5)";
        cs.style.background = "linear-gradient(to right, #444 0%, #222 100%)";

        setTimeout(() => {
         
            cs.style.boxShadow = "";
            cs.style.background = "";

        }, 100);
    }

    if(dets.code === "KeyB"){
        sound10.play(c);

        c.style.borderTop = "1px solid #777";
        c.style.borderLeft = "1px solid #999";
        c.style.borderBottom = "1px solid #999";
        c.style.boxShadow = "2px 0 3px rgba(0,0,0,0.1) inset, -5px 5px 20px rgba(0,0,0,0.2) inset, 0 0 3px rgba(0,0,0,0.2)";
        c.style.background = "linear-gradient(to bottom, #fff 0%, #e9e9e9 100%)";

        
        setTimeout(() => {
            c.style.borderTop = "";
            c.style.borderLeft = "";
            c.style.borderBottom = "";
            c.style.boxShadow = "";
            c.style.background = "";
        }, 100);
    }


})


b.addEventListener("click", function() {
    let sound = new Audio("p1.mp3");
    sound.play();
})

as.addEventListener("click", function() {
    let sound1 = new Audio("p2.mp3");
    sound1.play();
})

a.addEventListener("click", function() {
    let sound2 = new Audio("p3.mp3");
    sound2.play();
})

gs.addEventListener("click", function() {
    let sound3 = new Audio("p4.mp3");
    sound3.play();
})

g.addEventListener("click", function() {
    let sound4 = new Audio("p5.mp3");
    sound4.play();
})
fs.addEventListener("click", function() {
    let sound5 = new Audio("p6.mp3");
    sound5.play();
})
f.addEventListener("click", function() {
    let sound6 = new Audio("p7.mp3");
    sound6.play();
})

e.addEventListener("click", function() {
    let sound7 = new Audio("p8.mp3");
    sound7.play();
})

ds.addEventListener("click", function() {
    let sound8 = new Audio("p9.mp3");
    sound8.play();
})
d.addEventListener("click", function() {
    let sound8 = new Audio("p10.mp3");
    sound8.play();
})

cs.addEventListener("click", function() {
    let sound9 = new Audio("p11.mp3");
    sound9.play();
})
c.addEventListener("click", function() {
    let sound10 = new Audio("p12.mp3");
    sound10.play();
})





