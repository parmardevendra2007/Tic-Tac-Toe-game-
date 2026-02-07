let box= document.querySelectorAll(".btn");
let rst= document.querySelector(".reset");
let winnerContai = document.querySelector(".winnerContainer");
let winmsg = document.querySelector(".winnermsg");
let rst2 = document.querySelector(".reset2");
let count = 0;
let winPatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

let turnO=true;

box.forEach((box) => {

    box.addEventListener("click",()=>{
        count++;
                        if(turnO) {
                            box.style.color="#8338ec"
                            box.innerText="O";
                            turnO=false;

                        }
                        else {
                            box.style.color="#2a9d8f"
                             box.innerText="X";
                             turnO=true;
                        }
                        box.disabled=true;
                        checkWinner(count);
    }
                        )
                    }
);

const resetgame=()=>{
    turnO=true;
    winnerContai.classList.add("hide");
    enableBoxes();

}

const disableBoxes=()=>{
    for(let boxes of box){
        boxes.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let boxes of box){
        boxes.disabled=false;
        boxes.innerText="";
    }
}


const  winmessage = (winner)=>{
    winmsg.innerText=`Congratulation, Winner is ${winner}`;
    winnerContai.classList.remove("hide");
    disableBoxes();
}
const wMsg =()=>{
    winmsg.innerText=`Draw`;
    winnerContai.classList.remove("hide");
    disableBoxes();
}

  const checkWinner = (ct)=>{
    for(let pattern of winPatterns){
        let pos1Val = box[pattern[0]].innerText;
        let pos2Val = box[pattern[1]].innerText;
        let pos3Val = box[pattern[2]].innerText;

        if(pos1Val!=="" &&pos2Val!=="" && pos3Val!=="" ){
            if(pos1Val === pos2Val && pos2Val === pos3Val){
                winmessage(pos1Val);
            }
            else if(ct===9)
            {
                wMsg();
            }
        }
    }


  }
 rst.addEventListener("click" ,resetgame);
  rst2.addEventListener("click" ,resetgame);