
const input = document.getElementById("item-input")
const addBtn = document.getElementById("addBtn")
const itemList = document.getElementById("item-list")

addBtn.addEventListener('click', ()=>{
    let inputValue = input.value
    if(inputValue.trim() === "") return
    
    let li = document.createElement('li')
    li.innerText = inputValue
    
    let deleteBtn = document.createElement('button')
    deleteBtn.innerText = "delete"
    deleteBtn.classList.add("delete")
    li.append(deleteBtn)

    itemList.appendChild(li)

    input.value = ""

    deleteBtn.addEventListener('click', ()=>{
        itemList.removeChild(li)
    })

    li.addEventListener("dblclick", (e)=>{
        li.contentEditable = true
        li.focus()
    })

    li.addEventListener('blur', ()=>{
        li.contentEditable = false
    })
})

