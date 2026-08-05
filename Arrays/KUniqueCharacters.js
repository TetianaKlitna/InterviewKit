// K Unique Characters
// Have the function KUniqueCharacters(str) take the str parameter being passed and find the longest substring that contains
// k unique characters, where k will be the first character from the string. The substring will start from the second 
// position in the string because the first character will be the integer k. For example: if str is "2aabbacbaa" 
// there are several substrings that all contain 2 unique characters, namely: ["aabba", "ac", "cb", "ba"], but your program 
// should return "aabba" because it is the longest substring. If there are multiple longest substrings, then return the 
// first substring encountered with the longest length. k will range from 1 to 6.
// Examples
// Input: "3aabacbebebe"
// Output: cbebebe
// Input: "2aabbcbbbadef"
// Output: bbcbbb

function KUniqueCharacters(str) { 
  
  const arr = str.split('');
  const k = Number(arr[0]);
  const obj  = {};

  let maxLen = 0;
  let currLen = 0;
  let res = "";
  
  let left = 1;
  let right = 1;
  while(right < arr.length){

      obj[arr[right]] = ( obj[arr[right]] || 0) + 1;

      if(Object.keys(obj).length === k){
         currLen = right - left + 1;
         if(maxLen < currLen){
          maxLen = currLen;
          res = arr.slice(left, right + 1);
         }
      }

      while(Object.keys(obj).length === k + 1){
        obj[arr[left]] = obj[arr[left]] - 1;
        if(obj[arr[left]] === 0){
          delete obj[arr[left]];
        }
        left++;
      }
       
      right++      
  } 
     
  return res.join('');

}
   
// keep this function call here 
console.log(KUniqueCharacters(readline()));