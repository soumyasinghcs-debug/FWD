fetch("http://localhost:3000/api/daily-word")
  .then(res => res.json())
  .then(data => {
    document.getElementById("word").innerText = data.word;
    document.getElementById("meaning").innerText = data.meaning;
    document.getElementById("explanation").innerText = data.explanation;
    document.getElementById("example").innerText = data.example;
  })
  .catch(err => {
    document.getElementById("word").innerText = "Failed to load word";
    console.error(err);
  });
