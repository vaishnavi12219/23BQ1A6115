fetch("http://4.224.186.213/evaluation-service/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    email: "bommavarapuvaishnavi@gmail.com",
    name: "Bommavarapu vaishnavi",
    mobileNo: "9014025312",
    githubUsername: "https://github.com/vaishnavi12219",
    rollNo: "23BQ1A6115",
    accessCode: "QQdEYy"
  })
})
.then(res => res.json())
.then(data => console.log(data))
.catch(err => console.log(err));