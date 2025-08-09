const numbers = [1, 5, 61, 5, 87, 7, 5, 81, 61];
 let duplicates=[]
function noDuplicate(numbers){
    for(const item of numbers){
        if(duplicates.includes(item)===false)
      duplicates.push(item)
    }
    return duplicates
}
console.log(noDuplicate(numbers));