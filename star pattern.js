

line = ''
for(i=1; i<=4; i++){

    line = line+'*'
}
console.log(line)

line =''
for (i=1;i<=4; i++){
    line = line+'*'

}
console.log(line)



for (i=1;i<=4; i++){
    line = ''
    for(j=1; j<=i; j++){
        line = line+'* '
    }
    console.log(line)

}

//square
for(i=1; i<=4; i++){
line = ''
for(j=1; j<=4; j++){
    line= line+'* '

}       
console.log(line)
}


//reverse pyramid
for(i = 1; i<= 4; i++) {
    line = ''
    for (j=4; j>=i; j--){
        line = line + '* '
    }
    console.log(line)

}


//pyramid chatgpt
for (i = 1; i <= 4; i++) {
    line = "";

    for (j = 1; j <= 7; j++) {
        if (j >= 5 - i && j <= 3 + i) {
            line += "*";
        } else {
            line += " ";
        }
    }

    console.log(line);
}



//diamond

for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += "* "
        }
    }
    console.log(line)
}


//Diamond print
for (i = 3; i >= 1; i--) {
    line = " "
    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += "* "
        }
    }
    console.log(line)
}



//Number pyramind
for (i = 1; i <= 4; i++) {

    line = " "

    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {

            line += "  "
        } else {
            line += i + " "
        }
    }

    console.log(line)
}




// Pascal’s Triangle


for (let i = 0; i < 4; i++) {
    let num = 1;
    let line = " ";

    for (let j = 0; j <= i; j++) {

        line += num + " ";
        num = num * (i - j) / (j + 1);
    }

    console.log(line);
}


// hollow Square

for(i = 1; i<=8; i++){

    line = ""
    
    for(j=1; j<=8; j++){

        if(i === 1 || i===8 || j===1 || j==8){
            line += "* "
        }else{
            line += "  "
        }
    }

    console.log(line)

}




//   Hour-Glass Pattern 

for(i=4; i>=1; i--){
    line= " "
    for (j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {
            line += "  ";
        } else {
            line += "* ";
        }
    }

    console.log(line);
}
for (i = 3; i <= 4; i++) {

    line = " ";

    for (let j = 1; j <= 4 + i - 1; j++) {
        if (j <= 4 - i) {
            line += "  ";
        } else {
            line += "* ";
        }
    }

    console.log(line);
}


//  zig-zag 

for(i=1; i<=3; i++){

    line = " "

    for(j=1; j<=9; j++){

        if((i === 1 && j % 4 === 1) || (i === 2 && j % 2 === 0) || (i === 3 && j % 4 === 3)){
            line += "* "
        }else{
            line += "  "
        }
    }

    console.log(line)
}


 //  inverted zig-zag pattern
for (let i = 1; i <= 3; i++) {
    let line = " ";

    for (let j = 1; j <= 9; j++) {
       
        if (
            (i === 1 && j % 4 === 3) || 
            (i === 2 && j % 2 === 0) || 
            (i === 3 && j % 4 === 1)
        ) {
            line += "* ";
        } else {
            line += "  ";
        }
    }

    console.log(line);
}






