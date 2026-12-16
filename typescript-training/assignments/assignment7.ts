let statement: string= "Java programming is fun and challenging";

const splittedText=statement.split(" ");
let totalWords= splittedText.length;
console.log(`Count of words in statement: ${totalWords}`)

let reversedValue="";
for(let i=splittedText.length-1; i>=0; i--){
    reversedValue+= splittedText[i] +" ";
}
console.log(`Reversed Statement: ${reversedValue}`)

let capitalizedSentence=" ";
for(let word of splittedText) {
    let firstLetter: string= word.charAt(0).toUpperCase();
    firstLetter+= word.slice(1);
    capitalizedSentence += firstLetter+" ";
    
}
console.log(`Capitalized sentence: ${capitalizedSentence}`)




