// =====================================
// 1. Arrow Functions
// =====================================

const showMessage = () => {

  alert("Arrow Function Working!");

};


// =====================================
// 2. DOM Introduction
// =====================================

function domIntro() {

  alert("DOM allows JavaScript to access HTML elements.");

}


// =====================================
// 3. querySelector
// =====================================

function useQuerySelector() {

  let para = document.querySelector(".para");

  para.style.color = "red";

  console.log(para);

}


// =====================================
// 4. getElementById
// =====================================

function useGetElementById() {

  let element = document.getElementById("demo");

  element.style.backgroundColor = "yellow";

  console.log(element);

}


// =====================================
// 5. getElementsByTagName
// =====================================

function useTagName() {

  let headings = document.getElementsByTagName("h3");

  console.log(headings);

  headings[0].style.color = "blue";

}


// =====================================
// 6. textContent
// =====================================

function showTextContent() {

  let box = document.getElementById("textContentBox");

  alert(box.textContent);

}


// =====================================
// 7. innerText
// =====================================

function showInnerText() {

  let box = document.getElementById("innerTextBox");

  alert(box.innerText);

}


// =====================================
// 8. innerHTML
// =====================================

function showInnerHTML() {

  let box = document.getElementById("htmlBox");

  alert(box.innerHTML);

}


// =====================================
// 9. createElement
// =====================================

function createNewElement() {

  let newPara = document.createElement("p");

  newPara.innerText = "New Paragraph Created";

  document.getElementById("newElementArea").appendChild(newPara);

}


// =====================================
// 10. appendChild
// =====================================

function appendItem() {

  let li = document.createElement("li");

  li.innerText = "JavaScript";

  document.getElementById("list").appendChild(li);

}


// =====================================
// 11. removeChild
// =====================================

function removeItem() {

  let list = document.getElementById("removeList");

  if(list.lastElementChild){

    list.removeChild(list.lastElementChild);

  }

}


// =====================================
// 12. classList
// =====================================

// classList is used to manage classes.


// =====================================
// 13. classList add
// =====================================

function addClass() {

  let heading = document.getElementById("addClassHeading");

  heading.classList.add("active");

}


// =====================================
// 14. classList remove
// =====================================

function removeClassName() {

  let heading = document.getElementById("removeClassHeading");

  heading.classList.remove("active");

}


// =====================================
// 15. Style via JavaScript
// =====================================

function changeStyle() {

  let heading = document.getElementById("styleHeading");

  heading.style.color = "white";

  heading.style.backgroundColor = "black";

  heading.style.padding = "10px";

  heading.style.fontSize = "30px";

}