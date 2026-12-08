let product = [] //tableau vide
let divprd = document.querySelector("#product")

async function getdata() {
    try {
        const response = await fetch("./DATA/plant.json")
        const data = await response.json()

        let storage = JSON.parse(localStorage.getItem("product"))
        if (storage && storage.length > 0) product = storage
        else product = data.plants

        calculer_Total_Prix_de_plant()
        reference_total()
        afficherplant(product)
        uniter()
        stockcritique()
        ajouter()
    } catch (error) {

        let erreur = document.createElement("p")
        erreur.textContent = "Une erreur est survenue : " + error.message
        erreur.classList.add("col-span-full", "w-full", "min-h-[250px]", "flex", "items-center", "justify-center", "text-center", "text-3xl", "font-bold", "text-red-400", "bg-red-900", "rounded-xl", "p-8")

        divprd.appendChild(erreur)
    }
}

function afficherplant(plants) {
    divprd.textContent = ""
    //Affichage de produit 
    plants.forEach((element) => {
        let card = document.createElement("div");

        //crea les button de modefier et de suupression
        let btnsupp = document.createElement("button")

        btnsupp.textContent = "Supprimer"
        btnsupp.classList.add("border", "bg-red-500", "p-2", "rounded-xl", "supprimer")
        btnsupp.setAttribute("data-id", element.id)

        let modefier = document.createElement("button")
        modefier.textContent = "Modifier"
        modefier.classList.add("border", "bg-blue-500", "p-2", "rounded-xl", "modefier")
        modefier.setAttribute("data-id", element.id)

        card.className = "border rounded-xl p-4 shadow-sm bg-[#E5F9BD]";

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
            <p class="mt-1 pb-4 text-[#125C13] font-bold">
                category : ${element.category}
            </p>
        `;


        if (element.quantity < 5) {
            let paragraphe = document.createElement("p")
            paragraphe.classList.add("bg-red-500", "text-white", "rounded", "p-2", "flex", "justify-center", "items-center", "order-2", "m-2")
            paragraphe.textContent = "En stock critique"
            card.prepend(paragraphe)
        }

        card.appendChild(modefier)
        card.appendChild(btnsupp);
        divprd.appendChild(card);

        btnsupp.addEventListener("click", (e) => {
            Swal.fire({
                title: "Êtes-vous sûr ?",
                text: "Vous ne pourrez pas récupérer cette plante !",
                icon: "warning",
                showCancelButton: true,
                confirmButtonText: "Oui, supprimer",
                cancelButtonText: "Annuler",
                confirmButtonColor: "#d33"
            }).then((result)=>{
                console.log(result);
                
                if(result.isConfirmed){
                    suppremerCart(e.target.dataset.id)
                    afficherplant(product)
                }
            })
             
        })


        modefier.addEventListener("click", (e) => {
            console.log(e.target)
            modefication(e.target.dataset.id)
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
    stockcritique()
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

function stockcritique() {
    let stockspan = document.querySelector(".critique")
    let critique = product.filter(element => element.quantity < 5).length


    stockspan.textContent = critique
}

function uniter() {
    let unite = document.querySelector(".unite")
    let clacunit = product.reduce((total, element) => {
        return Number(total) + Number(element.quantity)
    }, 0)
    unite.textContent = clacunit
}

function ajouter() {

    let btn = document.querySelector(".addprd")
    btn.addEventListener("click", (e) => {
        e.preventDefault();

        if (!rejex()) {
            return
        }
        let obtcard = {
            id: Date.now(),
            name: document.querySelector("#name").value,
            scientificName: document.querySelector("#scientificName").value,
            category: document.querySelector("#category").value,
            exposition: document.querySelector("#exposition").value,
            watering: document.querySelector("#watering").value,
            quantity: document.querySelector("#quantity").value,
            price: document.querySelector("#price").value,
            image: document.querySelector("#image").value
        }

        product.push(obtcard);
        console.log(product)
        localStorage.setItem("product", JSON.stringify(product))
        calculer_Total_Prix_de_plant()
        reference_total()
        afficherplant(product)
        uniter()
        stockcritique()

        document.querySelector("#my_modal_1").close();
    })
}

function modefication(id) {

    document.querySelector("#modal_modifier").showModal()

    let plant = product.find(element => element.id == id)

    document.querySelector("#editname").value = plant.name
    document.querySelector("#editcategory").value = plant.category
    document.querySelector("#editscientificName").value = plant.scientificName
    document.querySelector("#editexposition").value = plant.exposition
    document.querySelector("#editwatering").value = plant.watering
    document.querySelector("#editquantity").value = plant.quantity
    document.querySelector("#editprice").value = plant.price
    document.querySelector("#editimage").value = plant.image

    let clickmodefier = document.querySelector(".modefier2")
    clickmodefier.addEventListener("click", (e) => {


        if (!rejexModifier()) {
            return;
        }

        let index = product.findIndex(element => element.id == id)

        product[index].name = document.querySelector("#editname").value
        product[index].category = document.querySelector("#editcategory").value
        product[index].scientificName = document.querySelector("#editscientificName").value
        product[index].exposition = document.querySelector("#editexposition").value
        product[index].watering = document.querySelector("#editwatering").value
        product[index].quantity = document.querySelector("#editquantity").value
        product[index].price = document.querySelector("#editprice").value
        product[index].image = document.querySelector("#editimage").value


        localStorage.setItem("product", JSON.stringify(product))
        afficherplant(product)
        calculer_Total_Prix_de_plant()
        reference_total()
        uniter()
        stockcritique()

        document.querySelector("#modal_modifier").close()
    })
}

function rejex() {
    //partie de rejex
    let valide = true

    let name = document.querySelector("#name")
    let price = document.querySelector("#price").value
    let quantity = document.querySelector("#quantity").value
    let scientificName = document.querySelector("#scientificName").value
    let regex = /^[a-zA-ZÀ-ÿ\s]+$/

    if (!name.value.trim()) {
        document.querySelector("#error-name").textContent = "Nom obligatoire"
        valide = false
    }

    if (!price.trim()) {
        document.querySelector("#error-price").textContent = "Prix obligatoire"
        valide = false
    }

    if (!quantity.trim()) {
        document.querySelector("#error-quantity").textContent = "Quantité obligatoire"
        valide = false
    }

    if (!scientificName.trim()) {
        document.querySelector("#error-scientificName").textContent = "Nom scientifique obligatoire"
        valide = false
    }
    if (!regex.test(name.value)) {
        document.querySelector("#error-name").textContent = "Nom obligatoire"
        valide = false
    }
    if (Number(price) < 0) {
        document.querySelector("#error-price").textContent = "Le prix doit être positif"
        valide = false
    }

    if (Number(quantity) < 0) {
        document.querySelector("#error-quantity").textContent = "La quantité doit être positive"
        valide = false
    }
    if (!regex.test(scientificName)) {
        document.querySelector("#error-scientificName").textContent = " scientificName obligatoire"
        valide = false
    }

    return valide
}

function rejexModifier() {

    let valide = true;

    let errorPrice = document.querySelector("#error-editprice");
    let errorQuantity = document.querySelector("#error-editquantity");

    let price = document.querySelector("#editprice").value;
    let quantity = document.querySelector("#editquantity").value;

    if (!price.trim()) {
        errorPrice.textContent = "Prix obligatoire";
        valide = false;
    }

    if (!quantity.trim()) {
        errorQuantity.textContent = "Quantité obligatoire";
        valide = false;
    }

    if (Number(price) < 0) {
        errorPrice.textContent = "Le prix doit être positif";
        valide = false;
    }

    if (Number(quantity) < 0) {
        errorQuantity.textContent = "La quantité doit être positive";
        valide = false;
    }
    return valide;
}


let filter_1 = document.querySelector("#f")

function filter() {

    let filtrprd = product.filter(element => {

        let nameOk = element.name.toLowerCase().includes(filter_1.value.toLowerCase())

        let categoryOk = element.category.toLowerCase().includes(select.value.toLowerCase())
        console.log(categoryOk && nameOk);

        return categoryOk && nameOk
    })
    if (trier.value == "name") {
        filtrprd.sort((a, b) => a.name.localeCompare(b.name))
    }

    else if (trier.value == "-name") {
        filtrprd.sort((a, b) => b.name.localeCompare(a.name))
    }

    else if (trier.value == "price") {
        filtrprd.sort((a, b) => a.price - b.price)
    }

    else if (trier.value == "-price") {
        filtrprd.sort((a, b) => b.price - a.price)
    }

    else if (trier.value == "quantity") {
        filtrprd.sort((a, b) => a.quantity - b.quantity)
    }

    else if (trier.value == "-quantity") {
        filtrprd.sort((a, b) => b.quantity - a.quantity)
    }


    afficherplant(filtrprd)
}

filter_1.addEventListener("input", filter)

let select = document.querySelector("#category-select")


select.addEventListener("change", filter)

let trier = document.querySelector("#trier")
trier.addEventListener("change", filter)

getdata()

