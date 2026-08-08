function OtherProducts(arr) {
  const res = new Array(arr.length);

  let product = 1;

  for (let i = 0; i < arr.length; i++) {
    res[i] = product;
    product *= arr[i];
  }

  product = 1;

  for (let i = arr.length - 1; i >= 0; i--) {
    res[i] *= product;
    product *= arr[i];
  }

  return res.join("-");
}
   
// keep this function call here 
console.log(OtherProducts(readline()));


  // [1,             1*1,         1*1*2, 1*1*2*3, 1*1*2*3*4]
  //  1*5*4*3*2     1*5*4*3       1*5*4  1*5         1