function countSheeps(sheep) {
   let count = 0;
  
  for (let i = 0; i < sheep.length; i++) {
    if (sheep[i] === true) {
      count++;
    }
  }
  
  return count;
  
}


//1-masala
function arrayPlusArray(arr1, arr2) {
  let sum = 0;

  
  for (let i = 0; i < arr1.length; i++) {
    sum += arr1[i];
  }

  
  for (let i = 0; i < arr2.length; i++) {
    sum += arr2[i];
  }

  return sum;
  return arr1 + arr2; //something went wrong
}
