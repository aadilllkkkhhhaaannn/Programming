let button = document.querySelector("button")
let card = document.querySelector(".card")
let form = document.querySelector("from")
let select = document.querySelector("select")
let input = document.querySelector("input")

const runEvent = (e) =>{
    // console.log("Button Clicked!!");
    // console.log(e.altKey)
    // console.log(e.shiftKey)
    // console.log(e.ctrlKey)
    // console.log(e.target)
    // console.log(e.className)
    // console.log(e.clientX)
    // console.log(e.clientY)
    console.log("EVENT TYPE :" + e.type)

    card.style.backgroundColor = `rgb(${e.clientX} , ${e.clientY} , 123)`    
    
};

// button.addEventListener("cldck" , runEvent)
// button.addEventListener("dblclick" , runEvent)
// button.addEventListener("mouseup" , runEvent)
// button.addEventListener("mousedown" , runEvent)

// button.addEventListener("mouseover" , runEvent)
// button.addEventListener("mouseenter" , runEvent)
// button.addEventListener("mouseleave" , runEvent)
// button.addEventListener("mouseout" , runEvent)



// card.addEventListener("mousemove" , runEvent)


// card.addEventListener("keypress" , runEvent)
// card.addEventListener("keydown" , runEvent)
card.addEventListener("keyup" , runEvent)