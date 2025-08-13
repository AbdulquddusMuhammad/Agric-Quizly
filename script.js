const jokeButton = document.querySelector("#jokeButton");
const jokeField = document.querySelector("#jokeField");
const jokeContainer = document.querySelector("#jokeContainer");
const punchline = document.querySelector("#punchline");
const anotherFunc = document.querySelector("#anotherFunc");

jokeButton.addEventListener("click", () => {
  console.log("Button Clicked");
  jokeContainer.classList.toggle("rotate");
  jokeField.classList.toggle("disappear");
  punchline.classList.toggle("appear");
  punchline.classList.toggle("rotate");
});

const joke = fetch("https://official-joke-api.appspot.com/random_joke")
  .then((response) => response.json())
  .then((data) => {
    console.log(data);
    jokeField.innerText = data.setup;
    punchline.innerText = data.punchline;
  })
  .catch((err) => {
    console.error(err);
  });

anotherFunc.addEventListener("click", () => {
  console.log("button click 2");
  jokeContainer.classList.remove("rotate");
  jokeField.classList.remove("disappear");
  punchline.classList.remove("appear");
  punchline.classList.remove("rotate");
  const joke = fetch("https://official-joke-api.appspot.com/random_joke")
    .then((response) => response.json())
    .then((data) => {
      console.log(data);
      jokeField.innerText = data.setup;
      punchline.innerText = data.punchline;
    })
    .catch((err) => {
      console.error(err);
    });
});
