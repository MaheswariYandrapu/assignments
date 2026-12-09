function loanEval(custName: string, creditScore: number, income: number, isEmployed:boolean, debtToIncomeRatio: number): void
{
    console.log(`Starting loan evaluation for ${custName}`);

    if(creditScore>750) {
        console.log("Loan Approved..congratulations");
    } else if(creditScore>=650 && creditScore<=750){
        console.log("Additional Checks being performed");
        if(income>=50000) {
            console.log("Income check is verified..")
            if(isEmployed==true){
                console.log("Checking debt to income ratio of customer");
                if (debtToIncomeRatio<40)
                {
                    console.log("loan Approved after checking DBI ratio");
                } else {
                    console.log("loan Denied after checking DBI ratio");
                }
            } else {
                console.log("Loan Denied as customer is unemployed currently");
            }
        } else {
            console.log("Loan denied as employee income is below 50000");
        }
    } else{
        console.log("loan denied due to less credit score");
    }
}


loanEval("JohnDoe", 720,55000.0,true,35.0);
//loanEval("HULK", 500,55000.0,true,35.0);
//loanEval("Mr.Stark", 760,55000.0,true,35.0);
//loanEval("Thor", 680,48000.0,false,50.0);

//loanEval("captain", 720,55000.0,false,35.0);

//loanEval("groot", 700,58000.0,true,50.0);