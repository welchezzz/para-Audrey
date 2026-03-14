function abrirSobre(){

document.querySelector(".sobre").classList.toggle("abierto")

}

/* corazones flotando */

setInterval(()=>{

let corazon=document.createElement("div")

corazon.classList.add("corazon")

corazon.innerHTML="❤️"

corazon.style.left=Math.random()*100+"%"

corazon.style.fontSize=(Math.random()*20+10)+"px"

document.querySelector(".corazones").appendChild(corazon)

setTimeout(()=>{
corazon.remove()
},6000)

},500)