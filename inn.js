input = [4, 8, 12];
// output=[1,2,3]
// output=[]
// for ( const value of input) {
//   output.push (value / 4);
// }
// console.log(output)

let output = input.map((eachElement) => eachElement / 4);
console.log(output);


