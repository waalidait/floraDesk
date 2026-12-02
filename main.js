let product = []
let divprd = document.querySelector("#product")

async function getdata() {
    const response = await fetch("./plant.json")
    const data = await response.json()

    let storage = JSON.parse(localStorage.getItem("product"))
    if (storage && storage.length > 0) product = storage
    else product = data.plants

    calculer_Total_Prix_de_plant()
    reference_total()
    afficherplant()
    uniter()
}

function afficherplant() {
    divprd.innerHTML = ""
    //Affichage de produit 
    product.forEach((element, index) => {
        let card = document.createElement("div");

        //crea les button de modefier et de suupression
        let btnsupp = document.createElement("button")

        btnsupp.textContent = "supprimmer"
        btnsupp.classList.add("border", "bg-red-500", "p-2", "rounded-xl", "supprimer")
        btnsupp.setAttribute("data-id", element.id)

        let modefier = document.createElement("button")
        modefier.textContent = "modefier"
        modefier.classList.add("border", "bg-blue-500", "p-2", "rounded-xl", "modefier")
        modefier.setAttribute("data-id", element.id)

        card.className = "border rounded-xl p-4 bg-white shadow-sm";
 
        card.innerHTML = `
            <img src="${element.image}" 
                 class="w-full h-48 object-cover rounded-lg">

            <h2 class="font-bold text-xl mt-3">
                ${element.name}
            </h2>

            <p class="text-green-700 font-bold mt-2">
                ${element.price} DH
            </p>

            <p class="text-gray-600 mt-1">
                Quantiter : ${element.quantity}
            </p>
        `; 
       

  if(element.quantity < 5){
            let paragraphe = document.createElement("p")
            paragraphe.classList.add("bg-red-500","text-white","rounded", "p-2","flex","justify-center","items-center","order-2","m-2")
            paragraphe.textContent="produi 9reb issali"
            card.prepend(paragraphe)
        }
        card.appendChild(modefier)
        card.appendChild(btnsupp);
        divprd.appendChild(card);

        btnsupp.addEventListener("click", (e) => {
            suppremerCart(e.target.dataset.id)
            afficherplant(product)
        })
    })
}


//fun de seppression
function suppremerCart(id) {
    let index = product.findIndex(element => element.id == id)
    product.splice(index, 1)
    localStorage.setItem("product", JSON.stringify(product))

    calculer_Total_Prix_de_plant()
    reference_total()
    afficherplant(product)
     uniter()
}


// fun calculer total de prix
function calculer_Total_Prix_de_plant() {
    let price = document.querySelector(".price")
    let prix = product.reduce((total, element) => {
        return total + element.price * element.quantity
    }, 0)
    price.textContent = prix + " DH"
}


//calculer reference total
function reference_total() {
    let reference = document.querySelector(".lentgh")
    reference.innerHTML = product.length
}

function uniter(){
    let unite = document.querySelector(".unite")
    let clacunit = product.reduce((total,element)=>{
        return total + element.quantity 
    },0)
    unite.textContent = clacunit
}

function ajouter(){
    let
}
getdata()