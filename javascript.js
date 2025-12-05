
const checkboardPos = (function createCheckboard(rows = 3, cloumns = 3){
    const arr = [];
    for (let i = 0; i < rows; i++) {
    arr.push(Array(cloumns).fill(""));
    }
    return arr;
})();

function creatPlayer (name, useKey, sorce) {
    return {name, useKey, sorce};
};

const playerA = creatPlayer('playerA', 'X', 0);
const playerB = creatPlayer('playerB', 'O', 0);

let times = 0;

const checkboard = document.querySelector(".keyboard");
const blocks = Array.from(document.querySelectorAll(".block"));

checkboard.addEventListener("click", (e)=>{
    if (e.target.classList.contains('block') && e.target.textContent == ""){
        const key = checkWhoseTimes(times).useKey;
        const name = checkWhoseTimes(times).name;
        times++;
        e.target.textContent = `${key}`
        setPosition(blocks.indexOf(e.target), key);
        if (checkEnd(checkboardPos)){
            alert(`${name} win`)
        }
    }
})

function setPosition(index, key){
    checkboardPos[Math.floor(index / 3)][index % 3] = key;
}

function checkEnd(array){
    array.forEach(rows => {
        if (rows[0]==rows[1]==rows[2]&&rows[0]!="") return true;
    });

    for (let x = 0; x < 3; x++) {
        if (array[0][x] !== "" && array[0][x] === array[1][x] && array[1][x] === array[2][x]) return true;
    }

    if (array[1][1] !== "" && 
       ( (array[0][0] === array[1][1] && array[1][1] === array[2][2]) ||
         (array[0][2] === array[1][1] && array[1][1] === array[2][0]) )
    ) return true;
}; 

function checkWhoseTimes(times){
    if (times % 2 == 0) return playerA;
    else return playerB;
};