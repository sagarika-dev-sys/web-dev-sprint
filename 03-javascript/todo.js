let todo = [];
let req = prompt("Enter request (list / add / delete / quit):");
while (true) {
  if (req === "quit") break;
  if (req === "list") {
    for (let i = 0; i < todo.length; i++) console.log(i, todo[i]);
  } else if (req === "add") {
    todo.push(prompt("Enter task:"));
  } else if (req === "delete") {
    let idx = Number(prompt("Enter task index:"));
    todo.splice(idx, 1);
  }
  req = prompt("Enter next request:");
}
