let row = document.getElementsByClassName("row");
let cell = document.getElementsByClassName("cell");


let row_matrix = [];

let words = `{
    "word1":{
        "id":"word1",
        "x1":4,
        "y1":0,
        "x2":4,
        "y2":7,
        "word":"обобщение"
    },
    "word2":{
        "id":"word2",
        "x1":3,
        "y1":1,
        "x2":13,
        "y2":1,
        "word":"объединение"
    },
    "word3":{
        "id":"word3",
        "x1":10,
        "y1":0,
        "x2":10,
        "y2":7,
        "word":"действие"
    },
    "word4":{
        "id":"word4",
        "x1":6,
        "y1":3,
        "x2":12,
        "y2":3,
        "word":"классов"
    },
    "word5":{
        "id":"word5",
        "x1":8,
        "y1":3,
        "x2":8,
        "y2":7,
        "word":"актор"
    },
    "word6":{
        "id":"word6",
        "x1":0,
        "y1":5,
        "x2":8,
        "y2":5,
        "word":"прецедент"
    },
    "word7":{
        "id":"word7",
        "x1":2,
        "y1":4,
        "x2":2,
        "y2":15,
        "word":"деятельности"
    },
    "word8":{
        "id":"word8",
        "x1":0,
        "y1":11,
        "x2":12,
        "y2":11,
        "word":"конечный-узел"
    },
    "word9":{
        "id":"word9",
        "x1":2,
        "y1":13,
        "x2":6,
        "y2":13,
        "word":"связь"
    },
    "word10":{
        "id":"word10",
        "x1":10,
        "y1":15,
        "x2":13,
        "y2":15,
        "word":"узел"
    },
    "word11":{
        "id":"word11",
        "x1":12,
        "y1":6,
        "x2":12,
        "y2":15,
        "word":"разделение"
    },
    "word12":{
        "id":"word12",
        "x1":12,
        "y1":7,
        "x2":21,
        "y2":7,
        "word":"ассоциация"
    },
    "word13":{
        "id":"word13",
        "x1":15,
        "y1":2,
        "x2":15,
        "y2":8,
        "word":"переход"
    },
    "word14":{
        "id":"word14",
        "x1":18,
        "y1":6,
        "x2":18,
        "y2":12,
        "word":"базовый"
    },
    "word15":{
        "id":"word15",
        "x1":1,
        "y1":8,
        "x2":7,
        "y2":8,
        "word":"решение"
    }
}`;

let words_parse = JSON.parse(words);

console.log(words_parse.word1.id);

let count = 0;

for(let i = 0; i < row.length; i++){
    row_matrix.push([]);
    for(let j = 0; j < row.length; j++){
        row_matrix[i].push(cell[count]);
        count++;
    }
}

function addInputText(x1,y1,x2,y2, word){
    if(x1 == x2){
        addInputTextY(x1, y1, y2, word)
    };

    if(y1 == y2){
        addInputTextX(y1, x1, x2, word);
    };
}

function addInputTextX(y,x1,x2, word){
    let temp = true;
    for(let i = x1; i <= x2; i++){
        if(row_matrix[y][i].children[0]) {
            if(temp)row_matrix[y][i].children[0].placeholder = word[5]?(word[4]+word[5]):word[4];
            temp = false;
            row_matrix[y][i].children[0].className += "  "+word;
            continue;
        }
        let input = document.createElement("input");
        input.setAttribute("type","text");
        if(temp)input.placeholder = word[5]?(word[4]+word[5]):word[4];
        temp = false;
        input.className += word;
        row_matrix[y][i].appendChild(input);
        console.log(row_matrix[y][i].children[0]);
    }
}
function addInputTextY(x,y1,y2, word){
    let temp = true;
    for(let i = y1; i <= y2; i++){
        if(row_matrix[i][x].children[0]) {
            if(temp)row_matrix[i][x].children[0].placeholder = word[5]?(word[4]+word[5]):word[4];
            temp = false;
            row_matrix[i][x].children[0].className += "  "+word;
            continue;
        }
        let input = document.createElement("input");
        input.setAttribute("type","text")
        if(temp)input.placeholder = word[5]?(word[4]+word[5]):word[4];
        temp = false;
        input.className += word;
        row_matrix[i][x].appendChild(input);
        console.log(row_matrix[i][x].children[0]);
    }
}

