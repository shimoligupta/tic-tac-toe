let boxes =document.querySelectorAll(".box");
let restbtn=document.querySelector("#reset-button");
let newgamebtn=document.querySelector("#new-btn");
let msgcontainer=document.querySelector(".msg-conntainer");
let msg=document.querySelector("#message");
let turnO= true;//playerX,playerO
const winPatterns = [
    [0,1,2], // top row
    [3,4,5], // middle row
    [6,7,8], // bottom row
    [0,3,6], // left column
    [1,4,7], // middle column
    [2,5,8], // right column
    [0,4,8], // main diagonal
    [2,4,6], // anti diagonal
];
const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgcontainer.classList.add("hide");
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
        box.innerText="O";
        turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;
        // check for a winner after each move
        checkWinners();
    });
});
const disableBoxes = ()=>{
    for(let box of boxes){
        box.disabled=true;
    }
};
const enableBoxes =()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText=""
    }

};
const showWinner=(winner)=>{
    msg.innerText=`Player ${winner} wins!`;
    msgcontainer.classList.remove("hide");
    disableBoxes();
};
const checkWinners=() => {
    for( let pattern of winPatterns){
let pos1Val = boxes[pattern[0]].innerText;
let pos2Val = boxes[pattern[1]].innerText;
let pos3Val = boxes[pattern[2]].innerText;
  
if(pos1Val != "" && pos2Val != "" && pos3Val != ""){
if(pos1Val === pos2Val && pos2Val === pos3Val){
    console.log("winners");
    showWinner(pos1Val);
}
}
}

};
newgamebtn.addEventListener("click",resetGame);
restbtn.addEventListener("click",resetGame);