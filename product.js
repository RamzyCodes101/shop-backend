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

const soldOutProducts2 = products.filter((item) => item.inStock === true)
console.log(soldOutProducts2.length)
console.log(soldOutProducts2)