function CheckWord(word, id){
    let checkedInput = document.getElementsByClassName(id);
    for(let i = 0; i < checkedInput.length; i++){
        
        if(checkedInput[i].value.toLowerCase() != word[i]) return;
    }
    RightWord(id);
}

function RightWord(id){
    let checkedInput = document.getElementsByClassName(id);
    let quetions = document.getElementById(id)
    quetions.style.color = "lightgreen";
    quetions.style.textDecoration = "line-through";
    for(let i = 0; i < checkedInput.length; i++){
        checkedInput[i].parentElement.style.borderColor = "lightgreen";
        checkedInput[i].parentElement.style.animation = `right ${2/(i+1)}s`;
        checkedInput[i].style.color = "lightgreen";
        checkedInput[i].setAttribute("readonly","readonly");
    }
}

addInputText(words_parse.word1.x1,words_parse.word1.y1,words_parse.word1.x2,words_parse.word1.y2, words_parse.word1.id);
addInputText(words_parse.word2.x1,words_parse.word2.y1,words_parse.word2.x2,words_parse.word2.y2, words_parse.word2.id);
addInputText(words_parse.word3.x1,words_parse.word3.y1,words_parse.word3.x2,words_parse.word3.y2, words_parse.word3.id);
addInputText(words_parse.word4.x1,words_parse.word4.y1,words_parse.word4.x2,words_parse.word4.y2, words_parse.word4.id);
addInputText(words_parse.word5.x1,words_parse.word5.y1,words_parse.word5.x2,words_parse.word5.y2, words_parse.word5.id);
addInputText(words_parse.word6.x1,words_parse.word6.y1,words_parse.word6.x2,words_parse.word6.y2, words_parse.word6.id);
addInputText(words_parse.word7.x1,words_parse.word7.y1,words_parse.word7.x2,words_parse.word7.y2, words_parse.word7.id);
addInputText(words_parse.word8.x1,words_parse.word8.y1,words_parse.word8.x2,words_parse.word8.y2, words_parse.word8.id);
addInputText(words_parse.word9.x1,words_parse.word9.y1,words_parse.word9.x2,words_parse.word9.y2, words_parse.word9.id);
addInputText(words_parse.word10.x1,words_parse.word10.y1,words_parse.word10.x2,words_parse.word10.y2, words_parse.word10.id);
addInputText(words_parse.word11.x1,words_parse.word11.y1,words_parse.word11.x2,words_parse.word11.y2, words_parse.word11.id);
addInputText(words_parse.word12.x1,words_parse.word12.y1,words_parse.word12.x2,words_parse.word12.y2, words_parse.word12.id);
addInputText(words_parse.word13.x1,words_parse.word13.y1,words_parse.word13.x2,words_parse.word13.y2, words_parse.word13.id);
addInputText(words_parse.word14.x1,words_parse.word14.y1,words_parse.word14.x2,words_parse.word14.y2, words_parse.word14.id);
addInputText(words_parse.word15.x1,words_parse.word15.y1,words_parse.word15.x2,words_parse.word15.y2, words_parse.word15.id);

addEventListener('mousemove', ()=>{
    CheckWord(words_parse.word1.word, words_parse.word1.id);
    CheckWord(words_parse.word2.word, words_parse.word2.id);
    CheckWord(words_parse.word3.word, words_parse.word3.id);
    CheckWord(words_parse.word4.word, words_parse.word4.id);
    CheckWord(words_parse.word5.word, words_parse.word5.id);
    CheckWord(words_parse.word6.word, words_parse.word6.id);
    CheckWord(words_parse.word7.word, words_parse.word7.id);
    CheckWord(words_parse.word8.word, words_parse.word8.id);
    CheckWord(words_parse.word9.word, words_parse.word9.id);
    CheckWord(words_parse.word10.word, words_parse.word10.id);
    CheckWord(words_parse.word11.word, words_parse.word11.id);
    CheckWord(words_parse.word12.word, words_parse.word12.id);
    CheckWord(words_parse.word13.word, words_parse.word13.id);
    CheckWord(words_parse.word14.word, words_parse.word14.id);
    CheckWord(words_parse.word15.word, words_parse.word15.id);
})

function HideEmptyCells(){
    for(let i = 0; i < cell.length; i++){
        if(!cell[i].children[0]) {
            cell[i].style.borderColor = "#fbf5f3";
        }
    }
}

HideEmptyCells()
row_matrix[11][8].children[0].placeholder = "---"
row_matrix[8][4].children[0].className += "  "+"word1";