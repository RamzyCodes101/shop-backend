const shopName = "Salma's"
let itemSold = 0

itemSold = itemSold + 1

console.log(shopName)
console.log(itemSold)

const product = {
    id : 1,
    name : "Creed Rice 5kg",
    priceCents :  1275,
    inStock : true
}

console.log(product.name)
console.log(product.priceCents / 100)

const products = [
    { 
        id: 1,
        name: 'Creed Rice 5kg',
        priceCents: 1275,
        inStock: true  
    }, 
    {
        id: 2,
        name: 'Frytol Oil',
        priceCents: 450,
        inStock: false
    },
    {
        id: 3,
        name: 'Sugar 0.5kg',
        priceCents: 10,
        inStock: true
    }
]

console.log(products.length)
console.log(products[0].name)
console.log(products[2].priceCents)

function formatPrice(cents) {
    return '$' + (cents / 100).toFixed(2)
}

console.log(formatPrice(1275))
console.log(formatPrice(450))
console.log(formatPrice(products[1].priceCents))

for (const item of products) {
    if(item.inStock) {
        console.log(`${item.name} - ${(formatPrice(item.priceCents))}`)
    } else {
        console.log(`${item.name} - ${(formatPrice(item.priceCents))} - sold out`)
    }
}

const inStockProducts = []

for(let i = 0; i < products.length; i++) {
    if(products[i].inStock === true){
        inStockProducts.push(products[i])
    } 
}

console.log(inStockProducts.length)
console.log(inStockProducts)

const soldOutProducts = products.filter((item) => item.inStock === false)

console.log(soldOutProducts.length)
console.log(soldOutProducts)

const inStockProducts2 = products.filter((item) => item.inStock === true)
console.log(inStockProducts2.length)
console.log(inStockProducts2)

const rice = products.find((item) => item.name === "Creed Rice 5kg")
console.log(rice)
console.log(formatPrice(rice.priceCents))

const productTwo = products.find((item) => item.id === 2)
console.log(productTwo.name)
console.log(formatPrice(productTwo.priceCents))

const productNine = products.find((item) => item.id === 99)
console.log(productNine)

function getProductByName(name){
    const found = products.find((item) => item.name === name)

    if (found === undefined) {
        return "Product not found"
    }

    return found
}

console.log(getProductByName("Sugar 0.5kg"))
console.log(getProductByName("Milk"))

function getProductById(id){
    const findId = products.find((item) => item.id === id)

    if (findId === "undefined") {
        return "Product id not found"
    }

    return findId
}

console.log(getProductById(2))
console.log(getProductById(99))