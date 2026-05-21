// js/data.js

// Using "let" to maintain consistency with the project style
// This is the "Master Database" for MartCart. 
// Every sneaker on the site will be loaded from here.

const sneakers = [
    {
        id: "nike-jordan-4-retro",
        brand: "NIKE",
        name: "Air Jordan 4 Retro",
        price: 180000,
        category: "lifestyle",
        description: "The Air Jordan 4 Retro returns with a timeless design that continues to define sneaker culture. Crafted with premium materials and featuring the iconic visible Air unit, this pair offers unmatched comfort and a bold aesthetic.",
        mainImage: "trending3.jpeg",
        images: ["trending3.jpeg", "airj1.jpeg", "airj2.jpeg", "airj3.jpeg"]
    },
    {
        id: "adidas-campus-00s",
        brand: "ADIDAS",
        name: "Campus 00s",
        price: 120000,
        category: "classics",
        description: "A modern spin on a classic 80s silhouette. The Campus 00s features a chunky aesthetic, premium suede upper, and signature Adidas branding for a versatile street-style look.",
        mainImage: "trending2.jpeg",
        images: ["trending2.jpeg", "campus1.jpeg", "campus2.jpeg", "campus3.jpeg"]
    },
    {
        id: "puma-speedcat-og",
        brand: "PUMA",
        name: "Suede XL",
        price: 150000,
        category: "sports",
        description: "Inspired by the fast-paced world of motorsport. The Puma Speedcat OG features a low-profile design, Sparco branding, and a sleek silhouette that blends performance with everyday luxury.",
        mainImage: "trending1.jpeg",
        images: ["trending1.jpeg", "suede1.jpeg", "suede2.jpeg", "suede3.jpeg"]
    },
    {
        id: "adidas-forum-low-cl",
        brand: "ADIDAS",
        name: "Forum Low CL",
        price: 150000,
        category: "lifestyle",
        description: "The Forum Low CL brings court style to the streets. Featuring a clean colorway and premium leather construction, it's a staple for any sneaker enthusiast looking for comfort and timeless design.",
        mainImage: "trending4.jpeg",
        images: ["trending4.jpeg", "forum.jpeg", "forum2.jpeg", "forum3.jpeg"]
    },
    {
        id: "nike-dunk-low-green",
        brand: "NIKE",
        name: "Dunk Low George Green",
        price: 190000,
        category: "lifestyle",
        description: "The Nike Dunk Low George Green features a vibrant color palette on a classic silhouette. With its soft leather overlays and cushioned midsole, it offers both heritage style and all-day comfort.",
        mainImage: "trending5.jpeg",
        images: ["trending5.jpeg", "dunk1.jpeg", "dunk2.jpeg", "dunk3.jpeg"]
    },
    {
        id: "nike-air-max-90",
        brand: "NIKE",
        name: "Air Max 90",
        price: 140000,
        category: "running",
        description: "Nothing as fly, nothing as comfortable, nothing as proven. The Air Max 90 stays true to its OG running roots with the iconic Waffle sole, stitched overlays and classic TPU accents.",
        mainImage: "trending1.jpeg",
        images: ["trending1.jpeg", "airj1.jpeg", "airj2.jpeg", "airj3.jpeg"]
    },
    {
        id: "New Balance 9060",
        brand: "NEW BALANCE",
        name: "New Balance 9060",
        price: 160000,
        category: "lifestyle",
        description: "A futuristic, chunky silhouette that pulls inspiration from the 990 series and early 2000s running tech.",
        mainImage: "balance1.jpeg",
        images: ["balance1.jpeg", "balance2.jpeg", "balance3.jpeg", "balance4.jpeg"]
    },
    {
        id: "Nike Air Max 270",
        brand: "NIKE",
        name: "Air Max 270",
        price: 120000,
        category: "lifestyle",
        description: "Features a massive Air unit in the heel for a bold look and super-soft cushioning.",
        mainImage: "nike7202.jpeg",
        images: ["nike7202.jpeg", "nike7201.jpeg", "nike7203.jpeg", "nike7205.jpeg"]
    },
    {
        id: "Nike Air Vapormax Plus",
        brand: "NIKE",
        name: "Air Vapormax Plus",
        price: 125000,
        category: "lifestyle",
        description: "A futuristic design that combines the classic Air Max Plus upper with revolutionary Vapormax tech.",
        mainImage: "sport.jpeg",
        images: ["sport.jpeg", "vapor1.jpeg", "vapor2.jpeg", "vapor3.jpeg"]
    },
    {
        id: "Nike Zoom Vomero 5",
        brand: "NIKE",
        name: "Zoom Vomero 5",
        price: 190000,
        category: "lifestyle",
        description: "A complex, layered tech-runner that offers a vintage 2000s look with modern Zoom Air comfort.",
        mainImage: "zoom1.jpeg",
        images: ["zoom1.jpeg", "zoom2.jpeg", "zoom3.jpeg", "zoom4.jpeg"]
    },
    {
        id: "Nike P-6000",
        brand: "NIKE",
        name: "P-6000",
        price: 200000,
        category: "lifestyle",
        description: "A mash-up of Pegasus sneakers from the past, featuring breathable mesh and sporty horizontal overlays.",
        mainImage: "p1.jpeg",
        images: ["p1.jpeg", "p2.jpeg", "p3.jpeg", "p4.jpeg"]
    },
    {
        id: "Adidas Ozweego",
        brand: "ADIDAS",
        name: "Ozweego",
        price: 150000,
        category: "lifestyle",
        description: "A bold, chunky 90s-inspired trainer that combines futuristic design lines with plush Adiprene cushioning.",
        mainImage: "oz1.jpeg",
        images: ["oz1.jpeg", "oz2.jpeg", "oz3.jpeg", "oz4.jpeg"]
    },
    {
        id: "Adidas NMD_R1",
        brand: "ADIDAS",
        name: "NMD_R1",
        price: 140000,
        category: "lifestyle",
        description: "A pioneer of modern lifestyle wear, featuring a stretchy knit upper and the famous energy-returning Boost midsole.",
        mainImage: "r1.jpeg",
        images: ["r1.jpeg", "r2.jpeg", "r3.jpeg", "r4.jpeg"]
    },
    {
        id: "Adidas Ultraboost 5",
        brand: "ADIDAS",
        name: "Ultraboost 5",
        price: 123000,
        category: "lifestyle",
        description: "While born for running, its walking on clouds feel and sleek shape make it a top-tier choice for all-day comfort.",
        mainImage: "ultra1.jpeg",
        images: ["ultra1.jpeg", "ultra2.jpeg", "ultra3.jpeg", "ultra4.jpeg"]
    },
    {
        id: "Adidas Nizza",
        brand: "ADIDAS",
        name: "Nizza",
        price: 170000,
        category: "lifestyle",
        description: "A low-profile, canvas skate-inspired shoe that offers a laid-back, summer-ready aesthetic.",
        mainImage: "nizza.jpeg",
        images: ["nizza.jpeg", "nizza1.jpeg", "nizza2.jpeg", "nizza3.jpeg"]
    },
    {
        id: "New Balance 2002R",
        brand: "NEW BALANCE",
        name: "2002R",
        price: 90000,
        category: "lifestyle",
        description: "Originally a high-end runner, it’s now the king of lifestyle comfort with its technical N-ergy outsole.",
        mainImage: "2002R1.jpeg",
        images: ["2002R1.jpeg", "2002R2.jpeg", "2002R3.jpeg", "2002R4.jpeg"]
    },
    {
        id: "New Balance 327",
        brand: "NEW BALANCE",
        name: "327",
        price: 95000,
        category: "lifestyle",
        description: "A bold, 70s-inspired lifestyle shoe featuring an oversized 'N' logo and a unique studded traction sole..",
        mainImage: "3271.jpeg",
        images: ["3271.jpeg", "3272.jpeg", "3273.jpeg", "3274.jpeg"]
    },
    {
        id: "New Balance 1906R",
        brand: "NEW BALANCE",
        name: "1906R",
        price: 95000,
        category: "lifestyle",
        description: "A tech runner icon that focuses on a breathable mesh upper and a complex, supportive sole unit.",
        mainImage: "1906R1.jpeg",
        images: ["1906R1.jpeg", "1906R2.jpeg", "1906R3.jpeg", "1906R4.jpeg"]
    },
    {
        id: "New Balance 530",
        brand: "NEW BALANCE",
        name: "530",
        price: 95000,
        category: "lifestyle",
        description: "The ultimate retro-dad sneaker, featuring a classic white mesh base and metallic overlays.",
        mainImage: "5301.JPEG",
        images: ["5301.JPEG", "5302.JPEG", "5303.JPEG", "5304.JPEG"]
    },
    {
        id: "Nike Pegasus 41",
        brand: "NIKE",
        name: "Pegasus 41",
        price: 120000,
        category: "lifestyle",
        description: "The workhorse with wings—a reliable, everyday trainer loved by runners of all levels.",
        mainImage: "peagasus1.jpeg",
        images: ["peagasus1.jpeg", "peagasus2.jpeg", "peagasus3.jpeg", "peagasus4.jpeg"]
    },
    {
        id: "Nike Air Force 1 '07",
        brand: "NIKE",
        name: "Nike Air Force 1 '07",
        price: 120000,
        category: "classics",
        description: "The ultimate basketball-turned-lifestyle icon, famous for its clean leather and chunky midsole.",
        mainImage: "airforce1.jpeg",
        images: ["airforce1.jpeg", "airforce2.jpeg", "airforce3.jpeg", "airforce4.jpeg"]
    },
    {
        id: "Nike Air Max 90",
        brand: "NIKE",
        name: "Nike Air Max 90",
        price: 160000,
        category: "classics",
        description: "A 90s masterpiece featuring the visible Air window and bold, TPU accents.",
        mainImage: "max1.jpeg",
        images: ["max1.jpeg", "max2.jpeg", "max3.jpeg", "max4.jpeg"]
    },
    {
        id: "Nike Cortez",
        brand: "NIKE",
        name: "Nike Cortez",
        price: 160000,
        category: "classics",
        description: "Nike’s original track shoe from 1972, offering a slim profile and unmistakable retro vibes.",
        mainImage: "coretez1.jpeg",
        images: ["coretez1.jpeg", "coretez2.jpeg", "coretez3.jpeg", "coretez4.jpeg"]
    },
    {
        id: "Nike Blazer Mid '77",
        brand: "NIKE",
        name: "Nike Blazer Mid '77",
        price: 160000,
        category: "classics",
        description: "A vintage-style mid-top with a large Swoosh and exposed foam on the tongue.",
        mainImage: "mid1.jpeg",
        images: ["mid1.jpeg", "mid2.jpeg", "mid3.jpeg", "mid4.jpeg"]
    },
    {
        id: "Nike Airmax 1",
        brand: "NIKE",
        name: "Nike Airmax 1",
        price: 100000,
        category: "classics",
        description: "The shoe that started it all—the first-ever sneaker to showcase visible Air technology.",
        mainImage: "airm1.jpeg",
        images: ["airm1.jpeg", "airm2.jpeg", "airm3.jpeg", "airm4.jpeg"]
    },
    {
        id: "Nike LeBron 21",
        brand: "NIKE",
        name: "Nike Lebron 21",
        price: 200000,
        category: "sports",
        description: "Engineered for the next generation of play, providing containment and explosive power for basketball.",
        mainImage: "lebron1.jpeg",
        images: ["lebron1.jpeg", "lebron2.jpeg", "lebron3.jpeg", "lebron4.jpeg"]
    },
    {
        id: "Nike G.T. Cut 3",
        brand: "NIKE",
        name: "Nike G.T. Cut 3",
        price: 210000,
        category: "sports",
        description: "A low-profile basketball shoe designed for quick cuts and stop-on-a-dime traction.",
        mainImage: "cut1.jpeg",
        images: ["cut1.jpeg", "cut2.jpeg", "cut3.jpeg", "cut4.jpeg"]
    },
    {
        id: "Nike Mercurial Superfly 9",
        brand: "NIKE",
        name: "Nike Mercurial Superfly 9",
        price: 220000,
        category: "sports",
        description: "An elite soccer cleat built for speed, featuring a Zoom Air unit specifically for the pitch.",
        mainImage: "fly1.jpeg",
        images: ["fly1.jpeg", "fly2.jpeg", "fly3.jpeg", "fly4.jpeg"]
    },
    {
        id: "Nike Metcon 9",
        brand: "NIKE",
        name: "Nike Metcon 9",
        price: 190000,
        category: "sports",
        description: "The gold standard for cross-training, with a wide heel and durable wrap for rope climbs and lifting.",
        mainImage: "met1.jpeg",
        images: ["met1.jpeg", "met2.jpeg", "met3.jpeg", "met4.jpeg"]
    },
    {
        id: "Nike Sabrina 2",
        brand: "NIKE",
        name: "Nike Sabrina 2",
        price: 170000,
        category: "sports",
        description: "A lightweight, snappy basketball shoe designed for the versatile, fast-paced playing style of Sabrina Ionescu.",
        mainImage: "sab1.jpeg",
        images: ["sab1.jpeg", "sab2.jpeg", "sab3.jpeg", "sab4.jpeg"]
    }
    // We can add many more sneakers here later!
];

// Helper function to get a product by ID
function getProductById(id) {
    return sneakers.find(s => s.id === id);
}

console.log("Product Data Loaded.");
