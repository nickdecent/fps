export const CATEGORIES = [
    { id: 'cpu', label: 'Processor', icon: 'Cpu' },
    { id: 'gpu', label: 'Graphics Card', icon: 'Layout' },
    { id: 'motherboard', label: 'Motherboard', icon: 'Box' },
    { id: 'ram', label: 'Memory (RAM)', icon: 'Component' },
    { id: 'storage', label: 'Storage', icon: 'HardDrive' },
    { id: 'psu', label: 'Power Supply', icon: 'Zap' },
    { id: 'case', label: 'Case', icon: 'BoxSelect' },
    { id: 'cooling', label: 'Cooling', icon: 'Thermometer' }
];

export const MOCK_DB = {
    cpu: [
        { id: 'c1', name: 'Intel Core i9-14900K', price: 589, brand: 'Intel', specs: '24 Cores, 6.0 GHz' },
        { id: 'c2', name: 'AMD Ryzen 9 7950X3D', price: 699, brand: 'AMD', specs: '16 Cores, 5.7 GHz' },
        { id: 'c3', name: 'Intel Core i7-14700K', price: 409, brand: 'Intel', specs: '20 Cores, 5.6 GHz' },
        { id: 'c4', name: 'AMD Ryzen 7 7800X3D', price: 399, brand: 'AMD', specs: '8 Cores, 5.0 GHz' },
        { id: 'c5', name: 'Intel Core i5-13600K', price: 299, brand: 'Intel', specs: '14 Cores, 5.1 GHz' }
    ],
    gpu: [
        { id: 'g1', name: 'NVIDIA RTX 4090', price: 1599, brand: 'NVIDIA', specs: '24GB GDDR6X' },
        { id: 'g2', name: 'NVIDIA RTX 4080 Super', price: 999, brand: 'NVIDIA', specs: '16GB GDDR6X' },
        { id: 'g3', name: 'AMD Radeon RX 7900 XTX', price: 949, brand: 'AMD', specs: '24GB GDDR6' },
        { id: 'g4', name: 'NVIDIA RTX 4070 Ti Super', price: 799, brand: 'NVIDIA', specs: '16GB GDDR6X' },
        { id: 'g5', name: 'AMD Radeon RX 7800 XT', price: 499, brand: 'AMD', specs: '16GB GDDR6' }
    ],
    motherboard: [
        { id: 'm1', name: 'ASUS ROG Maximus Z790', price: 699, brand: 'ASUS', specs: 'E-ATX, WiFi 7' },
        { id: 'm2', name: 'MSI MAG X670E Tomahawk', price: 299, brand: 'MSI', specs: 'ATX, WiFi 6E' },
        { id: 'm3', name: 'Gigabyte Z790 AORUS Elite', price: 249, brand: 'Gigabyte', specs: 'ATX, WiFi 6E' }
    ],
    ram: [
        { id: 'r1', name: 'Corsair Dominator Titanium 64GB', price: 289, brand: 'Corsair', specs: 'DDR5-6600 CL32' },
        { id: 'r2', name: 'G.Skill Trident Z5 RGB 32GB', price: 129, brand: 'G.Skill', specs: 'DDR5-6000 CL30' },
        { id: 'r3', name: 'TeamGroup T-Force Delta 32GB', price: 99, brand: 'TeamGroup', specs: 'DDR5-5600 CL36' }
    ],
    storage: [
        { id: 's1', name: 'Samsung 990 PRO 2TB', price: 179, brand: 'Samsung', specs: 'NVMe Gen4, 7450 MB/s' },
        { id: 's2', name: 'WD_BLACK SN850X 2TB', price: 159, brand: 'WD', specs: 'NVMe Gen4, 7300 MB/s' },
        { id: 's3', name: 'Crucial T700 1TB', price: 169, brand: 'Crucial', specs: 'NVMe Gen5, 11700 MB/s' }
    ],
    psu: [
        { id: 'p1', name: 'Corsair RM1000x', price: 189, brand: 'Corsair', specs: '1000W 80+ Gold' },
        { id: 'p2', name: 'Seasonic Vertex GX-1200', price: 259, brand: 'Seasonic', specs: '1200W 80+ Gold, ATX 3.0' },
        { id: 'p3', name: 'MSI MPG A850G', price: 129, brand: 'MSI', specs: '850W 80+ Gold, ATX 3.0' }
    ],
    case: [
        { id: 'ca1', name: 'Lian Li O11 Dynamic EVO', price: 159, brand: 'Lian Li', specs: 'Mid Tower, Dual Chamber' },
        { id: 'ca2', name: 'Hyte Y70 Touch', price: 359, brand: 'Hyte', specs: 'Mid Tower, Integration Screen' },
        { id: 'ca3', name: 'NZXT H9 Flow', price: 159, brand: 'NZXT', specs: 'Mid Tower, Dual Chamber' }
    ],
    cooling: [
        { id: 'co1', name: 'NZXT Kraken Elite 360', price: 279, brand: 'NZXT', specs: '360mm AIO, LCD Screen' },
        { id: 'co2', name: 'Lian Li Galahad II LCD', price: 249, brand: 'Lian Li', specs: '360mm AIO, LCD Screen' },
        { id: 'co3', name: 'Corsair iCUE H150i Elite', price: 219, brand: 'Corsair', specs: '360mm AIO, LCD Screen' }
    ]
};

