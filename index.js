// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

function fetchToDo() {
  fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then((response) => response.json())
    .then((todo) => {
      console.log(
        `Todo ID: ${todo.id}\nTitle: ${todo.title}\nCompleted: ${todo.completed}`
      );
    });
}

fetchToDo();
