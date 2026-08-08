function OtherProducts(arr) { 

  const prod = arr.reduce( (acc, item) => {
     acc *= item;
     return acc;
  }, 1);
  const str = arr.reduce( (acc, item, ind) => {
    const curr = prod/item;
    acc += (ind === arr.length - 1? curr: curr + "-");
    return acc;
  }, "");
  return str; 

}
   
// keep this function call here 
console.log(OtherProducts(readline()));