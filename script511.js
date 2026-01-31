let board=[["x","o","x"],
["o","x","o"],
["x","o","x"]]
for(let row of board){
    let line="";
    for(let cell of row){
        line+=cell+" ";
    }console.log(line)
}
let students=[["Alice","Bob","Charlie"],
["David","Eve"],
["Frank","Grace","Henry","Ivy"]]
let grade=10;
for(let classroom of students){
    console.log(`Grade${grade}:`)
    for(let student of classroom){
        console.log(`${student}`);
    }grade++
}
let colors=[[255,0,0],[0,255,0],[0,0,255]];
let colorNames=["Red","Green","Blue"]
let index=0
for(let rgb of colors){
    let values="";
    for(let value of rgb){
        values+=value+",";

    }console.log(`${colorNames[index]}:rgb(${values.slice(0,-2)})`);
    index++
}
let quarterlySales=[[15000,18000,21000],[19000,22000,25000],[23000,26000,28000]]
let quarter=1;
for(let months of quarterlySales)
     {
        let total=0;
        for(let sales of months){
            total+=sales;
        } console.log(`Q${quarter}Total:$${total}`);
        quarter++;
     }
     let cinema=[["A1","A2","A3"],["B1","B2","B3","B4"],["C1","C2"]]
     console.log("Seating Chart:");
     for(let row of cinema){
        let seats="";
        for(let seat of row){
            seats+=`[${seat}]`

        }console.log(seats)
    }
    