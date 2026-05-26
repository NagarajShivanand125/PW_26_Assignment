
function isNumberType() {
let num = 45;
  if (num < 0) {
    return "Entered number is a Negative number"; 
  } else if (num > 0) {
    return "Entered number is a Positive number";
  } else {
    return "Entered number is Zero";
  }
}

console.log(isNumberType());
