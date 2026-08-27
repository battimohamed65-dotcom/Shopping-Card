






function add(price, countId, x) {
    const count = document.getElementById(countId)
    const total = document.getElementById("total")

    result = eval(count.textContent + "+" + x)
    if (result > 0) {
        count.textContent = result
    } else {
        count.textContent = 0
    }

    resultprice = eval(total.textContent + "+" + price * x)
    if (resultprice > 0) {
        total.textContent = resultprice
    } else {
        total.textContent = 0
    }


}
function del(elementId, price, countId) {
    const count = document.getElementById(countId)
    const element = document.getElementById(elementId)
    const total = document.getElementById("total")
    const v = confirm("Are you sure you want to delete this item?")

    if (v === true) {
        result = eval(total.textContent + "-(" + count.textContent + "*" + price + ")")
        total.textContent = result
        element.style.display = "none"
    }
}

function Fav(element) {
 if(element.style.color === "red"){
    element.style.color = "black"
 }
 else{
    element.style.color = "red"
 }
}