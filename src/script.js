characters = {
  nev: "EmpressNev",
  farah: "far-faraway",
  user3: "character3",
};

const login = () => {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if (username === characters[character].value) {
    window.location.href = "${character}.html";
  } else if (password != "••••••••" && password != "") {
    alert("Invalid username or password.");
  } else {
    window.location.href = "dashboard-main.html";
  }
};
