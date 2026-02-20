function changeText() {
 window.onload = function() {
  alert("Welcome to Your Dream Job Page!");
}
    const textElement = document.getElementById("text");
}
function sayGoodJob() {
    alert("Great Job!");
}

function changeColor() {
    const colors =["gray","yellow","lightblue","lightgreen","orange"];
    document.body.style.backgroundColor =
    colors[Math.floor(Math.random() * colors.length)];
}
let stars = 0;

function showAnimation() {
    stars++;
    document.getElementById("stars").innerText = stars
    document.getElementById("magicSound").play();
    let job =
    document.getElementById("jobInput").value.toLowerCase();

  let result = document.getElementById("result");

  if (job.includes("astronaut")) {
    result.innerHTML = "🚀🌙✨";
  }
  else if (job.includes("doctor")) {
    result.innerHTML = "👩‍⚕️💉❤️";
  }
  else if (job.includes("teacher")) {
    result.innerHTML = "👩‍🏫📚⭐";
  }
  else {
    result.innerHTML = "🌈✨ Follow your dream!";
  }
}

if(stars%5 === 0) {
  alert("You earned a star! Keep going!");
}
result.innerHTML += "<br>" + stars + " stars earned!";
function randomJob() {
  const jobs = [
    "Astronaut 🚀",
    "Doctor 👩‍⚕️",
    "Teacher 👩‍🏫",
    "Pilot ✈️",
    "Artist 🎨",
    "Scientist 🔬"
  ];

  let random =
    jobs[Math.floor(Math.random() * jobs.length)];

  document.getElementById("randomResult").innerText =
    "You could be a " + random;
}
function resetGame() {
  stars = 0;
  document.getElementById("stars").innerText = stars;
  document.getElementById("result").innerHTML = "";
  document.getElementById("randomResult").innerText = "";
}

