const btn = document.querySelector(".box_btn")
const box = document.querySelector(".box_content-image")

async function fetchImages() {
    alert("Кнопка нажата!")
    
    try {
        document.getElementById("messages__loader").style.display = "block"
        const response = await fetch("https://dog.ceo/api/breeds/image/random/20")
        if (!response.ok) {
            throw new Error("Ошибка при загрузке изображений")
        }
        const data = await response.json()
        console.log("Данные получены", data)
        if (data) {
            displayImages(data.message)
        } 
    } catch (err) {
        console.log("Ошибка", err)
        alert ("Не удалось загрузить изображения.")
    } finally{
        document.getElementById("messages__loader").style.display = "none"
    }
}

function displayImages(images) {
    box.innerHTML = ""
    images.forEach(image => {
        const img = document.createElement("img")
        img.src = image
        box.appendChild(img)
    });
}


btn.addEventListener("click", fetchImages)