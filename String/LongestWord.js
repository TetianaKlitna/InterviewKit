function LongestWord(sen) { 

  const arr = sen.split(' ');
  let maxLen = 0;
  let res = '';
  for(let k = 0; k < arr.length; k++){
    const normItem = arr[k].trim();
    let word = '';
    for(let i = 0; i < normItem.length; i++){
      if(('a' <= normItem[i] && normItem[i] <= 'z')
         || ('A' <= normItem[i] && normItem[i] <= 'Z')
         || ('1' <= normItem[i] && normItem[i] <= '9')){
          word += normItem[i]
       }     
    }

    if(word.length > maxLen){
      maxLen = word.length;
      res = word;
    }

  }

  return res; 

}
   
// keep this function call here 
console.log(LongestWord(readline()));