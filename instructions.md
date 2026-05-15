**Objective:** Create a simple program demonstrating the use of the `fetch` function with `.then()` method in JavaScript to fetch data from the URL 'https://jsonplaceholder.typicode.com/todos/1'.

## Steps

1. Create a function named `fetchTodo` that will fetch data from the given URL.

```javascript
function fetchTodo() {
```

2. Inside the `fetchTodo` function, use the `fetch` function to fetch data from the given URL.

```javascript
  fetch('https://jsonplaceholder.typicode.com/todos/1')
```

3. Use the first `.then()` method to convert the response to JSON format.

```javascript
    .then(response => response.json())
```

4. Use the second `.then()` method to display the fetched todo ID, title, and completion status using `console.log` and `template literals`.

```javascript
    .then(todo => {
      console.log(`Todo ID: ${todo.id}\nTitle: ${todo.title}\nCompleted: ${todo.completed}`);
    });
}
```

5. Call the `fetchTodo` function.

```javascript
fetchTodo();
```

6. Now run the code to see the outputs (make sure to run it in a JavaScript environment with fetch support, such as a web browser or Node with a fetch library).

```
Output:
Todo ID: 1
Title: delectus aut autem
Completed: false
```

<details>
<summary>Full Code</summary>

```javascript
function fetchTodo() {
  fetch('https://jsonplaceholder.typicode.com/todos/1')
    .then(response => response.json())
    .then(todo => {
      console.log(`Todo ID: ${todo.id}\nTitle: ${todo.title}\nCompleted: ${todo.completed}`);
    });
}

fetchTodo();
```

## </details>
