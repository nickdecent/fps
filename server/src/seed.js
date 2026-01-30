import prisma from './db.js';

// Reusing the mock data from frontend
const MOCK_DB = {
    cpu: [
        { name: 'Intel Core i9-14900K', price: 589, brand: 'Intel', specs: '24 Cores, 6.0 GHz' },
        { name: 'AMD Ryzen 9 7950X3D', price: 699, brand: 'AMD', specs: '16 Cores, 5.7 GHz' },
        { name: 'Intel Core i7-14700K', price: 409, brand: 'Intel', specs: '20 Cores, 5.6 GHz' },
        { name: 'AMD Ryzen 7 7800X3D', price: 399, brand: 'AMD', specs: '8 Cores, 5.0 GHz' },
        { name: 'Intel Core i5-13600K', price: 299, brand: 'Intel', specs: '14 Cores, 5.1 GHz' }
    ],
    gpu: [
        { name: 'NVIDIA RTX 4090', price: 1599, brand: 'NVIDIA', specs: '24GB GDDR6X' },
        { name: 'NVIDIA RTX 4080 Super', price: 999, brand: 'NVIDIA', specs: '16GB GDDR6X' },
        { name: 'AMD Radeon RX 7900 XTX', price: 949, brand: 'AMD', specs: '24GB GDDR6' },
    ],
    motherboard: [
        { name: 'ASUS ROG Maximus Z790', price: 699, brand: 'ASUS', specs: 'E-ATX, WiFi 7' },
        { name: 'MSI MAG X670E Tomahawk', price: 299, brand: 'MSI', specs: 'ATX, WiFi 6E' },
    ],
    ram: [
        { name: 'Corsair Dominator Titanium 64GB', price: 289, brand: 'Corsair', specs: 'DDR5-6600 CL32' },
        { name: 'G.Skill Trident Z5 RGB 32GB', price: 129, brand: 'G.Skill', specs: 'DDR5-6000 CL30' },
    ],
    storage: [
        { name: 'Samsung 990 PRO 2TB', price: 179, brand: 'Samsung', specs: 'NVMe Gen4, 7450 MB/s' },
    ],
    psu: [
        { name: 'Corsair RM1000x', price: 189, brand: 'Corsair', specs: '1000W 80+ Gold' },
    ],
    case: [
        { name: 'Lian Li O11 Dynamic EVO', price: 159, brand: 'Lian Li', specs: 'Mid Tower' },
    ],
    cooling: [
        { name: 'NZXT Kraken Elite 360', price: 279, brand: 'NZXT', specs: '360mm AIO' },
    ]
};

async function main() {
    console.log('Seeding database...');

    // Clear existing
    await prisma.product.deleteMany();

    for (const [category, products] of Object.entries(MOCK_DB)) {
        for (const p of products) {
            await prisma.product.create({
                data: {
                    category,
                    name: p.name,
                    brand: p.brand,
                    price: p.price,
                    specs: p.specs,
                    image: ''
                }
            });
        }
    }

    console.log('Database seeded.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
