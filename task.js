// task -01


// Write a function to convert temperature from Celsius to Fahrenheit.

function celsiusToFahrenheit(temperature){
    const fahrenheit= (temperature*9/5)+32
    return fahrenheit;
}

const result= celsiusToFahrenheit(34);
// console.log(result+' °F');


// Task-2:
// You are given an array of numbers. Count how many times the a number is repeated in the array.
function countNumber(array){
    let duplicates =[]
    let count=''
    for(let i=0; i<array.length; i++){

       
        for (let j = i + 1; j < array.length; j++) {
        if (array[i] === array[j]) {
           
            
            if (!duplicates.includes(array[i])) {
                duplicates.push(array[i]);
                
               
            }
        }
    }
        
      
    }
   return duplicates
}
 const array = [5,6,11,12,98,5]

//  console.log(countNumber(array));



// task-03
// Write a function to count the number of vowels in a string.

function countVowels(vowels){
    let count=''
    for(let i=0; i<vowels.length;i++){
        if(vowels[i]==='a' || vowels[i]==='e' || vowels[i]==='i' || vowels[i] ==='o' || vowels[i]==='u'){
          count++
        }
        
    }
  return count;
}
const vowels='aeifngonu'
// console.log(countVowels(vowels));



function longest(str) {

  
    // str = str.match(/[a-zA-Z0-9]+/gi);
      str = str.split(" ") 
   
    let largest = "";

  
    for (let i = 0; i < str.length; i++) {
    
        
        if (str[i].length > largest.length) {
            largest = str[i];
        }
    }
    return largest;
}

console.log(
    longest(
       'I am learning Programming to become a programmer')
);










function generateRandomNumber(min, max) {
 
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


const randomNumber = generateRandomNumber(10, 20);
// console.log(randomNumber); 
