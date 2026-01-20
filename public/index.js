console.log("Welcome to js guysssssssss");
const socket = io();

// let btn = document.getElementById("btn");
// btn.addEventListener("click", () => {
//   socket.emit("from_client", () => {
//     console.log("I am from client side");
//   });
// });

// socket.on("from_server", () => {
//   let div = document.getElementById("from_server");
//   let p = document.createElement("p");
//   p.textContent = "Socket is running in your chat application";
//   div.appendChild(p);
// });

let input = document.getElementById("chatBox");
let btn = document.getElementById("send");
let msgList = document.getElementById("msgList");

btn.addEventListener("click", () => {
  socket.emit("new_msg", { msg: input.value });
  input.value = "";
});

socket.on("msg_rcvd", (data) => {
  let li = document.createElement("li");
  li.textContent = data.msg;
  msgList.appendChild(li);
});
