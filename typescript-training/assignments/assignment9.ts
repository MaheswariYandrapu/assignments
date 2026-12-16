let rows: number=5;
for(let i=1; i<=rows; i++){
    let pattern: string = "";
    for(let j=1; j<=rows-i; j++){
        pattern+= " ";    
    }
    for(let m=1; m<=i; m++){
        pattern+="*";
    }

    console.log(pattern);
}