export const PRESETS = [
    {
        id: 'budget',
        label: 'Budget Gaming',
        subLabel: '1080p Ultra',
        price: 1250,
        parts: {
            cpu: MOCK_DB.cpu[4],
            gpu: MOCK_DB.gpu[4],
            ram: MOCK_DB.ram[2],
            motherboard: MOCK_DB.motherboard[2],
            storage: MOCK_DB.storage[1],
            psu: MOCK_DB.psu[2],
            case: MOCK_DB.case[2],
            cooling: MOCK_DB.cooling[2]
        }
    },
    {
        id: 'midrange',
        label: 'Mid-Range',
        subLabel: '1440p High FPS',
        price: 2100,
        parts: {
            cpu: MOCK_DB.cpu[3],
            gpu: MOCK_DB.gpu[3],
            ram: MOCK_DB.ram[1],
            motherboard: MOCK_DB.motherboard[1],
            storage: MOCK_DB.storage[0],
            psu: MOCK_DB.psu[0],
            case: MOCK_DB.case[0],
            cooling: MOCK_DB.cooling[2]
        }
    },
    {
        id: 'high-end',
        label: 'High-End',
        subLabel: '4K Gaming',
        price: 3500,
        parts: {
            cpu: MOCK_DB.cpu[1],
            gpu: MOCK_DB.gpu[1],
            ram: MOCK_DB.ram[0],
            motherboard: MOCK_DB.motherboard[0],
            storage: MOCK_DB.storage[0],
            psu: MOCK_DB.psu[1],
            case: MOCK_DB.case[1],
            cooling: MOCK_DB.cooling[0]
        }
    },
    {
        id: 'workstation',
        label: 'Workstation',
        subLabel: 'Rendering & AI',
        price: 4200,
        parts: {
            cpu: MOCK_DB.cpu[0],
            gpu: MOCK_DB.gpu[0],
            ram: MOCK_DB.ram[0],
            motherboard: MOCK_DB.motherboard[0],
            storage: MOCK_DB.storage[2],
            psu: MOCK_DB.psu[1],
            case: MOCK_DB.case[0],
            cooling: MOCK_DB.cooling[0]
        }
    },
    {
        id: 'streaming',
        label: 'Streaming Pro',
        subLabel: 'Single PC Setup',
        price: 2800,
        parts: {
            cpu: MOCK_DB.cpu[2],
            gpu: MOCK_DB.gpu[1],
            ram: MOCK_DB.ram[1],
            motherboard: MOCK_DB.motherboard[1],
            storage: MOCK_DB.storage[0],
            psu: MOCK_DB.psu[0],
            case: MOCK_DB.case[0],
            cooling: MOCK_DB.cooling[2]
        }
    },
    {
        id: 'ultimate',
        label: 'Ultimate Flagship',
        subLabel: 'Zero Compromise',
        price: 5500,
        parts: {
            cpu: MOCK_DB.cpu[0],
            gpu: MOCK_DB.gpu[0],
            ram: MOCK_DB.ram[0],
            motherboard: MOCK_DB.motherboard[0],
            storage: MOCK_DB.storage[2],
            psu: MOCK_DB.psu[1],
            case: MOCK_DB.case[1],
            cooling: MOCK_DB.cooling[0]
        }
    }
];

export const GAMES = [
    {
        id: 'cyberpunk',
        title: 'Cyberpunk 2077',
        image: 'https://images.unsplash.com/photo-1592155931584-901ac15763e3?auto=format&fit=crop&q=80&w=600',
        requirements: {
            gpuTier: { 'NVIDIA RTX 4090': 9, 'RTX 4080': 8, 'RTX 4070': 6, 'RX 7900': 8 }, // Simplistic mapping
            minGpuCost: 600
        }
    },
    {
        id: 'valorant',
        title: 'Valorant',
        image: 'https://images.unsplash.com/photo-1624138784180-40dd9ecc24e9?auto=format&fit=crop&q=80&w=600',
        requirements: {
            minGpuCost: 200
        }
    },
    {
        id: 'eldenring',
        title: 'Elden Ring',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=600',
        requirements: {
            minGpuCost: 400
        }
    }
];
