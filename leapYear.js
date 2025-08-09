/**
 * SIMPLE LOGIC:
 * year will be e leap year if the year is divisible by 4
*/
function leapYear(year){
    if(year%4===0){

       return true;
    }
    else{
     return false;
    }
}

const result= leapYear(2021)
console.log(result);

/**
 * 1. those year that is not divisible by 100 and if the year is divisible by 4: then it will be a leap year
 * 2. if the year is divisible by 400, then it is a leap year
 * 3. else it is not a leap year
*/

function isLeapYear(year){
    if(year%4===0 && year%100 !==0){
        return true;

    }else if(year%400===0){
        return true;
    }else{
        return false;
    }
}

console.log(isLeapYear(2020));