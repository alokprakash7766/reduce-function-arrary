let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let max = -1;

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > max) {
    max = arr[i];
  }
}
console.log("Maximum value is: " + max);

let arr2 = [1, 2, 3, 4, 5, 6, 100, 7, 8, 9, 10];

let max1 = arr2.reduce((acc, el) => {
  if (el > acc) {
    return el;
  } else {
    return acc;
  }
}, -1);

console.log("Maximum value is: " + max1);

let arr3 = [1, 2, 3, 4, 5, 6, 100, 7, 8, 9, 10];

let min = arr3.reduce((min, el) => {
  if (el < min) {
    return el;
  } else {
    return min;
  }
});

console.log("min value is: " + min);
let arr4 = [50, 20, 30, 10, 5];

function getmin(arr4) {
  let min = arr4.reduce((min, el) => {
    if (min < el) {
      return min;
    } else {
      return el;
    }
  });
  return min
}
console.log("min value is: " + getmin(arr4));