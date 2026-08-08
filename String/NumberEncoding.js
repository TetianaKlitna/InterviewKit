function NumberEncoding(str) { 

  const isLetter = (ch) => {
     return ('a' <= ch && ch <= 'z'
            || 'A' <= ch && ch <= 'Z');
  }
  const arr = str.split('');
  for(let i = 0; i < arr.length; i++){
     ch = arr[i];
     if(isLetter(ch)){
      arr[i] = ch.charCodeAt(0) - 96;
     }
  }
  return arr.join(''); 

}
   
console.log(NumberEncoding(readline()));