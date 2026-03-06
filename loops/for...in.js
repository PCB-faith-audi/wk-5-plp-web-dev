const person = { name: "Eddy", age: 25, role: "Instructor" };

for (let key in person) {
  console.log(`${key}: ${person[key]}`);
}
// Output:
// name: Eddy
// age: 25
// role: Instructor