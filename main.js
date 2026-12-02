 let product = []
let divprd = document.querySelector("#product")

async function getdata() {
    const response = await fetch("./plant.json")
    const data = await response.json()
    product = data.plants

    let reference = document.querySelector(".lentgh")
    reference.innerHTML = product.length

    let price = document.querySelector(".price")
    let prix = product.reduce((total, element) => {
        return total + element.price
    }, 0)
    price.textContent = prix + " DH"
    console.log(product)
    afficherplant()

}

function afficherplant() {
    divprd.innerHTML = ""
    //Affichage de produit 
    product.forEach((element, index) => {
        let card = document.createElement("div");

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
        card.appendChild(modefier)
        card.appendChild(btnsupp);
        divprd.appendChild(card);
    })
}

 
getdata()