//ROWWW


let DUMLAO = [
  { USERNAME: "Dumalaoarvz", PASSWORD: "Parasetukmol"},
];
localStorage.setItem("DUMLAO", JSON.stringify("DUMLAO"));


//SAVEEEE

let CRED = JSON.parse(localStorage.getItem("DUMLAO"));
let tbody = document.querySelector("#table-body");
CRED.forEach(SEYB => {
  let row = 
  <tr>
    <td>${SEYB.USERNAME}</td>
    <td>${SEYB.PASSWORD}</td>
  </tr>
  tbody.innerHTML += row;
});

document.getElementById("REGFORM")
        .addEventListener("submit", function (event) {
          event.preventDefault();
       
          let username = document.getElementById("username").value;
          let password = document.getElementById("password").value;
     
          let user = {
          
            username: username,
            password: password,
          };

          localStorage.setItem(username, JSON.stringify(user));
          alert("DATA RECORDED");
          window.location.href = "FormLog.html";
        });


        //Add event listener is used to add handler or actions likes clicking or pressing