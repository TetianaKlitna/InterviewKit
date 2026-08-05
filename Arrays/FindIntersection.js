// Find Intersection
// Have the function FindIntersection(strArr) read the array of strings stored in strArr which will contain 2 elements: 
// the first element will represent a list of comma-separated numbers sorted in ascending order, 
// the second element will represent a second list of comma-separated numbers (also sorted). 
// Your goal is to return a comma-separated string containing the numbers that occur in elements of strArr in sorted order. 
// If there is no intersection, return the string false.
// Examples
// Input: ["1, 3, 4, 7, 13", "1, 2, 4, 13, 15"]
// Output: 1,4,13
// Input: ["1, 3, 9, 10, 17, 18", "1, 4, 9, 10"]
// Output: 1,9,10

function FindIntersection(strArr) { 
   

  const  arr1 = strArr[0].split(',').map(Number); 
  const  arr2 = strArr[1].split(',').map(Number);

  if(arr2[arr2.length - 1] < arr1[0] || arr1[arr1.length - 1] < arr2[0]) return false;
  
  let i = 0;
  let j = 0;
  const res = []; 

  while(i < arr1.length && j < arr2.length){
     if(arr1[i] === arr2[j]){
      res.push(arr1[i]);
      i++;
      j++;
     }else if(arr1[i] < arr2[j]){
        i++;
     }else{
        j++;
     }
  }

  return res.join(','); 

}
   
// keep this function call here 
console.log(FindIntersection(readline()));