function AdicionarTarefa(){
    let ValorDoInput = document.querySelector("input").value
    
    let li = document.createElement("li")
    li.innerHTML = ValorDoInput 
   
    document.querySelector("ul").appendChild(li)

    ValorDoInput = ""

}
