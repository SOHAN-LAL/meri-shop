

let shops = [
    { id: "sharma-store", naam: "Sharma General Store", categories: ["Kirana", "Dairy", "Stationery"], jagah: "Main Bazaar", khuli: true },
    { id: "gupta-dairy", naam: "Gupta Dairy", categories: ["Dairy", "Mithai"], jagah: "Sector 6", khuli: true },
    { id: "jain-medical-hall", naam: "Jain Medical Hall", categories: ["Medical"], jagah: "Railway Road", khuli: true },
    { id: "kumar-sabzi-bhandar", naam: "Kumar Sabzi Bhandar", categories: ["Sabzi", "Phal"], jagah: "Sabzi Mandi", khuli: true },
    { id: "bansal-bakery", naam: "Bansal Bakery", categories: ["Bakery", "Mithai"], jagah: "Line Paar", khuli: false },
    { id: "singh-hardware", naam: "Singh Hardware", categories: ["Hardware"], jagah: "Jhajjar Road", khuli: true },
    { id: "ravi-stationery", naam: "Ravi Stationery", categories: ["Stationery", "Gifts"], jagah: "Purana Bus Adda", khuli: false },
    { id: "aggarwal-sweets", naam: "Aggarwal Sweets", categories: ["Mithai", "Bakery", "Namkeen"], jagah: "Main Bazaar", khuli: true }
];

let products = [
    { id: "atta", shopId: "sharma-store", naam: "Atta (5 kg)", daam: 250, stock: 5 },
    { id: "daal", shopId: "sharma-store", naam: "Daal (5 kg)", daam: 250, stock: 15 },
    { id: "doodh", shopId: "sharma-store", naam: "Doodh (1 Ltr)", daam: 80, stock: 25 },
    { id: "chawal", shopId: "sharma-store", naam: "Chawal (5 kg)", daam: 400, stock: 0 },
    { id: "notebook", shopId: "sharma-store", naam: "Notebook (1 piece)", daam: 30, stock: 50 },
    { id: "dahi", shopId: "sharma-store", naam: "Dahi (500 g)", daam: 35, stock: 9 },

    { id: "gupta-doodh", shopId: "gupta-dairy", naam: "Doodh (1 Ltr)", daam: 66, stock: 40 },
    { id: "gupta-paneer", shopId: "gupta-dairy", naam: "Paneer (200 g)", daam: 90, stock: 6 },
    { id: "gupta-rasgulla", shopId: "gupta-dairy", naam: "Rasgulla (1 kg)", daam: 240, stock: 8 },

    { id: "jain-crocin", shopId: "jain-medical-hall", naam: "Crocin (15 tablet)", daam: 30, stock: 20 },
    { id: "jain-dettol", shopId: "jain-medical-hall", naam: "Dettol (250 ml)", daam: 120, stock: 12 }
];

let users = [
    { email: "sharma@merishop.in", password: "sharma123", role: "dukaandaar", naam: "Sharma ji", shopId: "sharma-store" },
    { email: "admin@merishop.in", password: "admin123", role: "admin", naam: "Sohan" }
];
