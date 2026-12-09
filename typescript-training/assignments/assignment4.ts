let transactions:number[]= [50000,-2000,3000,-15000,-200,-300,4000,-3000];
let creditCount:number=0;
let debitCount:number=0;
let totalCredit:number=0;
let totalDebit:number=0;
let remainingBalance:number=0;
let susCount:number=0;

for(let amount of transactions){
    if(amount>0){
        creditCount++;
        totalCredit+=amount;
    }
    else if(amount<0){
        debitCount++;
        totalDebit-=amount;
    }
    remainingBalance+=amount;

    if(amount>10000){
        console.log(`Suspicious credit transaction amount is ${amount}`);
        susCount++;
    }
    else if(amount<-10000){
        console.log(`Suspicious debit transaction amount is ${amount}`);
        susCount++;

    }
}

console.log(`Total credit transactions: ${creditCount}`);
console.log(`Total debit transactions: ${debitCount}`);
console.log(`Total amount credited: ${totalCredit}`);
console.log(`Total amount debited: ${totalDebit}`);
console.log(`Remaining Bank Balance: ${remainingBalance}`);
console.log(`Total suspicious transactions: ${susCount}`);