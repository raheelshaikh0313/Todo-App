const todolist = document.getElementById("todolist")
const inputvalue = document.getElementById("todoinput")
const addBtn = document.getElementById("todobtn")

let editLi = null

function addtodo(e){
    e.preventDefault()

    if(inputvalue.value.trim() === ""){
        alert("Please enter a task")
        return
    }

    // 🔁 UPDATE MODE
    if(editLi !== null){
        editLi.querySelector("span").innerText = inputvalue.value
        editLi = null
        addBtn.innerText = "➕ Add"
        inputvalue.value = ""
        return
    }

    // ➕ ADD MODE
    const li = document.createElement("li")
    const delbtn = document.createElement("button")
    const updatebtn = document.createElement("button")
    const textSpan = document.createElement("span")

    textSpan.innerText = inputvalue.value

    delbtn.innerHTML = `<i class="fa-solid fa-trash"></i>`
    updatebtn.innerHTML = `<i class="fa-solid fa-pen"></i>`

    delbtn.className = "icon-btn delete"
    updatebtn.className = "icon-btn update"

    delbtn.onclick = () => li.remove()

    updatebtn.onclick = () => {
        inputvalue.value = textSpan.innerText
        editLi = li
        addBtn.innerText = "✏️ Update"
    }

    li.append(delbtn, updatebtn, textSpan)
    todolist.append(li)

    inputvalue.value = ""
}
