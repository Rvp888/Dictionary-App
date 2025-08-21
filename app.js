let input = document.querySelector("#input");
let searchBtn = document.querySelector("#search");
let notFound = document.querySelector(".not_found");
let defBox = document.querySelector(".def");
let audioBox = document.querySelector(".audio");
let loading = document.querySelector(".loading");
let apiKey = "64a4039a-e56d-462c-8a8a-8e18e5bebdbc";

searchBtn.addEventListener("click", function (e) {
  e.preventDefault();

  // Clear Previous data
  audioBox.innerHTML = "";
  defBox.innerText = "";
  notFound.innerText = "";

  // Get input data
  let word = input.value;

  // call API get data
  if (word === "") {
    alert("Word is required");
    return;
  }

  getData(word);
});

async function getData(word) {
  loading.style.display = "block";
  // Ajax call
  const response = await fetch(
    `https://dictionaryapi.com/api/v3/references/learners/json/${word}?key=${apiKey}`
  );

  const data = await response.json();
  console.log(data);
  // If empty result
  if (!data.length) {
    loading.style.display = "none";
    notFound.innerText = "No result found!";
    return;
  }

  // if result is suggestions
  if (typeof data[0] === "string") {
    loading.style.display = "none";
    let heading = document.createElement("h3");
    heading.innerText = "Did you mean?";
    notFound.appendChild(heading);

    data.forEach((element) => {
      let suggestion = document.createElement("span");
      suggestion.classList.add("suggested");
      suggestion.innerText = element;
      notFound.appendChild(suggestion);
    });

    return;
  }

  // If result found
  loading.style.display = "none";
  let definition = data[0].shortdef[0];
  defBox.innerText = definition;

  // Sound
  const soundName = data[0].hwi.prs[0].sound.audio;
  if (soundName) {
    renderSound(soundName);
  }
}

function renderSound(soundName) {
  // https://media.merriam-webster.com/soundc11
  let subfolder = soundName.charAt(0);
  let soundSrc = `https://media.merriam-webster.com/soundc11/${subfolder}/${soundName}.wav?key=${apiKey}`;

  let aud = document.createElement("audio");
  aud.src = soundSrc;
  aud.controls = true;

  audioBox.appendChild(aud);
}
