const inp=document.querySelector("input");
const btn=document.querySelector("#add");
const todoBox=document.querySelector(".todo-list");
const toggles = document.querySelectorAll(".theme-toggle");

toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {

        document.body.classList.toggle("light");

        if(document.body.classList.contains("light")){
            localStorage.setItem("theme", "light");
        } else {
            localStorage.setItem("theme", "dark");
        }

    });
});

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){
    document.body.classList.add("light");
}


btn.addEventListener("click",()=>{
    if(inp.value.trim()== "") return;

todoBox.innerHTML+=`<div class="li">
    <h3>${inp.value}</h3>
    <div>
        <button class="btn edit">edit</button>
        <button class="btn delete">delete</button>
    </div>
</div>`;

inp.value="";

});

todoBox.addEventListener("click", (e) => {

    if(e.target.classList.contains("delete")) {
       const task = e.target.closest(".li");
       task.remove();
    }

    if(e.target.classList.contains("edit")) {
        const task = e.target.closest(".li");
        const taskName = task.querySelector("h3");
        const newTaskName = prompt("Enter new task name:", taskName.textContent);
        if (newTaskName !== null) {
            taskName.textContent = newTaskName;
        }
    }

});

