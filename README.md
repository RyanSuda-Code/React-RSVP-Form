# RSVP form mini project

This mini React project helped me gain more confidence on using the React Hook "useState" and use JSX.

Example: (Using useState)

```jsx
const [name, setName] = useState("");
<label>
  Name:
  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Jonathan Putingtae"
    required
  />
</label>;
```

In the example above, I use useState to create a state variable called "name" and a state setter function called "setName". The onChange is an event handler that runs whenever the input value changes. Inside the event handler, I use an arrow function to pass the updated value using "e.target.value" to my state setter to update the value of "name".

During this project, It helped me think of JSX as using JavaScript to describe and create HTML-like elements, the difference between HTML and JSX is that i can use JavaScript logic directly.

Example: (Using ternary operator directly inside JSX)

```jsx
<p>
  <b>Bringing addition guests:</b>{" "}
  {submission.isChecked ? <span>Yes</span> : <span>No</span>}
</p>
```

With this I dont need to create a separate function or JavaScript file for this logic to check the condition to render either Yes or No.
