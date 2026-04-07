// classList add, remove va toogle
const h1 = document.querySelector("h1")
const btn = document.querySelector(".style")

const btnlight = document.querySelector(".btnlight")
const btndark = document.querySelector(".btndark")
const style = document.querySelector(".style")

btndark.addEventListener("click", ()=>{
	document.body.classList.add("dark")
})
btnlight.addEventListener("click", ()=>{
	document.body.classList.remove("dark")
})
style.addEventListener("click", ()=>{
	h1.classList.toggle("katta")
})

// ======================
const qizil = document.querySelector(".qizil")
const sariq = document.querySelector(".sariq")
const yashil = document.querySelector(".yashil")

qizil.addEventListener("click",()=>{
	qizil.classList.add("red")
	sariq.classList.remove("yellow")
	yashil.classList.remove("green")
})

sariq.addEventListener("click", () => {
	sariq.classList.add("yellow")
	qizil.classList.remove("red")
	yashil.classList.remove("green")
})

yashil.addEventListener("click", () => {
	yashil.classList.add("green")
	qizil.classList.remove("red")
	sariq.classList.remove("yellow")
})

// ===================================================

const lists=document.querySelectorAll("li")

lists.forEach((list)=>{
	list.addEventListener("click",()=>{
		list.classList.toggle("chiziq")
	})
})
