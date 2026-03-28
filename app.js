let boxes = document.querySelectorAll('.box')

let resetBtn = document.querySelector('#reset-btn')

let turn0 = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
]

boxes.forEach(element => {
    element.addEventListener("click",()=>{
        console.log("box was clicked")
        if(turn0){
            element.innerText="O"
            turn0 = false
        }else{
            element.innerText='X'
            turn0 = true
        }
        element.disabled = true


        checkWinner();
    })
});

const checkWinner = ()=>{
    
}