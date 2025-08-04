// TODO: Fetch an activity with the Bored API - Let's pseudocode!

// ONLY JS - Make your app suggest the user an activity

// const activities = ["surfing", "hiking", "golf", "watching anime", "take a walk", "code"];

// select elements
// const button = document.querySelector(".btn-warning");
// const result = document.querySelector("#activity");

// listen to a click on the button
// button.addEventListener("click", (event) =>{
//   // console.log(event);  
//   // get a random activity
//   const randomIndex = Math.floor(Math.random() * activities.length);
//   const randomActivity = activities[randomIndex];
//   // change the DOM
//   result.innerText = randomActivity;
// });


// JS + API - Get activities from an API

// 1. Select elements we need (button. h2)
const button = document.querySelector(".btn-warning");
const result = document.querySelector("#activity");
const url = "https://bored.api.lewagon.com/api/activity/";

console.log("Before the click event"); // 1

// 2. Listen to a click on the button
button.addEventListener("click", (event) =>{
  // 2.5. Fetch the activities from the bored API
  console.log("After event listener"); // 3
  fetch(url)
    .then(response => response.json())
    .then((data) => {
      // console.log(data.activity);
      console.log("The data arrives"); // 5
      
      // 3. Change the DOM (display the activity)
      result.innerText = data.activity
    })
    console.log("After the fetch"); // 4
});

console.log("After the code"); // 2







// const url = "https://api.github.com/users/noemi-ashizuka";
