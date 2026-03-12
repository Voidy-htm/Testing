// element.addEventListener("event", function())
// addEventListener в отличие от метода onclick многофункциональный

// let button = document.getElementById("btn");

// button.addEventListener("click", function(){
//     alert("Кнопка нажата!");
// });

// let input = document.getElementById("inp");
// let text = document.getElementById("text");

// input.addEventListener("input", function(){
//     text.textContent = input.value
// })


// let city = document.getElementById("city");

// city.addEventListener("change", function(){
//     alert("Вы выбрали: " + city.value);
// });


let text = document.getElementById("text")

text.addEventListener("mouseover", function(){
    text.style.color = "red";
    text.style.backgroundColor = "black"
    text.textContent = "А теперь нажми(ЛКМ)"
})

text.addEventListener("mouseout", function(){
    text.style.color = "black";
    text.style.backgroundColor = "white"
})

let body = document.getElementById("body");

text.addEventListener("click", function(){
    let link = document.createElement("a")
    link.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    link.textContent = "Я ссылка"

    text.remove();
    body.appendChild(link)
})








// Task
// let btn = document.getElementById("sp")
// btn.style.marginLeft = "590px"
// btn.style.padding = "10px 20px"
// btn.style.fontSize = "26px"
// btn.style.cursor = "pointer"
// let text = document.getElementById("text")
// text.style.textAlign = "center"

// btn.addEventListener("onclick", function(){
//     text.textContent = "Wassup"
//     btn.remove()
// })