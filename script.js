//DOM = Document Object Model 
//      Represent the page we see in web browser and provides with 
//      API to interact with , web Browser constructs HTML doc
//      and all the elements in Tree-Like representation
//      JS can interact with DOM dynamically like

document.title = "My website"
document.body.style.backgroundColor = "hsla(0, 45%, 86%, 1.00)";

const username = " Taseen"

const welcomeMsg = document.getElementById("welcome")

welcomeMsg.textContent += username === " " ? `Guest` : username;

console.dir(document);