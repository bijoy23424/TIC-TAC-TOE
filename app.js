let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let mode = document.querySelector("#mode");
let body = document.querySelector("body");
let newGameBtn = document.querySelector(".new-btn");
let msg = document.querySelector("#Msg");
let msgContainer = document.querySelector(".msg-container");
let count = 0;
let currMode = "light";
mode.addEventListener("click",(modeEvt)=>{
    if(currMode === "light"){
        currMode = "dark";
      body.classList.add("dark") 
      body.classList.remove("light") 
    } else{
        currMode = "light";
        body.classList.add("light") 
      body.classList.remove("dark") 
    }
    // console.log(currMode);
    
})
let turnO = true; 
const winPatterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
const resetGame = ()=>{
    let turnO = true;
    count = 0;
    enableboxes();
    msgContainer.classList.add("hide");
}
boxes.forEach((box)=>{
box.addEventListener("click",(boxEvt)=>{
if(turnO === true){
    box.innerText = "O";
    turnO = false;
    box.classList.add("o");
     box.classList.remove("x")
} else {
    box.innerText = "X";
    turnO = true;
     box.classList.add("x")
      box.classList.add("o")
}
box.disabled = true;
count++;
let isWinner = checkWinner();
if(count === 9 && !isWinner){
    gameDraw();
}
const gameDraw = () =>{
    msg.innerText = `Game was a Draw.`;
    msgContainer.classList.remove("hide");
    disableboxes();
}
checkWinner();
});
});
const disableboxes = ()=>{
    for(let box of boxes){
        box.disabled = true;
    }
};
const enableboxes = ()=>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
}
const showWinner = (winner) =>{
msg.innerText = `Congratulations, Winner is ${winner}`;
msgContainer.classList.remove("hide");
disableboxes();
};

const checkWinner = () => {
    for(let pattern of winPatterns){
            let pos1Val = boxes[pattern[0]].innerText;
             let pos2Val = boxes[pattern[1]].innerText
              let pos3Val = boxes[pattern[2]].innerText
              if(pos1Val != "" && pos2Val != "" && pos3Val != ""){ 
                if(pos1Val != "" && pos2Val != "" && pos3Val != "" ){
                if(pos1Val === pos2Val && pos2Val === pos3Val){
                   showWinner(pos1Val);
                }}
              }
    }
};
newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);



// });
// resetBtn.addEventListener("click",()=>{

// });