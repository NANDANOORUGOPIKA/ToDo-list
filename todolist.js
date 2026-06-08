function add(){
    let input = document.getElementById("txt").value;
    let ul = document.querySelector("ul");

    let li = document.createElement("li");  
    li.innerText = input
    ul.append(li)

}