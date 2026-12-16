let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let li = document.querySelectorAll("li");
let inp = document.querySelector("input");
btn.addEventListener("click",function (){
    let newli = document.createElement("li");
    newli.innerText = inp.value;
    let newb = document.createElement("button");
    newb.innerText="Delete task";
    newb.classList.add("delete");
     newli.appendChild(newb);
    ul.appendChild(newli);
    inp.value = "";
    
});
ul.addEventListener("click",function(event){
    console.dir(event.target.nodeName);
    if(event.target.nodeName == "BUTTON"){
    let listitem = event.target.parentElement;
    listitem.remove();
     }
})

// You click <button>Delete task</button>.Bubbling kicks in: The click event automatically travels upward through its parents:<button> $\rightarrow$ <li> $\rightarrow$ <ul>.<ul>'s click listener catches the bubbled event.event.target remembers the exact inner element you originally clicked (either "BUTTON" or "LI").if (event.target.nodeName === "BUTTON") acts as a filter—if you clicked the task text ("LI"), do nothing; if you clicked the delete button ("BUTTON"), run the delete logic.event.target.parentElement jumps one step up from the clicked <button> to its enclosing <li>, and .remove() deletes that entire task item.