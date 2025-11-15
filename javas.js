const inputbox = document.getElementById("input-box");
const addbtn = document.getElementById("add-btn");
const todolist = document.getElementById("todo-list");

addbtn.addEventListener("click", () => {
    if (inputbox.value.trim() === "") {
        alert("this is emtay");
        return;
    }
    createTodo(inputbox.value);
    inputbox.value = "";
});

function createTodo(text) {
    const li = document.createElement("li");
    li.className = "bg-white flex justify-between items-center px-4 py-2 rounded-md shadow";

    const span = document.createElement("span");
    span.textContent = text;
    span.className = "text-gray-900";

    const btnContainer = document.createElement("div");
    btnContainer.className = "flex gap-2";

    const completeBtn = document.createElement("button");
    completeBtn.className = "bg-[#28a745] text-white px-3 py-1 rounded hover:bg-green-600";
    completeBtn.innerHTML = "✔";
    completeBtn.onclick = () => {
        span.classList.toggle("line-through");
        span.classList.toggle("text-gray-600");
    };

    const editBtn = document.createElement("button");
    editBtn.className = "bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700";
    editBtn.innerHTML = "✏";
    editBtn.onclick = () => {
        const newText = prompt("Edit ToDo:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText;
        }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700";
    deleteBtn.innerHTML = "🗑";
    deleteBtn.onclick = () => {
        li.remove();
    };

    btnContainer.appendChild(completeBtn);
    btnContainer.appendChild(editBtn);
    btnContainer.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(btnContainer);

    todolist.appendChild(li);
}
