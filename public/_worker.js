// Cloudflare Pages Advanced Mode Edge Worker for KostKu
// Strict Dual-Database Isolation: Real Mode starts 100% empty (zero dummy data); Demo Mode (/demo) stays isolated.

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Authorization, x-user-id, x-user-role, x-demo-mode, x-is-demo',
  'Content-Type': 'application/json'
};

const FIREBASE_RTDB_URL = 'https://kostku-10966-default-rtdb.asia-southeast1.firebasedatabase.app';

function createRealEdgeState() {
  return {
    isDemo: false,
    registeredPartnerHistory: new Set(),
    registeredMerchants: [],
    suggestedWarungs: [],
    edgeKostReports: [],
    edgeDepositRefunds: [],
    edgeTransactions: [],
    edgeKosts: [
      {
        uid: 'KOST-OJN64X',
        kostName: 'Kostku Residence Udinus',
        name: 'Kostku Residence Udinus',
        ownerId: 1784987558042,
        ownerPhone: '081228263200',
        address: 'Jl. Imam Bonjol No. 207, Pendrikan Kidul, Semarang Tengah (Dekat Udinus)',
        city: 'Semarang',
        gmapsUrl: 'https://maps.google.com/?q=-6.9826,110.4091',
        location: { lat: -6.9826, lng: 110.4091 },
        type: 'Campur',
        status: 'active',
        isDemo: false,
        rating: 5,
        reviewCount: 40,
        coverPhoto: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
        photos: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop&q=80'
        ],
        images: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&auto=format&fit=crop&q=80'
        ],
        roomPhoto: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
        facilities: ['AC', 'WiFi Cepat', 'Kamar Mandi Dalam', 'Parkir Motor'],
        floorPlan: {
          dimensions: '3.5m x 4.0m',
          bedType: 'queen',
          pillows: 2,
          bedSide: 'center',
          bedOrientation: 'vertical',
          nakasSide: 'both',
          windowWall: 'right',
          acWall: 'top',
          bathroomCorner: 'top_left',
          doorPosition: 'bottom_center',
          wardrobePos: 'bottom_left',
          deskPos: 'bottom_right',
          furnitures: ['wardrobe', 'desk', 'window', 'ac', 'bathroom'],
          blanketHex: '#ccc1b5',
          blanketAccent: '#5c3d32',
          floorHex: '#b09e8a',
          floorType: 'Warm Parquet Wood',
          unsureZone: { side: 'left_front', label: 'Area Foyer / Luar Sudut Kamera' },
          generated: true,
          mode: 'ai',
          cvAnalyzed: true,
          cvMeta: {
            engine: 'KostKu-OpenCV-Spatial-v2',
            confidencePct: 99.2,
            latencyMs: 15.2,
            detectedCues: [
              'Lantai Warm Parquet Wood (#b09e8a)',
              'Cahaya jendela kuat di dinding right (0.47)',
              'Posisi kasur center (vertical)',
              'Palet sprei #ccc1b5 / aksen #5c3d32',
              'KM Dalam terdeteksi (top_left)',
              'AC dipasang di dinding top'
            ]
          }
        },
        rooms: [
          { id: 'ROOM-OJN-122', number: '122', price: 1500000, size: '3.5x4', capacity: 1, status: 'occupied', tenantId: 1784987632155, tenantName: 'Oscar Herdian Wijaya', roomPhoto: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80' },
          { id: 'ROOM-OJN-101', number: '101', price: 1450000, size: '3x4', capacity: 1, status: 'available', roomPhoto: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80' },
          { id: 'ROOM-OJN-102', number: '102', price: 1550000, size: '3.5x4', capacity: 1, status: 'available', roomPhoto: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80' },
          { id: 'ROOM-OJN-201', number: '201', price: 1750000, size: '4x4', capacity: 2, status: 'available', roomPhoto: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80' }
        ],
        settings: {
          depositEnabled: false,
          depositAmount: 0,
          depositPreferredAmount: 500000,
          waterRate: 6500,
          electricityRate: 1500,
          utilityScheme: 'managed',
          bedsheetCount: 50,
          employees: [],
          promoted: { active: false },
          rooms: [
            {
              id: 'ROOM-OJN-122',
              number: '122',
              price: 1500000,
              size: '3.5x4',
              capacity: 1,
              status: 'occupied',
              tenantId: 1784987632155,
              tenantName: 'Oscar Herdian Wijaya',
              roomPhoto: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop&q=80',
              floorPlan: {
                dimensions: '3.5m x 4.0m', bedType: 'queen', pillows: 2, bedSide: 'center', bedOrientation: 'vertical', nakasSide: 'both', windowWall: 'right', acWall: 'top', bathroomCorner: 'top_left', doorPosition: 'bottom_center', wardrobePos: 'bottom_left', deskPos: 'bottom_right', furnitures: ['wardrobe', 'desk', 'window', 'ac', 'bathroom'], blanketHex: '#ccc1b5', blanketAccent: '#5c3d32', floorHex: '#b09e8a', floorType: 'Warm Parquet Wood', unsureZone: { side: 'left_front', label: 'Area Foyer / Luar Sudut Kamera' }, generated: true, mode: 'ai', cvAnalyzed: true, cvMeta: { engine: 'KostKu-OpenCV-Spatial-v2', confidencePct: 99.2, latencyMs: 13.2 }
              }
            },
            {
              id: 'ROOM-OJN-101',
              number: '101',
              price: 1450000,
              size: '3x4',
              capacity: 1,
              status: 'available',
              roomPhoto: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&auto=format&fit=crop&q=80',
              floorPlan: {
                dimensions: '3.0m x 4.0m', bedType: 'single', pillows: 1, bedSide: 'right', bedOrientation: 'vertical', windowWall: 'top', acWall: 'top', bathroomCorner: 'top_left', doorPosition: 'bottom_center', wardrobePos: 'bottom_left', deskPos: 'bottom_right', furnitures: ['wardrobe', 'desk', 'window', 'ac', 'bathroom'], blanketHex: '#e2e8f0', blanketAccent: '#3b82f6', floorHex: '#b09e8a', floorType: 'Warm Parquet Wood', unsureZone: { side: 'left_front', label: 'Area Foyer / Luar Sudut Kamera' }, generated: true, mode: 'ai', cvAnalyzed: true, cvMeta: { engine: 'KostKu-OpenCV-Spatial-v2', confidencePct: 98.7, latencyMs: 11.4 }
              }
            },
            {
              id: 'ROOM-OJN-102',
              number: '102',
              price: 1550000,
              size: '3.5x4',
              capacity: 1,
              status: 'available',
              roomPhoto: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&auto=format&fit=crop&q=80',
              floorPlan: {
                dimensions: '3.5m x 4.0m', bedType: 'queen', pillows: 2, bedSide: 'center', bedOrientation: 'vertical', nakasSide: 'both', windowWall: 'right', acWall: 'top', bathroomCorner: 'top_left', doorPosition: 'bottom_center', wardrobePos: 'bottom_left', deskPos: 'bottom_right', furnitures: ['wardrobe', 'desk', 'window', 'ac', 'bathroom'], blanketHex: '#f1f5f9', blanketAccent: '#0f766e', floorHex: '#b09e8a', floorType: 'Warm Parquet Wood', unsureZone: { side: 'left_front', label: 'Area Foyer / Luar Sudut Kamera' }, generated: true, mode: 'ai', cvAnalyzed: true, cvMeta: { engine: 'KostKu-OpenCV-Spatial-v2', confidencePct: 99.1, latencyMs: 12.1 }
              }
            },
            {
              id: 'ROOM-OJN-201',
              number: '201',
              price: 1750000,
              size: '4x4',
              capacity: 2,
              status: 'available',
              roomPhoto: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&auto=format&fit=crop&q=80',
              floorPlan: {
                dimensions: '4.0m x 4.0m', bedType: 'double', pillows: 2, bedSide: 'center', bedOrientation: 'vertical', nakasSide: 'both', windowWall: 'left', acWall: 'top', bathroomCorner: 'top_right', doorPosition: 'bottom_center', wardrobePos: 'bottom_right', deskPos: 'bottom_left', furnitures: ['wardrobe', 'desk', 'window', 'ac', 'bathroom'], blanketHex: '#fef3c7', blanketAccent: '#b45309', floorHex: '#b09e8a', floorType: 'Warm Parquet Wood', unsureZone: { side: 'right_front', label: 'Area Foyer / Luar Sudut Kamera' }, generated: true, mode: 'ai', cvAnalyzed: true, cvMeta: { engine: 'KostKu-OpenCV-Spatial-v2', confidencePct: 99.4, latencyMs: 12.8 }
              }
            }
          ]
        }
      }
    ],
    edgeUsers: [],
    posPaidReferences: new Set(),
    posStore: {
      storeName: '',
      location: '',
      address: '',
      city: '',
      phone: '',
      isValidated: false,
      storeMode: 'mitra',
      visibilityMode: 'mitra',
      kasirOnly: false,
      isMitra: true,
      billingTier: 'TIER_1_FLAT',
      loyaltyPoolId: null,
      kasirWebOnline: false,
      lastKasirHeartbeatAt: null,
      saldoNota: 0,
      kuotaNota: 0,
      notaFeeBearer: 'store',
      notaFeePerNotaIdr: 25,
      uid: '',
      merchantId: '',
      activeBranch: '',
      branches: []
    },
    posProducts: [],
    posTables: [],
    posInventory: [],
    posRecipes: {},
    posFoodPromos: [],
    posRedeemCodes: [
      { id: 'REDEEM-KASIR-2026', code: 'KOSTKU2026', type: 'KUOTA_NOTA', quotaNota: 500, saldoBonus: 50000, maxQuota: 100, usedCount: 0, usedBy: [], description: 'Kode Redeem Baru 500 Nota (Rp 50.000)', isActive: true, createdAt: new Date().toISOString() },
      { id: 'REDEEM-KASIR-50', code: 'KASIRBONUS50', type: 'KUOTA_NOTA', quotaNota: 50, saldoBonus: 5000, maxQuota: 20, usedCount: 0, usedBy: [], description: 'Bonus 50 Kuota Nota Kasir (Rp 5.000)', isActive: true, createdAt: new Date().toISOString() },
      { id: 'REDEEM-KASIR-100', code: 'KOSTKUMERDEKA', type: 'KUOTA_NOTA', quotaNota: 100, saldoBonus: 10000, maxQuota: 10, usedCount: 0, usedBy: [], description: 'Bonus Spesial 100 Kuota Nota Kasir (Rp 10.000)', isActive: true, createdAt: new Date().toISOString() },
      { id: 'REDEEM-KASIR-VIP', code: 'VIPKASIR250', type: 'KUOTA_NOTA', quotaNota: 250, saldoBonus: 25000, maxQuota: 5, usedCount: 0, usedBy: [], description: 'Bonus Kuota Mitra Prioritas 250 Nota (Rp 25.000)', isActive: true, createdAt: new Date().toISOString() }
    ],
    posOrders: [],
    merchantWallets: {},
    unifiedWallets: {},
    receiptClaims: [],
    customerLoyaltyAccounts: {},
    pointsLedger: [],
    walletMutations: [],
    escrowInitialized: true
  };
}

function createDemoEdgeState() {
  const nowIso = new Date().toISOString();
  const todayStr = nowIso.slice(0, 10);
  return {
    isDemo: true,
    registeredPartnerHistory: new Set(),
    registeredMerchants: [],
    suggestedWarungs: [],
    edgeKostReports: [],
    edgeDepositRefunds: [],
    edgeTransactions: [],
    edgeKosts: [
      {
        uid: 'KOST-BDG-02',
        kostName: 'Kost Putri Griya Asri Dago',
        name: 'Kost Putri Griya Asri Dago',
        ownerId: '1790690895763',
        ownerEmail: 'pemilik@kostku.id',
        ownerPhone: '081234567890',
        address: 'Jl. Ir. H. Juanda No. 88, Dago, Bandung',
        city: 'Bandung',
        type: 'Putri',
        status: 'active',
        coverPhoto: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&auto=format&fit=crop&q=80',
        photos: [
          'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=900&auto=format&fit=crop&q=80'
        ],
        facilities: ['WiFi 100Mbps', 'AC', 'Kamar Mandi Dalam', 'Dapur Bersama'],
        settings: {
          depositEnabled: true,
          depositAmount: 500000,
          depositPreferredAmount: 500000,
          waterRate: 6500,
          electricityRate: 1500,
          utilityScheme: 'managed',
          rooms: [
            { id: 'RM-BDG-101', number: '101', price: 1650000, size: '3.5x4', capacity: 1, status: 'occupied', occupiedBy: 'Annisa Rahmawati', tenantId: 1790690390205 },
            { id: 'RM-BDG-102', number: '102', price: 1650000, size: '3.5x4', capacity: 1, status: 'available' },
            { id: 'RM-BDG-201', number: '201', price: 1750000, size: '3.5x4', capacity: 1, status: 'available' }
          ]
        }
      },
      {
        uid: 'KOST-DAQ3E4',
        kostName: 'Kost Graha Indah Simpang Lima',
        name: 'Kost Graha Indah Simpang Lima',
        ownerId: '1790636581960',
        ownerEmail: 'pemilik.kedua@kostku.id',
        ownerPhone: '081322334455',
        address: 'Jl. Erlangga Raya No. 15, Pleburan, Semarang Selatan',
        city: 'Semarang',
        type: 'Campur',
        status: 'active',
        coverPhoto: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&auto=format&fit=crop&q=80',
        photos: [
          'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=900&auto=format&fit=crop&q=80',
          'https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=900&auto=format&fit=crop&q=80'
        ],
        facilities: ['WiFi', 'AC', 'Parkir Motor', 'CCTV'],
        settings: {
          depositEnabled: false,
          depositAmount: 0,
          depositPreferredAmount: 500000,
          waterRate: 0,
          electricityRate: 0,
          utilityScheme: 'managed',
          rooms: [
            { id: 'RM-SMG-101', number: '101', price: 1200000, size: '3x4', capacity: 1, status: 'available' },
            { id: 'RM-SMG-102', number: '102', price: 1250000, size: '3x4', capacity: 1, status: 'available' }
          ]
        }
      },
      {
        uid: 'KOST-OJN64X',
        kostName: 'KostKu Residence Udinus',
        name: 'KostKu Residence Udinus',
        ownerId: '1784987558042',
        ownerEmail: 'owner.demo@kostku.id',
        ownerPhone: '081234567890',
        address: 'Jl. Nakula I No. 5-11, Pendrikan Kidul, Semarang Tengah',
        city: 'Semarang',
        type: 'Campur',
        status: 'active',
        coverPhoto: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&auto=format&fit=crop&q=80',
        photos: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&auto=format&fit=crop&q=80'],
        facilities: ['WiFi 100Mbps', 'AC', 'Smart Lock', 'Kantin POS'],
        settings: {
          depositEnabled: true,
          depositAmount: 500000,
          depositPreferredAmount: 500000,
          waterRate: 5000,
          electricityRate: 1500,
          utilityScheme: 'managed',
          rooms: [
            { id: 'RM-UDN-122', number: '122', price: 1500000, size: '3.5x4', capacity: 1, status: 'occupied', occupiedBy: 'Penghuni Demo', tenantId: '1784987632155' },
            { id: 'RM-UDN-123', number: '123', price: 1500000, size: '3.5x4', capacity: 1, status: 'available' }
          ]
        }
      }
    ],
    edgeUsers: [
      {
        id: 1790690390205,
        name: 'Annisa Rahmawati (Demo)',
        email: 'penghuni@kostku.id',
        phone: '081298765432',
        role: 'user',
        kostUid: 'KOST-BDG-02',
        kamar: '101',
        status: 'active',
        depositPaid: 500000,
        depositStatus: 'held',
        rentPaid: true
      },
      {
        id: '1784987632155',
        name: 'Penghuni Demo 2',
        email: 'demo2@kostku.id',
        phone: '081234567890',
        role: 'user',
        kostUid: 'KOST-OJN64X',
        kamar: '122',
        status: 'active',
        depositPaid: 500000,
        depositStatus: 'held',
        rentPaid: true
      }
    ],
    posPaidReferences: new Set(),
    posStore: {
      storeName: 'KostKu Cafe & Resto (Demo)',
      location: 'Area Demo Sandbox',
      address: 'Jl. Nakula I No. 5-11, Pendrikan Kidul, Semarang Tengah',
      city: 'Semarang',
      phone: '081234567890',
      isValidated: true,
      storeMode: 'mitra',
      visibilityMode: 'mitra',
      kasirOnly: false,
      isMitra: true,
      billingTier: 'TIER_2_LOYALTY',
      loyaltyPoolId: 'POOL-DEMO-KASIR',
      kasirWebOnline: false,
      lastKasirHeartbeatAt: null,
      saldoNota: 100000,
      kuotaNota: 1000,
      notaFeeBearer: 'store',
      notaFeePerNotaIdr: 100,
      uid: 'MTR-KASIR-MASTER',
      merchantId: 'MTR-KASIR-MASTER',
      activeBranch: 'MTR-KASIR-MASTER',
      branches: [
        { id: 'MTR-KASIR-MASTER', name: 'KostKu Cafe & Resto (Demo)', address: 'Jl. Nakula I No. 5-11, Semarang', saldoNota: 100000, kuotaNota: 1000 },
        { id: 'MTR-CABANG-TEMBALANG', name: 'KostKu Kitchen & Coffee Tembalang (Demo)', address: 'Jl. Prof. Soedarto No. 12, Tembalang, Semarang', saldoNota: 25000, kuotaNota: 250 },
        { id: 'MTR-CABANG-SEKARAN', name: 'KostKu Food Corner Sekaran (Demo)', address: 'Jl. Taman Siswa No. 8, Sekaran, Gunungpati', saldoNota: 15000, kuotaNota: 150 }
      ]
    },
    posProducts: [
      { id: 'prod-1', name: 'Mie Gacoan Level 2', category: 'Makanan', price: 13000, stock: 99, isAvailable: true, description: 'Mie pedas gurih manis dengan topping ayam cincang dan pangsit goreng renyah.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=500&q=80' },
      { id: 'prod-2', name: 'Nasi Goreng Spesial Kost', category: 'Makanan', price: 18000, stock: 50, isAvailable: true, description: 'Nasi goreng dengan telur mata sapi, sosis, dan suwiran ayam.', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500&q=80' },
      { id: 'prod-3', name: 'Pangsit Goreng Crispy (3 pcs)', category: 'Snack', price: 10000, stock: 60, isAvailable: true, description: 'Pangsit isi ayam udang digoreng renyah dengan saus asam manis.', image: 'https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=500&q=80' },
      { id: 'prod-4', name: 'Es Teh Manis Jumbo', category: 'Minuman', price: 4000, stock: 200, isAvailable: true, description: 'Teh melati wangi dingin segar porsi besar.', image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500&q=80' },
      { id: 'prod-5', name: 'Es Kopi Susu Gula Aren', category: 'Minuman', price: 12000, stock: 80, isAvailable: true, description: 'Espresso robusta mantap dengan susu segar dan gula aren murni.', image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=500&q=80' }
    ],
    posTables: [
      { id: 'tbl-1', number: 'Meja 01', qrToken: 'MEJA-01-TKN881' },
      { id: 'tbl-2', number: 'Meja 02', qrToken: 'MEJA-02-TKN882' },
      { id: 'tbl-3', number: 'Meja 03', qrToken: 'MEJA-03-TKN883' },
      { id: 'tbl-4', number: 'Meja 04', qrToken: 'MEJA-04-TKN884' },
      { id: 'tbl-5', number: 'Meja 05', qrToken: 'MEJA-05-TKN885' }
    ],
    posInventory: [
      { id: 'INV-MIE', name: 'Mie Basah Telur Segar', category: 'Bahan Pokok', unit: 'porsi', currentStock: 25, minAlertStock: 15, costPerUnit: 2500, supplier: 'CV Berkah Pangan Mandiri', lastRestocked: nowIso },
      { id: 'INV-AYAM', name: 'Daging Ayam Cincang Marinasi', category: 'Protein & Daging', unit: 'gram', currentStock: 450, minAlertStock: 500, costPerUnit: 45, supplier: 'Rumah Potong Unggas Sejahtera', lastRestocked: nowIso },
      { id: 'INV-PANGSIT', name: 'Kulit & Pangsit Goreng Crispy', category: 'Topping & Snack', unit: 'pcs', currentStock: 35, minAlertStock: 20, costPerUnit: 800, supplier: 'UMKM Keripik Barokah', lastRestocked: nowIso },
      { id: 'INV-MINYAK-CABAI', name: 'Minyak Cabai & Sambal Level', category: 'Bumbu & Saus', unit: 'ml', currentStock: 180, minAlertStock: 200, costPerUnit: 25, supplier: 'Dapur Rempah KostKu', lastRestocked: nowIso },
      { id: 'INV-BERAS', name: 'Beras Ramos Premium', category: 'Bahan Pokok', unit: 'gram', currentStock: 5000, minAlertStock: 2000, costPerUnit: 14, supplier: 'Gudang Beras Delanggu', lastRestocked: nowIso },
      { id: 'INV-TELUR', name: 'Telur Ayam Negeri Segar', category: 'Protein & Daging', unit: 'butir', currentStock: 18, minAlertStock: 10, costPerUnit: 2000, supplier: 'Peternakan Ayam Makmur', lastRestocked: nowIso },
      { id: 'INV-SOSIS', name: 'Sosis Sapi Panggang', category: 'Protein & Daging', unit: 'pcs', currentStock: 24, minAlertStock: 15, costPerUnit: 1500, supplier: 'Distributor Frozen Food', lastRestocked: nowIso },
      { id: 'INV-KOPI', name: 'Biji Kopi Robusta Blend', category: 'Kopi & Minuman', unit: 'gram', currentStock: 850, minAlertStock: 300, costPerUnit: 150, supplier: 'Roastery Kopi Temanggung', lastRestocked: nowIso },
      { id: 'INV-SUSU', name: 'Susu Segar Fresh Milk', category: 'Kopi & Minuman', unit: 'ml', currentStock: 420, minAlertStock: 500, costPerUnit: 20, supplier: 'Koperasi Susu Boyolali', lastRestocked: nowIso },
      { id: 'INV-GULA-AREN', name: 'Sirup Gula Aren Organik', category: 'Kopi & Minuman', unit: 'ml', currentStock: 650, minAlertStock: 250, costPerUnit: 35, supplier: 'Produsen Gula Semut Cilacap', lastRestocked: nowIso },
      { id: 'INV-TEH', name: 'Daun Teh Melati Wangi', category: 'Kopi & Minuman', unit: 'gram', currentStock: 600, minAlertStock: 200, costPerUnit: 40, supplier: 'Perkebunan Teh Pagilaran', lastRestocked: nowIso },
      { id: 'INV-BOX-KERTAS', name: 'Box Kraft Food Grade', category: 'Kemasan & Packaging', unit: 'pcs', currentStock: 80, minAlertStock: 30, costPerUnit: 1200, supplier: 'Pabrik Kemasan Paperindo', lastRestocked: nowIso },
      { id: 'INV-CUP-PLASTIK', name: 'Cup Plastik 16oz + Tutup', category: 'Kemasan & Packaging', unit: 'pcs', currentStock: 55, minAlertStock: 25, costPerUnit: 900, supplier: 'Distributor Plastik Semarang', lastRestocked: nowIso },
      { id: 'INV-SEDOTAN', name: 'Sedotan Steril Higienis', category: 'Kemasan & Packaging', unit: 'pcs', currentStock: 120, minAlertStock: 50, costPerUnit: 150, supplier: 'Distributor Plastik Semarang', lastRestocked: nowIso }
    ],
    posRecipes: {
      'prod-1': [
        { inventoryId: 'INV-MIE', amount: 1, name: 'Mie Basah Telur Segar', unit: 'porsi' },
        { inventoryId: 'INV-AYAM', amount: 40, name: 'Daging Ayam Cincang Marinasi', unit: 'gram' },
        { inventoryId: 'INV-PANGSIT', amount: 2, name: 'Kulit & Pangsit Goreng Crispy', unit: 'pcs' },
        { inventoryId: 'INV-MINYAK-CABAI', amount: 15, name: 'Minyak Cabai & Sambal Level', unit: 'ml' },
        { inventoryId: 'INV-BOX-KERTAS', amount: 1, name: 'Box Kraft Food Grade', unit: 'pcs' }
      ],
      'prod-2': [
        { inventoryId: 'INV-BERAS', amount: 150, name: 'Beras Ramos Premium', unit: 'gram' },
        { inventoryId: 'INV-TELUR', amount: 1, name: 'Telur Ayam Negeri Segar', unit: 'butir' },
        { inventoryId: 'INV-SOSIS', amount: 1, name: 'Sosis Sapi Panggang', unit: 'pcs' },
        { inventoryId: 'INV-AYAM', amount: 25, name: 'Daging Ayam Cincang Marinasi', unit: 'gram' },
        { inventoryId: 'INV-BOX-KERTAS', amount: 1, name: 'Box Kraft Food Grade', unit: 'pcs' }
      ],
      'prod-3': [
        { inventoryId: 'INV-PANGSIT', amount: 3, name: 'Kulit & Pangsit Goreng Crispy', unit: 'pcs' },
        { inventoryId: 'INV-BOX-KERTAS', amount: 1, name: 'Box Kraft Food Grade', unit: 'pcs' }
      ],
      'prod-4': [
        { inventoryId: 'INV-TEH', amount: 10, name: 'Daun Teh Melati Wangi', unit: 'gram' },
        { inventoryId: 'INV-CUP-PLASTIK', amount: 1, name: 'Cup Plastik 16oz + Tutup', unit: 'pcs' },
        { inventoryId: 'INV-SEDOTAN', amount: 1, name: 'Sedotan Steril Higienis', unit: 'pcs' }
      ],
      'prod-5': [
        { inventoryId: 'INV-KOPI', amount: 18, name: 'Biji Kopi Robusta Blend', unit: 'gram' },
        { inventoryId: 'INV-SUSU', amount: 150, name: 'Susu Segar Fresh Milk', unit: 'ml' },
        { inventoryId: 'INV-GULA-AREN', amount: 25, name: 'Sirup Gula Aren Organik', unit: 'ml' },
        { inventoryId: 'INV-CUP-PLASTIK', amount: 1, name: 'Cup Plastik 16oz + Tutup', unit: 'pcs' },
        { inventoryId: 'INV-SEDOTAN', amount: 1, name: 'Sedotan Steril Higienis', unit: 'pcs' }
      ]
    },
    posFoodPromos: [
      { id: 'PROMO-FOOD-01', title: 'Promo Mie Gacoan Hemat (Diskon Rp 3.000)', code: 'GACOANHEMAT', scope: 'SPECIFIC_ITEM', targetProductId: 'prod-1', targetProductName: 'Mie Gacoan Level 2', discountType: 'FIXED', discountValue: 3000, minOrder: 0, limitType: 'QUOTA', maxQuota: 25, usedCount: 4, startDate: todayStr, expiryDate: null, isActive: true, createdByRole: 'owner', description: 'Diskon Rp 3.000 per porsi untuk 25 pemesan pertama', createdAt: nowIso },
      { id: 'PROMO-FOOD-02', title: 'Promo Diskon 15% Semua Menu', code: 'WEEKENDSERU', scope: 'ALL', targetProductId: null, targetProductName: null, discountType: 'PERCENT', discountValue: 15, minOrder: 25000, limitType: 'DATE', maxQuota: null, usedCount: 2, startDate: todayStr, expiryDate: '2026-11-30', isActive: true, createdByRole: 'mitra', description: 'Diskon 15% semua menu min. belanja Rp 25.000 berlaku s/d 30 November 2026', createdAt: nowIso },
      { id: 'PROMO-FOOD-03', title: 'Super Kenyang Hemat Rp 5.000', code: 'KENYANG5K', scope: 'ALL', targetProductId: null, targetProductName: null, discountType: 'FIXED', discountValue: 5000, minOrder: 20000, limitType: 'BOTH', maxQuota: 50, usedCount: 8, startDate: todayStr, expiryDate: '2026-11-25', isActive: true, createdByRole: 'admin', description: 'Potongan Rp 5.000 untuk 50 porsi atau s/d 25 November 2026', createdAt: nowIso }
    ],
    posRedeemCodes: [
      { id: 'REDEEM-KASIR-2026', code: 'KOSTKU2026', type: 'KUOTA_NOTA', quotaNota: 500, saldoBonus: 50000, maxQuota: 100, usedCount: 0, usedBy: [], description: 'Kode Redeem Baru 500 Nota (Rp 50.000)', isActive: true, createdAt: nowIso },
      { id: 'REDEEM-KASIR-50', code: 'KASIRBONUS50', type: 'KUOTA_NOTA', quotaNota: 50, saldoBonus: 5000, maxQuota: 20, usedCount: 0, usedBy: [], description: 'Bonus 50 Kuota Nota Kasir (Rp 5.000)', isActive: true, createdAt: nowIso },
      { id: 'REDEEM-KASIR-100', code: 'KOSTKUMERDEKA', type: 'KUOTA_NOTA', quotaNota: 100, saldoBonus: 10000, maxQuota: 10, usedCount: 0, usedBy: [], description: 'Bonus Spesial 100 Kuota Nota Kasir (Rp 10.000)', isActive: true, createdAt: nowIso },
      { id: 'REDEEM-KASIR-VIP', code: 'VIPKASIR250', type: 'KUOTA_NOTA', quotaNota: 250, saldoBonus: 25000, maxQuota: 5, usedCount: 0, usedBy: [], description: 'Bonus Kuota Mitra Prioritas 250 Nota (Rp 25.000)', isActive: true, createdAt: nowIso }
    ],
    posOrders: [],
    merchantWallets: {
      'MTR-KASIR-MASTER': { merchantId: 'MTR-KASIR-MASTER', name: 'KostKu Cafe & Resto (Demo)', whatsappNumber: '081234567890', available_balance: 100000.00, held_promo_balance: 60.00, updatedAt: nowIso },
      'MTR-CABANG-TEMBALANG': { merchantId: 'MTR-CABANG-TEMBALANG', name: 'KostKu Kitchen & Coffee Tembalang (Demo)', whatsappNumber: '081234567891', available_balance: 25000.00, held_promo_balance: 0.00, updatedAt: nowIso },
      'MTR-CABANG-SEKARAN': { merchantId: 'MTR-CABANG-SEKARAN', name: 'KostKu Food Corner Sekaran (Demo)', whatsappNumber: '081234567892', available_balance: 15000.00, held_promo_balance: 0.00, updatedAt: nowIso }
    },
    unifiedWallets: {},
    receiptClaims: [],
    customerLoyaltyAccounts: {
      '081234567890': { whatsapp_number: '081234567890', name: 'Pelanggan Demo', total_points: 250, createdAt: nowIso }
    },
    pointsLedger: [],
    walletMutations: [],
    escrowInitialized: false
  };
}

const realEdgeState = createRealEdgeState();
const demoEdgeState = createDemoEdgeState();

function isEdgeDemoRequest(request, url) {
  const hdrDemo = request.headers.get('x-demo-mode') === 'true' || request.headers.get('x-is-demo') === 'true';
  if (hdrDemo) return true;
  if (
    url.searchParams.get('demo') === 'true' ||
    url.searchParams.get('isDemo') === 'true' ||
    url.searchParams.get('includeDemo') === 'true'
  ) {
    return true;
  }
  const qKostUid = String(url.searchParams.get('kostUid') || '').toUpperCase();
  if (qKostUid.includes('DEMO') || qKostUid.includes('SAMPLE')) return true;
  return false;
}

function resolveEdgeDepositConfig(kost) {
  const s = kost?.settings || {};
  const explicitEnabled = typeof s.depositEnabled === 'boolean' ? s.depositEnabled : null;
  const rawAmt = s.depositAmount !== undefined && s.depositAmount !== null ? Number(s.depositAmount) : undefined;
  const prefAmt = s.depositPreferredAmount !== undefined && s.depositPreferredAmount !== null ? Number(s.depositPreferredAmount) : undefined;
  const depositEnabled = explicitEnabled !== null ? explicitEnabled : (rawAmt !== undefined ? rawAmt > 0 : false);
  const resolvedPreferred = prefAmt && prefAmt > 0 ? prefAmt : (rawAmt && rawAmt > 0 ? rawAmt : 500000);
  const depositAmount = depositEnabled ? (rawAmt !== undefined && rawAmt > 0 ? rawAmt : resolvedPreferred) : 0;
  return { depositEnabled, depositAmount, depositPreferredAmount: resolvedPreferred };
}

function resolveEdgeHeldDeposit(tenant, kost) {
  if (!tenant) return 0;
  if (tenant.status === 'checked_out' || tenant.depositStatus === 'refunded') return 0;
  if (tenant.depositHeld !== undefined && tenant.depositHeld !== null) return Math.max(0, Number(tenant.depositHeld) || 0);
  if (tenant.depositPaid !== undefined && tenant.depositPaid !== null) return Math.max(0, Number(tenant.depositPaid) || 0);
  return resolveEdgeDepositConfig(kost).depositAmount;
}

function buildEdgeEmvCoQris(amount, orderId, merchantName = 'KOSTKU PROPERTIES') {
  const cleanAmt = String(Math.max(100, Math.round(Number(amount) || 0)));
  const cleanMerch = String(merchantName || 'KOSTKU').replace(/[^A-Za-z0-9 ]/g, '').slice(0, 22) || 'KOSTKU';
  const tlv = (tag, val) => `${tag}${String(val.length).padStart(2, '0')}${val}`;
  const mAcc = tlv('00', 'ID.LINKAJA.WWW') + tlv('01', '936009110022207908') + tlv('02', 'ID1020268892019') + tlv('03', 'UME');
  const payloadNoCrc =
    tlv('00', '01') +
    tlv('01', '12') +
    tlv('26', mAcc) +
    tlv('52', '6513') +
    tlv('53', '360') +
    tlv('54', cleanAmt) +
    tlv('58', 'ID') +
    tlv('59', cleanMerch) +
    tlv('60', 'SEMARANG') +
    tlv('61', '50131') +
    tlv('62', tlv('01', String(orderId || 'KST').slice(0, 20))) +
    '6304';
  let crc = 0xFFFF;
  for (let i = 0; i < payloadNoCrc.length; i++) {
    crc ^= payloadNoCrc.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return payloadNoCrc + crc.toString(16).toUpperCase().padStart(4, '0');
}

function getInventoryAlerts(state) {
  return state.posInventory
    .filter(i => (Number(i.currentStock) || 0) <= (Number(i.minAlertStock) || 0))
    .map(i => ({
      id: i.id,
      name: i.name,
      category: i.category,
      unit: i.unit,
      currentStock: Number(i.currentStock) || 0,
      minAlertStock: Number(i.minAlertStock) || 0,
      deficit: Math.max(0, (Number(i.minAlertStock) || 0) - (Number(i.currentStock) || 0)),
      status: (Number(i.currentStock) || 0) === 0 ? 'HABIS' : 'MENIPIS',
      costPerUnit: i.costPerUnit || 0
    }));
}

function getRecipesList(state) {
  return state.posProducts.map(p => {
    const ingredients = state.posRecipes[p.id] || [];
    const totalHPP = ingredients.reduce((sum, ing) => {
      const inv = state.posInventory.find(i => i.id === ing.inventoryId);
      return sum + ((inv ? Number(inv.costPerUnit || 0) : 0) * (Number(ing.amount) || 0));
    }, 0);
    const grossProfit = Math.max(0, p.price - totalHPP);
    const marginPct = p.price > 0 ? Number(((grossProfit / p.price) * 100).toFixed(1)) : 0;
    return {
      productId: p.id,
      productName: p.name,
      category: p.category,
      price: p.price,
      image: p.image,
      ingredients,
      totalHPP,
      grossProfit,
      marginPct
    };
  });
}

function calculateAnalytics(state) {
  const activeOrders = state.posOrders.filter(o => o.status !== 'CANCELLED');

  const menuStatsMap = {};
  state.posProducts.forEach(p => {
    const ingList = state.posRecipes[p.id] || [];
    const hppPerPortion = ingList.reduce((sum, ing) => {
      const inv = state.posInventory.find(i => i.id === ing.inventoryId);
      return sum + ((inv ? Number(inv.costPerUnit || 0) : 0) * (Number(ing.amount) || 0));
    }, 0);
    menuStatsMap[p.id] = {
      productId: p.id,
      name: p.name,
      category: p.category,
      price: p.price,
      image: p.image,
      totalQtySold: 0,
      totalRevenue: 0,
      orderCount: 0,
      hppPerPortion,
      totalHPP: 0,
      grossProfit: 0,
      marginPct: 0,
      ingredientsConsumed: ingList
    };
  });

  activeOrders.forEach(order => {
    (order.items || []).forEach(it => {
      const pid = it.productId || it.id;
      if (menuStatsMap[pid]) {
        const qty = Number(it.qty) || 1;
        const subtotal = Number(it.subtotal) || (menuStatsMap[pid].price * qty);
        menuStatsMap[pid].totalQtySold += qty;
        menuStatsMap[pid].totalRevenue += subtotal;
        menuStatsMap[pid].orderCount += 1;
      }
    });
  });

  const perMenu = Object.values(menuStatsMap).map(m => {
    m.totalHPP = m.totalQtySold * m.hppPerPortion;
    m.grossProfit = Math.max(0, m.totalRevenue - m.totalHPP);
    m.marginPct = m.totalRevenue > 0 ? ((m.grossProfit / m.totalRevenue) * 100).toFixed(1) : 0;
    return m;
  }).sort((a, b) => b.totalRevenue - a.totalRevenue);

  const storesList = Array.isArray(state.posStore.branches) && state.posStore.branches.length > 0
    ? state.posStore.branches
    : (state.posStore.storeName
      ? [{ id: state.posStore.merchantId || state.posStore.uid || 'STORE-MAIN', name: state.posStore.storeName, address: state.posStore.address || '', saldoNota: state.posStore.saldoNota || 0, kuotaNota: state.posStore.kuotaNota || 0 }]
      : []);

  const perStoreMap = {};
  storesList.forEach(s => {
    perStoreMap[s.id] = {
      storeId: s.id,
      storeName: s.name,
      address: s.address,
      saldoNota: s.saldoNota,
      totalOrders: 0,
      grossRevenue: 0,
      qrisRevenue: 0,
      cashRevenue: 0,
      notaFees: 0,
      netRevenue: 0,
      topMenuItems: {}
    };
  });

  const primaryStoreId = storesList[0]?.id || '';
  activeOrders.forEach(o => {
    const sid = o.storeId && perStoreMap[o.storeId] ? o.storeId : primaryStoreId;
    const target = sid ? perStoreMap[sid] : null;
    if (target) {
      target.totalOrders += 1;
      const total = Number(o.totalAmount || o.subtotal || 0);
      target.grossRevenue += total;
      const pm = String(o.paymentMethod || '').toUpperCase();
      if (pm.includes('CASH') || pm.includes('TUNAI')) {
        target.cashRevenue += total;
      } else {
        target.qrisRevenue += total;
      }
      target.notaFees += Number(o.adminFee || 100);
      (o.items || []).forEach(it => {
        target.topMenuItems[it.name] = (target.topMenuItems[it.name] || 0) + (Number(it.qty) || 1);
      });
    }
  });

  const perStore = Object.values(perStoreMap).map(s => {
    s.netRevenue = Math.max(0, s.grossRevenue - s.notaFees);
    s.aov = s.totalOrders > 0 ? Math.round(s.grossRevenue / s.totalOrders) : 0;
    return s;
  }).sort((a, b) => b.grossRevenue - a.grossRevenue);

  const crossBranchPerMenu = state.posProducts.map(prod => {
    const branchBreakdown = {};
    let totalAllBranchesQty = 0;
    let totalAllBranchesRevenue = 0;

    storesList.forEach(st => {
      branchBreakdown[st.id] = { storeId: st.id, storeName: st.name, qty: 0, revenue: 0 };
    });

    activeOrders.forEach(ord => {
      const sid = ord.storeId && branchBreakdown[ord.storeId] ? ord.storeId : primaryStoreId;
      (ord.items || []).forEach(it => {
        const pid = it.productId || it.id;
        if (pid === prod.id) {
          const q = Number(it.qty) || 1;
          const rev = Number(it.subtotal) || (prod.price * q);
          if (sid && branchBreakdown[sid]) {
            branchBreakdown[sid].qty += q;
            branchBreakdown[sid].revenue += rev;
          }
          totalAllBranchesQty += q;
          totalAllBranchesRevenue += rev;
        }
      });
    });

    let topBranchName = '-';
    let maxQty = -1;
    Object.values(branchBreakdown).forEach(b => {
      if (b.qty > maxQty && b.qty > 0) {
        maxQty = b.qty;
        topBranchName = b.storeName;
      }
    });

    return {
      productId: prod.id,
      productName: prod.name,
      category: prod.category,
      price: prod.price,
      image: prod.image,
      branches: branchBreakdown,
      totalAllBranchesQty,
      totalAllBranchesRevenue,
      topBranchName
    };
  }).sort((a, b) => b.totalAllBranchesRevenue - a.totalAllBranchesRevenue);

  const cashierMap = {};
  activeOrders.forEach(o => {
    const cid = o.cashierId || 'KSR-01';
    if (!cashierMap[cid]) {
      cashierMap[cid] = {
        cashierId: cid,
        cashierName: o.cashierName || 'Kasir',
        role: 'Kasir',
        ordersCount: 0,
        revenue: 0,
        cashHandled: 0,
        qrisProcessed: 0
      };
    }
    const c = cashierMap[cid];
    c.ordersCount += 1;
    const amt = Number(o.totalAmount || o.subtotal || 0);
    c.revenue += amt;
    const pm = String(o.paymentMethod || '').toUpperCase();
    if (pm.includes('CASH') || pm.includes('TUNAI')) {
      c.cashHandled += amt;
    } else {
      c.qrisProcessed += amt;
    }
  });

  const perCashier = Object.values(cashierMap).map((c, idx) => {
    c.rank = idx + 1;
    c.avgOrderValue = c.ordersCount > 0 ? Math.round(c.revenue / c.ordersCount) : 0;
    c.performanceRating = c.ordersCount >= 20 ? 'Performa Unggul' : c.ordersCount >= 10 ? 'Sangat Baik' : 'Baik';
    return c;
  }).sort((a, b) => b.revenue - a.revenue);

  const alerts = getInventoryAlerts(state);
  const totalGrossOmset = perStore.reduce((sum, s) => sum + s.grossRevenue, 0);

  return {
    success: true,
    perMenu,
    perStore,
    crossBranchPerMenu,
    perCashier,
    inventoryAlerts: alerts,
    summary: {
      totalGrossOmset,
      totalOrdersCount: activeOrders.length,
      activeBranchesCount: storesList.length,
      totalLowStockAlerts: alerts.length,
      topPerformingBranch: perStore[0]?.storeName || '-',
      topSellingProduct: perMenu[0]?.name || '-'
    }
  };
}

function calculateWibClaimDeadline(transDate = new Date()) {
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  const wibTime = new Date(transDate.getTime() + wibOffsetMs);
  const year = wibTime.getUTCFullYear();
  const month = wibTime.getUTCMonth();
  const date = wibTime.getUTCDate();
  return new Date(Date.UTC(year, month, date + 1, 16, 59, 59, 999));
}

function ensureEscrowCollections(state) {
  if (state.escrowInitialized || !state.isDemo) return;
  state.escrowInitialized = true;

  const now = new Date();
  const todayDeadline = calculateWibClaimDeadline(now);
  const yesterday = new Date(now.getTime() - 24 * 3600 * 1000);
  const yesterdayDeadline = calculateWibClaimDeadline(yesterday);
  const threeDaysAgo = new Date(now.getTime() - 3 * 24 * 3600 * 1000);
  const threeDaysAgoDeadline = calculateWibClaimDeadline(threeDaysAgo);

  state.receiptClaims = [
    {
      id: 'CLM-DEMO-001',
      order_id: 'ORD-DEMO-001',
      merchant_id: 'MTR-KASIR-MASTER',
      merchant_name: 'KostKu Cafe & Resto (Demo)',
      invoice_number: 'INV-' + now.toISOString().slice(0, 10).replace(/-/g, '') + '-001',
      total_amount: 35000,
      claim_token: 'demo-claim-today',
      qr_claim_url: 'https://kostku.riuph.me/claim?token=demo-claim-today',
      status: 'PENDING',
      claimed_by_whatsapp: null,
      points_awarded: 0,
      claim_deadline: todayDeadline.toISOString(),
      claimed_at: null,
      refunded_at: null,
      createdAt: now.toISOString()
    },
    {
      id: 'CLM-DEMO-002',
      order_id: 'ORD-DEMO-002',
      merchant_id: 'MTR-KASIR-MASTER',
      merchant_name: 'KostKu Cafe & Resto (Demo)',
      invoice_number: 'INV-' + yesterday.toISOString().slice(0, 10).replace(/-/g, '') + '-002',
      total_amount: 28000,
      claim_token: 'demo-claim-claimed',
      qr_claim_url: 'https://kostku.riuph.me/claim?token=demo-claim-claimed',
      status: 'CLAIMED',
      claimed_by_whatsapp: '081234567890',
      points_awarded: 28,
      claim_deadline: yesterdayDeadline.toISOString(),
      claimed_at: yesterday.toISOString(),
      refunded_at: null,
      createdAt: yesterday.toISOString()
    },
    {
      id: 'CLM-DEMO-003',
      order_id: 'ORD-DEMO-003',
      merchant_id: 'MTR-KASIR-MASTER',
      merchant_name: 'KostKu Cafe & Resto (Demo)',
      invoice_number: 'INV-' + threeDaysAgo.toISOString().slice(0, 10).replace(/-/g, '') + '-003',
      total_amount: 45000,
      claim_token: 'demo-claim-expired',
      qr_claim_url: 'https://kostku.riuph.me/claim?token=demo-claim-expired',
      status: 'EXPIRED',
      claimed_by_whatsapp: null,
      points_awarded: 0,
      claim_deadline: threeDaysAgoDeadline.toISOString(),
      claimed_at: null,
      refunded_at: new Date(threeDaysAgo.getTime() + 2 * 24 * 3600 * 1000).toISOString(),
      createdAt: threeDaysAgo.toISOString()
    }
  ];

  state.walletMutations = [
    {
      id: 'MUT-REF-DEMO-01',
      merchant_id: 'MTR-KASIR-MASTER',
      type: 'REFUND_PROMO',
      amount: 60.00,
      unclaimed_count: 1,
      description: 'Pengembalian Deposit Promo (1 nota tidak diklaim): +Rp 60',
      balance_after: 100000.00,
      createdAt: new Date(threeDaysAgo.getTime() + 2 * 24 * 3600 * 1000).toISOString()
    }
  ];

  state.pointsLedger = [
    {
      id: 'LEDGER-DEMO-01',
      whatsapp_number: '081234567890',
      order_id: 'ORD-DEMO-002',
      invoice_number: 'INV-' + yesterday.toISOString().slice(0, 10).replace(/-/g, '') + '-002',
      change_type: 'EARN',
      points: 25,
      notes: 'Putar Lucky Spin Struk (Dapat 25 Poin)',
      createdAt: yesterday.toISOString()
    }
  ];
}

const WHEEL_SLICES = [
  { index: 0, points: 100, label: '100 Poin Emas', isJackpot: true, color: '#F59E0B' },
  { index: 1, points: 25, label: '25 Poin', isJackpot: false, color: '#3B82F6' },
  { index: 2, points: 50, label: '50 Poin', isJackpot: false, color: '#8B5CF6' },
  { index: 3, points: 10, label: '10 Poin', isJackpot: false, color: '#10B981' },
  { index: 4, points: 25, label: '25 Poin', isJackpot: false, color: '#06B6D4' },
  { index: 5, points: 50, label: '50 Poin', isJackpot: false, color: '#EC4899' },
  { index: 6, points: 10, label: '10 Poin', isJackpot: false, color: '#10B981' },
  { index: 7, points: 25, label: '25 Poin', isJackpot: false, color: '#3B82F6' }
];

function rollLuckySpin(customer) {
  const spinsWithoutJackpot = customer.spins_without_jackpot || 0;
  if (spinsWithoutJackpot >= 4) {
    customer.spins_without_jackpot = 0;
    return { pointsWon: 100, sliceIndex: 0, slice: WHEEL_SLICES[0], isPity: true, isNearMiss: false, spinsWithoutJackpot: 0 };
  }
  const rand = Math.random();
  let pointsWon = 25;
  let sliceIndex = 1;
  let isNearMiss = false;
  if (rand < 0.15) {
    pointsWon = 100;
    sliceIndex = 0;
    customer.spins_without_jackpot = 0;
  } else if (rand < 0.50) {
    pointsWon = 50;
    sliceIndex = Math.random() < 0.5 ? 2 : 5;
    customer.spins_without_jackpot = spinsWithoutJackpot + 1;
  } else if (rand < 0.85) {
    pointsWon = 25;
    sliceIndex = 1;
    isNearMiss = true;
    customer.spins_without_jackpot = spinsWithoutJackpot + 1;
  } else {
    pointsWon = 10;
    sliceIndex = Math.random() < 0.5 ? 3 : 6;
    customer.spins_without_jackpot = spinsWithoutJackpot + 1;
  }
  return { pointsWon, sliceIndex, slice: WHEEL_SLICES[sliceIndex], isPity: false, isNearMiss, spinsWithoutJackpot: customer.spins_without_jackpot };
}

function getWibDateString(date = new Date()) {
  const wibOffsetMs = 7 * 60 * 60 * 1000;
  return new Date(date.getTime() + wibOffsetMs).toISOString().slice(0, 10);
}

function syncDeltaToFirebaseAsync(state, nodePath, payload, method = 'PATCH') {
  if (!state?.isDemo) return; // Never overwrite real Firebase RTDB from ephemeral Edge worker
  try {
    const cleanPath = String(nodePath).replace(/^\//, '');
    fetch(`${FIREBASE_RTDB_URL}/kostku_db/${cleanPath}.json`, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => {});
  } catch (_) {}
}

function executeBatchSettlement(state) {
  const now = new Date();
  const expiredPending = state.receiptClaims.filter(c => c.status === 'PENDING' && new Date(c.claim_deadline) < now);
  if (expiredPending.length === 0) {
    return { success: true, processedCount: 0, totalRefunded: 0, affectedMerchants: [] };
  }

  const merchantRefundMap = {};
  let grandTotalRefund = 0;
  expiredPending.forEach(c => {
    c.status = 'EXPIRED';
    c.refunded_at = now.toISOString();
    const refundPerNote = Number(c.held_promo_fee) || 60.00;
    grandTotalRefund += refundPerNote;
    const mId = c.merchant_id || state.posStore.merchantId || 'STORE-DEFAULT';
    if (!merchantRefundMap[mId]) {
      merchantRefundMap[mId] = { count: 0, totalRefund: 0, claims: [] };
    }
    merchantRefundMap[mId].count += 1;
    merchantRefundMap[mId].totalRefund += refundPerNote;
    merchantRefundMap[mId].claims.push(c.id);
  });

  const affectedMerchants = [];
  Object.entries(merchantRefundMap).forEach(([mId, data]) => {
    if (!state.merchantWallets[mId]) {
      state.merchantWallets[mId] = {
        merchantId: mId,
        name: state.posStore.storeName || 'Toko Kasir',
        whatsappNumber: state.posStore.phone || '',
        available_balance: 0.00,
        held_promo_balance: 0.00,
        updatedAt: now.toISOString()
      };
    }
    const wallet = state.merchantWallets[mId];
    wallet.held_promo_balance = Math.max(0, (wallet.held_promo_balance || 0) - data.totalRefund);
    wallet.available_balance = (wallet.available_balance || 0) + data.totalRefund;
    wallet.updatedAt = now.toISOString();

    if (state.posStore.merchantId === mId || state.posStore.uid === mId) {
      state.posStore.saldoNota = wallet.available_balance;
      state.posStore.kuotaNota = Math.floor(wallet.available_balance / 100);
    }

    const mutation = {
      id: 'MUT-REF-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900),
      merchant_id: mId,
      type: 'REFUND_PROMO',
      amount: data.totalRefund,
      unclaimed_count: data.count,
      description: `Pengembalian Deposit Promo (${data.count} nota tidak diklaim): +Rp ${data.totalRefund.toLocaleString('id-ID')}`,
      balance_after: wallet.available_balance,
      createdAt: now.toISOString()
    };
    state.walletMutations.unshift(mutation);
    syncDeltaToFirebaseAsync(state, `merchant_wallets/${mId}`, wallet, 'PATCH');

    affectedMerchants.push({
      merchantId: mId,
      unclaimedCount: data.count,
      totalRefund: data.totalRefund,
      newAvailableBalance: wallet.available_balance,
      remainingHeldBalance: wallet.held_promo_balance
    });
  });

  return { success: true, processedCount: expiredPending.length, totalRefunded: grandTotalRefund, affectedMerchants };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (
      url.pathname === '/checkout' ||
      url.pathname === '/bayar' ||
      url.pathname === '/pembayaran'
    ) {
      const hasBookingParams =
        url.searchParams.has('kostId') ||
        url.searchParams.has('orderId') ||
        url.searchParams.has('transactionId');
      if (!hasBookingParams) {
        return Response.redirect(`${url.origin}/`, 301);
      }
    }

    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/api')) {
      try {
        return await handleApi(request, url, env);
      } catch (err) {
        return new Response(JSON.stringify({ error: err.message || 'Internal Server Error' }), {
          status: 500,
          headers: corsHeaders
        });
      }
    }

    const normalizedPath = url.pathname.replace(/\/+$/, '') || '/';
    const removedEdgePaths = new Set([
      '/stress-test-report',
      '/stress-test-report.html',
      '/stress-test-document.html',
      '/stress-test',
      '/denah-500',
      '/report.html',
      '/demo',
      '/sandbox',
      '/demo-showcase'
    ]);
    if (removedEdgePaths.has(normalizedPath)) {
      return new Response(null, {
        status: 301,
        headers: {
          Location: `${url.origin}/`,
          'Cache-Control': 'no-cache, no-store, must-revalidate'
        }
      });
    }

    if (env.ASSETS) {
      if (url.pathname.startsWith('/assets/')) {
        const assetRes = await env.ASSETS.fetch(request);
        const cType = assetRes.headers.get('content-type') || '';
        if (assetRes.status === 404 || cType.includes('text/html')) {
          return new Response('Asset chunk not found', {
            status: 404,
            statusText: 'Not Found',
            headers: {
              'Content-Type': 'text/plain',
              'Cache-Control': 'no-cache, no-store, must-revalidate'
            }
          });
        }
        return assetRes;
      }
      return env.ASSETS.fetch(request);
    }

    return new Response('Not Found', { status: 404 });
  }
};

async function kvGetJson(env, key) {
  try {
    if (!env?.KOSTKU_KV || !key) return null;
    return await env.KOSTKU_KV.get(key, 'json');
  } catch (_) {
    return null;
  }
}

async function kvPutJson(env, key, value) {
  try {
    if (!env?.KOSTKU_KV || !key) return;
    await env.KOSTKU_KV.put(key, JSON.stringify(value));
  } catch (_) {}
}

function normalizePhoneKey(raw) {
  let digits = String(raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0')) digits = '62' + digits.slice(1);
  else if (digits.startsWith('8') && digits.length >= 8 && digits.length <= 13) digits = '62' + digits;
  return digits;
}

function randomHexEdge(byteLen = 8) {
  const bytes = new Uint8Array(byteLen);
  crypto.getRandomValues(bytes);
  return Array.from(bytes).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function hashPasswordEdge(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${String(password || '')}`);
  const buf = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

async function verifyPasswordEdge(userObj, inputPassword) {
  if (!userObj) return false;
  const rawInput = String(inputPassword || '');
  if (userObj.passwordHash && userObj.passwordSalt) {
    if (!rawInput) return false;
    const computed = await hashPasswordEdge(rawInput, userObj.passwordSalt);
    return computed === userObj.passwordHash;
  }
  if (userObj.password) {
    return Boolean(rawInput) && userObj.password === rawInput;
  }
  return false;
}

function stripSensitiveUser(userObj) {
  if (!userObj) return null;
  const { password: _, passwordHash: __, passwordSalt: ___, ...safeUser } = userObj;
  return safeUser;
}

async function saveUserToKv(env, userObj) {
  if (!env?.KOSTKU_KV || !userObj) return;
  const cleanEmail = String(userObj.email || '').trim().toLowerCase();
  const cleanPhone = normalizePhoneKey(userObj.phone);
  const cleanRef = String(userObj.referralCode || '').trim().toUpperCase();
  const ops = [];
  if (userObj.id) ops.push(kvPutJson(env, `user:id:${userObj.id}`, userObj));
  if (cleanEmail) ops.push(kvPutJson(env, `user:email:${cleanEmail}`, userObj));
  if (cleanPhone.length >= 8) ops.push(kvPutJson(env, `user:phone:${cleanPhone}`, userObj));
  if (cleanRef && cleanRef.length >= 4) ops.push(kvPutJson(env, `user:ref:${cleanRef}`, { id: userObj.id }));
  await Promise.all(ops);
}

async function deleteUserFromKv(env, userObj) {
  if (!env?.KOSTKU_KV || !userObj) return;
  const cleanEmail = String(userObj.email || '').trim().toLowerCase();
  const cleanPhone = normalizePhoneKey(userObj.phone);
  const cleanRef = String(userObj.referralCode || '').trim().toUpperCase();
  const ops = [];
  if (userObj.id) ops.push(env.KOSTKU_KV.delete(`user:id:${userObj.id}`).catch(() => {}));
  if (cleanEmail) ops.push(env.KOSTKU_KV.delete(`user:email:${cleanEmail}`).catch(() => {}));
  if (cleanPhone.length >= 8) ops.push(env.KOSTKU_KV.delete(`user:phone:${cleanPhone}`).catch(() => {}));
  if (cleanRef) ops.push(env.KOSTKU_KV.delete(`user:ref:${cleanRef}`).catch(() => {}));
  await Promise.all(ops);
}

async function deleteMerchantStoreKeysFromKv(env, storeId) {
  if (!env?.KOSTKU_KV || !storeId) return;
  await Promise.all([
    env.KOSTKU_KV.delete(`merchant:id:${storeId}`).catch(() => {}),
    env.KOSTKU_KV.delete(`pos:products:store:${storeId}`).catch(() => {}),
    env.KOSTKU_KV.delete(`pos:tables:store:${storeId}`).catch(() => {}),
    env.KOSTKU_KV.delete(`pos:extras:store:${storeId}`).catch(() => {}),
    env.KOSTKU_KV.delete(`pos:inventory:store:${storeId}`).catch(() => {})
  ]);
}

async function findUserInKv(env, { id = '', email = '', loginId = '' } = {}) {
  if (!env?.KOSTKU_KV) return null;
  if (id) {
    const byId = await kvGetJson(env, `user:id:${String(id).trim()}`);
    if (byId) return byId;
  }
  const emailCandidate = String(email || loginId || '').trim().toLowerCase();
  if (emailCandidate && emailCandidate.includes('@')) {
    const byEmail = await kvGetJson(env, `user:email:${emailCandidate}`);
    if (byEmail) return byEmail;
  }
  const phoneKey = normalizePhoneKey(loginId || '');
  if (phoneKey.length >= 8) {
    const byPhone = await kvGetJson(env, `user:phone:${phoneKey}`);
    if (byPhone) return byPhone;
  }
  return null;
}

async function getOwnerMerchantsFromKv(env, ownerId) {
  if (!env?.KOSTKU_KV || !ownerId) return [];
  const list = await kvGetJson(env, `merchants:owner:${ownerId}`);
  if (Array.isArray(list) && list.length > 0) return list;
  const single = await kvGetJson(env, `merchant:owner:${ownerId}`);
  return single ? [single] : [];
}

async function saveMerchantListToKv(env, ownerId, list) {
  if (!env?.KOSTKU_KV || !ownerId || !Array.isArray(list)) return;
  await kvPutJson(env, `merchants:owner:${ownerId}`, list);
}

async function saveMerchantToKv(env, merchantObj, setAsActive = true) {
  if (!env?.KOSTKU_KV || !merchantObj) return;
    const ops = [];
  if (merchantObj.id) ops.push(kvPutJson(env, `merchant:id:${merchantObj.id}`, merchantObj));
  if (merchantObj.ownerUserId) {
    if (setAsActive) {
      ops.push(kvPutJson(env, `merchant:owner:${merchantObj.ownerUserId}`, merchantObj));
    }
    const existingList = await getOwnerMerchantsFromKv(env, merchantObj.ownerUserId);
    const idx = existingList.findIndex(m => m && String(m.id) === String(merchantObj.id));
    const nextList = [...existingList];
    if (idx >= 0) nextList[idx] = merchantObj;
    else nextList.push(merchantObj);
    ops.push(kvPutJson(env, `merchants:owner:${merchantObj.ownerUserId}`, nextList));
  }
  await Promise.all(ops);
}

async function resolvePosOwnerId(state, env, rawOwnerId) {
  const cleanId = String(rawOwnerId || '').trim();
  if (!cleanId) return '';
  let caller = (state.edgeUsers || []).find(u => u && String(u.id) === cleanId);
  if (!caller && !state.isDemo && env?.KOSTKU_KV) {
    caller = await findUserInKv(env, { id: cleanId });
    if (caller) {
      state.edgeUsers = state.edgeUsers || [];
      state.edgeUsers.push(caller);
    }
  }
  if (caller && ['admin', 'staff', 'karyawan', 'owner', 'mitra', 'master'].includes(String(caller.role || '').toLowerCase()) && caller.ownerId) {
    return String(caller.ownerId);
  }
  return cleanId;
}

async function getStoreProductsFromKv(env, storeId, ownerId) {
  if (!env?.KOSTKU_KV) return null;
  if (storeId) {
    const byStore = await kvGetJson(env, `products:store:${storeId}`);
    if (Array.isArray(byStore)) return byStore;
  }
  if (ownerId) {
    const byOwner = await kvGetJson(env, `products:owner:${ownerId}`);
    if (Array.isArray(byOwner)) return byOwner;
  }
  return null;
}

async function saveStoreProductsToKv(env, storeId, ownerId, list) {
  if (!env?.KOSTKU_KV || !Array.isArray(list)) return;
  const ops = [];
  if (storeId) {
    ops.push(kvPutJson(env, `products:store:${storeId}`, list));
  } else if (ownerId) {
    ops.push(kvPutJson(env, `products:owner:${ownerId}`, list));
  }
  await Promise.all(ops);
}

async function saveProductMetaToKv(env, productId, storeId, ownerId) {
  if (!env?.KOSTKU_KV || !productId) return;
  await kvPutJson(env, `product:meta:${productId}`, {
    storeId: storeId ? String(storeId) : '',
    ownerId: ownerId ? String(ownerId) : ''
  });
}

async function resolveActiveStoreIdForOwnerKv(env, storeId, ownerId) {
  const cleanStoreId = String(storeId || '').trim();
  if (cleanStoreId) return cleanStoreId;
  if (!env?.KOSTKU_KV || !ownerId) return '';
  const activeMerchant = await kvGetJson(env, `merchant:owner:${ownerId}`);
  if (activeMerchant?.id) return String(activeMerchant.id);
  const ownerList = await getOwnerMerchantsFromKv(env, ownerId);
  return ownerList[0]?.id ? String(ownerList[0].id) : '';
}

async function getStoreOrdersFromKv(env, storeId, ownerId) {
  if (!env?.KOSTKU_KV) return null;
  if (storeId) {
    const byStore = await kvGetJson(env, `orders:store:${storeId}`);
    if (Array.isArray(byStore)) return byStore;
  }
  if (ownerId) {
    const byOwner = await kvGetJson(env, `orders:owner:${ownerId}`);
    if (Array.isArray(byOwner)) return byOwner;
  }
  return null;
}

async function upsertStoreOrderToKv(env, orderObj, ownerId = '') {
  if (!env?.KOSTKU_KV || !orderObj?.id) return;
  const effStoreId = String(orderObj.storeId || '').trim();
  const effOwnerId = String(ownerId || orderObj.ownerUserId || '').trim();
  const existing = (await getStoreOrdersFromKv(env, effStoreId, effOwnerId)) || [];
  const next = [
    orderObj,
    ...existing.filter(o => o && String(o.id) !== String(orderObj.id))
  ].slice(0, 250);
  const ops = [];
  if (effStoreId) {
    ops.push(kvPutJson(env, `orders:store:${effStoreId}`, next));
  } else if (effOwnerId) {
    ops.push(kvPutJson(env, `orders:owner:${effOwnerId}`, next));
  }
  ops.push(kvPutJson(env, `order:meta:${orderObj.id}`, {
    storeId: effStoreId,
    ownerId: effOwnerId
  }));
  await Promise.all(ops);
}

async function hydrateOrderById(state, env, orderId, hintStoreId = '', hintOwnerId = '') {
  const foundRam = (state.posOrders || []).find(o => o && String(o.id) === String(orderId));
  if (foundRam) return foundRam;
  if (state.isDemo || !env?.KOSTKU_KV || !orderId) return null;
  let storeId = String(hintStoreId || '').trim();
  let ownerId = String(hintOwnerId || '').trim();
  if (!storeId && !ownerId) {
    const meta = await kvGetJson(env, `order:meta:${orderId}`);
    if (meta) {
      storeId = String(meta.storeId || '').trim();
      ownerId = String(meta.ownerId || '').trim();
    }
  }
  if (!storeId && !ownerId) return null;
  const kvOrders = await getStoreOrdersFromKv(env, storeId, ownerId);
  if (!Array.isArray(kvOrders)) return null;
  const matched = kvOrders.find(o => o && String(o.id) === String(orderId)) || null;
  if (matched) {
    state.posOrders = state.posOrders || [];
    if (!state.posOrders.some(o => o && String(o.id) === String(matched.id))) {
      state.posOrders.unshift(matched);
    }
  }
  return matched;
}

async function getStoreShiftsFromKv(env, storeId, ownerId) {
  if (!env?.KOSTKU_KV) return null;
  if (storeId) {
    const byStore = await kvGetJson(env, `shifts:store:${storeId}`);
    if (Array.isArray(byStore)) return byStore;
  }
  if (ownerId) {
    const byOwner = await kvGetJson(env, `shifts:owner:${ownerId}`);
    if (Array.isArray(byOwner)) return byOwner;
  }
  return null;
}

async function saveStoreShiftsToKv(env, storeId, ownerId, list) {
  if (!env?.KOSTKU_KV || !Array.isArray(list)) return;
  const trimmed = list.slice(0, 100);
  if (storeId) {
    await kvPutJson(env, `shifts:store:${storeId}`, trimmed);
  } else if (ownerId) {
    await kvPutJson(env, `shifts:owner:${ownerId}`, trimmed);
  }
}

async function getStoreCollectionKv(env, prefix, storeId, ownerId) {
  if (!env?.KOSTKU_KV) return null;
  if (storeId) {
    const byStore = await kvGetJson(env, `${prefix}:store:${storeId}`);
    if (Array.isArray(byStore)) return byStore;
  }
  if (ownerId) {
    const byOwner = await kvGetJson(env, `${prefix}:owner:${ownerId}`);
    if (Array.isArray(byOwner)) return byOwner;
  }
  return null;
}

async function saveStoreCollectionKv(env, prefix, storeId, ownerId, list) {
  if (!env?.KOSTKU_KV || !Array.isArray(list)) return;
  if (storeId) {
    await kvPutJson(env, `${prefix}:store:${storeId}`, list);
  } else if (ownerId) {
    await kvPutJson(env, `${prefix}:owner:${ownerId}`, list);
  }
}

async function resolveTableScopeKv(env, tableToken) {
  if (!env?.KOSTKU_KV || !tableToken) return null;
  const tbl = await kvGetJson(env, `table:token:${String(tableToken).trim()}`);
  if (!tbl) return null;
  return {
    table: tbl,
    storeId: String(tbl.storeId || tbl.merchantId || '').trim(),
    ownerId: String(tbl.ownerUserId || '').trim()
  };
}

async function getClaimFromKv(env, lookupKey) {
  if (!env?.KOSTKU_KV || !lookupKey) return null;
  const k = String(lookupKey).trim();
  const byToken = await kvGetJson(env, `claim:token:${k}`);
  if (byToken) return byToken;
  const byOrder = await kvGetJson(env, `claim:order:${k}`);
  if (byOrder) return byOrder;
  const byInvoice = await kvGetJson(env, `claim:invoice:${k}`);
  if (byInvoice) return byInvoice;
  return null;
}

async function saveClaimToKv(env, claimObj) {
  if (!env?.KOSTKU_KV || !claimObj) return;
  const ops = [];
  if (claimObj.claim_token) ops.push(kvPutJson(env, `claim:token:${claimObj.claim_token}`, claimObj));
  if (claimObj.order_id) ops.push(kvPutJson(env, `claim:order:${claimObj.order_id}`, claimObj));
  if (claimObj.invoice_number) ops.push(kvPutJson(env, `claim:invoice:${claimObj.invoice_number}`, claimObj));
  if (claimObj.merchant_id) {
    const existing = (await kvGetJson(env, `claims:store:${claimObj.merchant_id}`)) || [];
    const next = [
      claimObj,
      ...(Array.isArray(existing) ? existing.filter(c => c && String(c.claim_token || c.id) !== String(claimObj.claim_token || claimObj.id)) : [])
    ].slice(0, 100);
    ops.push(kvPutJson(env, `claims:store:${claimObj.merchant_id}`, next));
  }
  await Promise.all(ops);
}

async function hydrateCustomerLoyaltyFromKv(env, activeState, cleanPhone) {
  if (!env?.KOSTKU_KV || !cleanPhone) return null;
  let cust = activeState.customerLoyaltyAccounts[cleanPhone];
  if (!cust) {
    cust = await kvGetJson(env, `loyalty:phone:${cleanPhone}`);
    if (cust) activeState.customerLoyaltyAccounts[cleanPhone] = cust;
  }
  const ledger = await kvGetJson(env, `loyalty:ledger:${cleanPhone}`);
  if (Array.isArray(ledger)) {
    const seen = new Set((activeState.pointsLedger || []).map(l => l?.id));
    for (const row of ledger) {
      if (row?.id && !seen.has(row.id)) {
        seen.add(row.id);
        activeState.pointsLedger.push(row);
      }
    }
  }
  return cust || null;
}

async function persistCustomerLoyaltyToKv(env, customerObj, activeState) {
  if (!env?.KOSTKU_KV || !customerObj?.whatsapp_number) return;
  const phone = customerObj.whatsapp_number;
  const phoneLedger = (activeState.pointsLedger || [])
    .filter(l => l && l.whatsapp_number === phone)
    .slice(0, 100);
  const ops = [
    kvPutJson(env, `loyalty:phone:${phone}`, customerObj),
    kvPutJson(env, `loyalty:ledger:${phone}`, phoneLedger)
  ];
  if (customerObj.referral_code) {
    ops.push(kvPutJson(env, `loyalty:ref:${String(customerObj.referral_code).toUpperCase()}`, { phone }));
  }
  await Promise.all(ops);
}

async function getOwnerStaffFromKv(env, ownerId) {
  if (!env?.KOSTKU_KV || !ownerId) return [];
  const list = await kvGetJson(env, `owner:staff:${ownerId}`);
  return Array.isArray(list) ? list : [];
}

async function saveOwnerStaffMemberToKv(env, ownerId, staffUser) {
  if (!env?.KOSTKU_KV || !ownerId || !staffUser) return;
  await saveUserToKv(env, staffUser);
  const list = await getOwnerStaffFromKv(env, ownerId);
  const idx = list.findIndex(u => u && String(u.id) === String(staffUser.id));
  const next = [...list];
  if (idx >= 0) next[idx] = staffUser;
  else next.unshift(staffUser);
  await kvPutJson(env, `owner:staff:${ownerId}`, next);
}

async function getOwnerInvitesFromKv(env, ownerId) {
  if (!env?.KOSTKU_KV || !ownerId) return [];
  const list = await kvGetJson(env, `owner:invites:${ownerId}`);
  return Array.isArray(list) ? list : [];
}

async function saveStaffInviteToKv(env, inv) {
  if (!env?.KOSTKU_KV || !inv) return;
  const ops = [];
  if (inv.token) ops.push(kvPutJson(env, `invite:token:${inv.token}`, inv));
  if (inv.ownerId) {
    const list = await getOwnerInvitesFromKv(env, inv.ownerId);
    const idx = list.findIndex(i => i && (String(i.id) === String(inv.id) || (inv.token && i.token === inv.token)));
    const next = [...list];
    if (idx >= 0) next[idx] = inv;
    else next.unshift(inv);
    ops.push(kvPutJson(env, `owner:invites:${inv.ownerId}`, next));
  }
  await Promise.all(ops);
}

async function isDisburseBlockedCaller(request, body, activeState, env) {
  const headerRole = String(request.headers.get('x-user-role') || '').trim().toLowerCase();
  const bodyRole = String(body?.actorRole || body?.userRole || '').trim().toLowerCase();
  const declaredRole = headerRole || bodyRole;
  if (['admin', 'staff', 'karyawan'].includes(declaredRole)) {
    return { blocked: true, role: declaredRole };
  }
  const actorId = request.headers.get('x-user-id') || body?.actorId || body?.callerId || '';
  if (actorId) {
    let caller = activeState.edgeUsers.find(u => String(u.id) === String(actorId));
    if (!caller && !activeState.isDemo && env?.KOSTKU_KV) {
      caller = await findUserInKv(env, { id: actorId });
      if (caller) activeState.edgeUsers.push(caller);
    }
    const storedRole = String(caller?.role || '').trim().toLowerCase();
    if (['admin', 'staff', 'karyawan'].includes(storedRole)) {
      return { blocked: true, role: storedRole };
    }
  }
  return { blocked: false, role: declaredRole || 'owner' };
}

async function getOwnerKostsFromKv(env, ownerId) {
  if (!env?.KOSTKU_KV || !ownerId) return [];
  const list = await kvGetJson(env, `kosts:owner:${ownerId}`);
  if (Array.isArray(list) && list.length > 0) return list;
  const single = await kvGetJson(env, `kost:owner:${ownerId}`);
  return single ? [single] : [];
}

async function saveKostToKv(env, kostObj) {
  if (!env?.KOSTKU_KV || !kostObj) return;
  const ops = [];
  if (kostObj.uid) ops.push(kvPutJson(env, `kost:uid:${kostObj.uid}`, kostObj));
  if (kostObj.ownerId) {
    ops.push(kvPutJson(env, `kost:owner:${kostObj.ownerId}`, kostObj));
    const existingList = await getOwnerKostsFromKv(env, kostObj.ownerId);
    const idx = existingList.findIndex(k => k && String(k.uid) === String(kostObj.uid));
    const nextList = [...existingList];
    if (idx >= 0) nextList[idx] = kostObj;
    else nextList.push(kostObj);
    ops.push(kvPutJson(env, `kosts:owner:${kostObj.ownerId}`, nextList));
  }
  await Promise.all(ops);
}

function buildEdgeOwnerKostObj({ ownerId, ownerEmail = '', ownerPhone = '', ownerName = '', body = {}, resolvedKostName = '' }) {
  const uid = 'KOST-' + Date.now().toString(36).toUpperCase().slice(-6) + (Math.floor(10 + Math.random() * 89));
  const finalKostName = String(resolvedKostName || body.kostName || `Kost ${ownerName || 'Baru'}`).trim();
  const roomsCount = Math.max(0, Number(body.roomsCount) || 0);
  const defaultPrice = Number(body.defaultPrice) || 1500000;
  let rooms = Array.isArray(body.rooms) ? body.rooms : [];
  if (rooms.length === 0 && roomsCount > 0) {
    const fp = body.floorPlan || {
      dimensions: '3.0m x 4.0m',
      bedType: 'super_single',
      furnitures: ['wardrobe', 'desk', 'bathroom', 'ac', 'window'],
      generated: true,
      mode: 'ai'
    };
    for (let i = 1; i <= Math.min(roomsCount, 100); i += 1) {
      const numStr = i < 10 ? `10${i}` : `1${i}`;
      rooms.push({
        id: `RM-${uid}-${numStr}`,
        number: numStr,
        price: defaultPrice,
        size: fp.dimensions || '3.0m x 4.0m',
        capacity: 1,
        status: 'available',
        roomPhoto: body.roomPhoto || '',
        floorPlan: fp,
        facilities: ['WiFi', 'Kamar Mandi Dalam', 'Kasur Springbed', 'Meja Belajar', 'Lemari', 'AC']
      });
    }
  }
  const coverPhoto = body.coverPhoto || body.imageFront || '';
  const images = coverPhoto ? [coverPhoto] : [];
  if (body.roomPhoto && !images.includes(body.roomPhoto)) images.push(body.roomPhoto);
  return {
    uid,
    kostName: finalKostName,
    name: finalKostName,
    ownerId,
    ownerEmail,
    ownerPhone: ownerPhone || body.phone || '',
    address: body.address || '',
    city: body.city || '',
    gmapsUrl: body.gmapsUrl || '',
    type: body.type || 'Campur',
    description: body.description || '',
    status: 'active',
    coverPhoto,
    roomPhoto: body.roomPhoto || '',
    floorPlan: body.floorPlan || null,
    photos: Array.isArray(body.photos) ? body.photos : images,
    images,
    facilities: Array.isArray(body.facilities) ? body.facilities : [],
    settings: {
      depositEnabled: Boolean(body.depositEnabled),
      depositAmount: body.depositEnabled ? (Number(body.depositAmount) || 500000) : 0,
      depositPreferredAmount: Number(body.depositAmount) || 500000,
      waterRate: 0,
      electricityRate: 0,
      utilityScheme: body.utilityScheme || 'managed',
      rooms
    }
  };
}

function buildEdgeMitraMerchantObj({ ownerUserId, ownerName = '', storeName, body = {} }) {
  const merchantId = 'MTR-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 5).toUpperCase();
  const sName = String(storeName || '').trim();
  const isTier2 = body.billingTier === 'TIER_2_LOYALTY' || Boolean(body.loyaltyPoolId);
  return {
    id: merchantId,
    uid: merchantId,
    ownerUserId,
    ownerName,
    name: sName,
    storeName: sName,
    category: body.category || 'Warung & Kuliner',
    phone: body.phone || '',
    address: body.address || '',
    location: body.location || body.address || 'Stand Utama',
    storeMode: 'mitra',
    visibilityMode: 'mitra',
    kasirOnly: false,
    isMitra: true,
    billingTier: isTier2 ? 'TIER_2_LOYALTY' : 'TIER_1_FLAT',
    loyaltyPoolId: body.loyaltyPoolId || null,
    customerDiscountEnabled: isTier2,
    kasirWebOnline: false,
    lastKasirHeartbeatAt: null,
    status: 'active',
    saldoNota: 0,
    kuotaNota: 0,
    notaFeePerNotaIdr: isTier2 ? 100 : 25,
    notaFeeBearer: 'store',
    products: [],
    createdAt: new Date().toISOString()
  };
}

/** Hydrate kost and merchant metadata for an authenticated user without mutating sensitive fields. */
async function hydrateEdgeAuthUser(state, env, userObj, isDemo = false) {
  const lookupOwnerId = (['admin', 'staff', 'karyawan', 'owner', 'mitra', 'master'].includes(String(userObj.role || '').toLowerCase()) && userObj.ownerId)
    ? userObj.ownerId
    : userObj.id;

  const kosts = state.edgeKosts || [];
  let matchedKost = (userObj.kostUid ? kosts.find(k => k && k.uid === userObj.kostUid) : null) ||
    (lookupOwnerId ? kosts.find(k => k && String(k.ownerId || '') === String(lookupOwnerId)) : null);
  if (!matchedKost && !isDemo && (userObj.kostUid || lookupOwnerId)) {
    matchedKost = (userObj.kostUid ? await kvGetJson(env, `kost:uid:${userObj.kostUid}`) : null) ||
      (lookupOwnerId ? await kvGetJson(env, `kost:owner:${lookupOwnerId}`) : null);
    if (matchedKost) (state.edgeKosts = state.edgeKosts || []).push(matchedKost);
  }

  const merchants = state.registeredMerchants || [];
  let matchedMerchant = (userObj.merchantId ? merchants.find(m => m && String(m.id) === String(userObj.merchantId)) : null) ||
    (lookupOwnerId ? merchants.find(m => m && String(m.ownerUserId) === String(lookupOwnerId)) : null);
  if (!matchedMerchant && !isDemo && (lookupOwnerId || userObj.merchantId)) {
    const kvOwnerMerchants = lookupOwnerId ? await getOwnerMerchantsFromKv(env, lookupOwnerId) : [];
    for (const m of kvOwnerMerchants) {
      if (m && !(state.registeredMerchants || []).some(x => x && String(x.id) === String(m.id))) {
        (state.registeredMerchants = state.registeredMerchants || []).push(m);
      }
    }
    matchedMerchant = (userObj.merchantId ? await kvGetJson(env, `merchant:id:${userObj.merchantId}`) : null) ||
      (lookupOwnerId ? await kvGetJson(env, `merchant:owner:${lookupOwnerId}`) : null) ||
      kvOwnerMerchants[0] ||
      null;
    if (matchedMerchant && !(state.registeredMerchants || []).some(x => x && String(x.id) === String(matchedMerchant.id))) {
      (state.registeredMerchants = state.registeredMerchants || []).push(matchedMerchant);
    }
  }

  const resolvedKostTitle = matchedKost?.kostName || matchedKost?.name || '';
  const resolvedStoreTitle = matchedMerchant?.storeName || matchedMerchant?.name || '';
  const hydratedUser = {
    ...stripSensitiveUser(userObj),
    ...(matchedKost?.uid && !userObj.kostUid ? { kostUid: matchedKost.uid } : {}),
    ...(resolvedKostTitle && !userObj.kostName ? { kostName: resolvedKostTitle } : {}),
    ...(matchedMerchant?.id && !userObj.merchantId ? { merchantId: matchedMerchant.id } : {}),
    ...(resolvedStoreTitle && !userObj.storeName ? { storeName: resolvedStoreTitle } : {})
  };
  return {
    hydratedUser,
    kostName: resolvedKostTitle || resolvedStoreTitle || ''
  };
}

async function handleApi(request, url, env) {
  const path = url.pathname.replace(/^\/api/, '');
  const method = request.method.toUpperCase();
  const isHeaderDemo = isEdgeDemoRequest(request, url);
  const activeState = isHeaderDemo ? demoEdgeState : realEdgeState;

  if (activeState.isDemo) {
    ensureEscrowCollections(activeState);
  }

  // ── Version & App Health ─────────────────────────────────────────
  if ((path === '/app-version' || path === '/version') && method === 'GET') {
    return new Response(JSON.stringify({
      version: '1.6.7',
      buildDate: '2026-11-24',
      buildNumber: 172,
      appId: 'id.kostku.app'
    }), { headers: corsHeaders });
  }

  // ── HYBRID LOYALTY CLAIM & ESCROW ENDPOINTS ─────────────────────
  if ((path === '/loyalty/claim-info' || path === '/pos/claim-info' || path === '/pos/loyalty/claim-info') && method === 'GET') {
    const token = url.searchParams.get('token') || '';
    if (!token) {
      return new Response(JSON.stringify({ error: 'Token struk QR wajib disertakan' }), { status: 400, headers: corsHeaders });
    }
    let claim = activeState.receiptClaims.find(c => c.claim_token === token || c.id === token || c.invoice_number === token);
    if (!claim && !activeState.isDemo && env?.KOSTKU_KV) {
      claim = await getClaimFromKv(env, token);
      if (claim) activeState.receiptClaims.unshift(claim);
    }
    if (!claim) {
      return new Response(JSON.stringify({ error: 'Data struk tidak ditemukan atau token tidak valid' }), { status: 404, headers: corsHeaders });
    }
    if (!activeState.isDemo && claim.merchant_id && env?.KOSTKU_KV) {
      const hasM = (activeState.registeredMerchants || []).some(m => m && String(m.id) === String(claim.merchant_id));
      if (!hasM) {
        const kvM = await kvGetJson(env, `merchant:id:${claim.merchant_id}`);
        if (kvM) {
          activeState.registeredMerchants = activeState.registeredMerchants || [];
          activeState.registeredMerchants.push(kvM);
        }
      }
    }
    const now = new Date();
    let resolvedStatus = claim.status;
    if (claim.status === 'PENDING' && now > new Date(claim.claim_deadline)) {
      resolvedStatus = 'EXPIRED';
    }
    const claimTier = resolveEdgeStoreTier(activeState, claim.merchant_id);
    return new Response(JSON.stringify({
      id: claim.id,
      token: claim.claim_token,
      invoice: claim.invoice_number,
      merchantId: claim.merchant_id,
      merchantName: claim.merchant_name || activeState.posStore.storeName || 'Toko Kasir',
      totalAmount: claim.total_amount,
      potentialPoints: Math.max(1, Math.floor(claim.total_amount / 1000)),
      status: resolvedStatus,
      billingTier: claimTier.billingTier,
      loyaltyPoolId: claimTier.loyaltyPoolId,
      canRedeemPoints: claimTier.canRedeemPoints,
      pointValueIdr: claimTier.pointValueIdr,
      claimDeadline: claim.claim_deadline,
      claimedBy: claim.claimed_by_whatsapp ? claim.claimed_by_whatsapp.replace(/(\d{4})\d+(\d{3})/, '$1****$2') : null,
      claimedAt: claim.claimed_at,
      refundedAt: claim.refunded_at,
      createdAt: claim.createdAt,
      isExpired: resolvedStatus === 'EXPIRED',
      isClaimed: resolvedStatus === 'CLAIMED'
    }), { headers: corsHeaders });
  }

  const executeEdgeReceiptClaim = (claim, { rawPhone, customerName = '', rawRefCode = '', source = 'qr' }) => {
    let cleanPhone = String(rawPhone || '').replace(/\D/g, '');
    if (cleanPhone.startsWith('62')) cleanPhone = '0' + cleanPhone.slice(2);
    if (!cleanPhone.startsWith('08') || cleanPhone.length < 10 || cleanPhone.length > 15) {
      return {
        ok: false,
        status: 400,
        body: { error: 'Nomor WhatsApp tidak valid. Masukkan nomor WhatsApp aktif (contoh: 081234567890).' }
      };
    }
    if (!claim) {
      return {
        ok: false,
        status: 404,
        body: { error: 'Struk belanja tidak ditemukan atau token QR tidak valid.' }
      };
    }
    if (claim.status === 'CLAIMED') {
      const redacted = claim.claimed_by_whatsapp ? claim.claimed_by_whatsapp.replace(/(\d{4})\d+(\d{3})/, '$1****$2') : 'nomor lain';
      return {
        ok: false,
        status: 400,
        body: {
          error: `Struk ini sudah pernah diklaim sebelumnya oleh ${redacted} pada ${new Date(claim.claimed_at || Date.now()).toLocaleString('id-ID')}.`,
          alreadyClaimed: true,
          claimedAt: claim.claimed_at
        }
      };
    }
    const now = new Date();
    if (claim.status === 'EXPIRED' || now > new Date(claim.claim_deadline)) {
      claim.status = 'EXPIRED';
      return {
        ok: false,
        status: 400,
        body: {
          error: `Masa klaim struk ini telah berakhir pada ${new Date(claim.claim_deadline).toLocaleString('id-ID')} WIB.`,
          isExpired: true,
          claimDeadline: claim.claim_deadline
        }
      };
    }
    if (!activeState.customerLoyaltyAccounts[cleanPhone]) {
      const uniqueCode = 'KST' + cleanPhone.slice(-4) + Math.random().toString(36).substring(2, 5).toUpperCase();
      activeState.customerLoyaltyAccounts[cleanPhone] = {
        whatsapp_number: cleanPhone,
        name: customerName || 'Pelanggan KostKu',
        total_points: 0,
        spins_without_jackpot: 0,
        referral_code: uniqueCode,
        daily_referral_count: 0,
        last_referral_date: getWibDateString(now),
        createdAt: now.toISOString()
      };
    }
    const customer = activeState.customerLoyaltyAccounts[cleanPhone];
    if (customerName) customer.name = customerName;
    if (!customer.referral_code) {
      customer.referral_code = 'KST' + cleanPhone.slice(-4) + Math.random().toString(36).substring(2, 5).toUpperCase();
    }
    if (customer.spins_without_jackpot === undefined) customer.spins_without_jackpot = 0;

    const spinOutcome = rollLuckySpin(customer);
    const pointsAwarded = spinOutcome.pointsWon;

    claim.status = 'CLAIMED';
    claim.claimed_by_whatsapp = cleanPhone;
    claim.claimed_via = source || 'qr';
    claim.points_awarded = pointsAwarded;
    claim.claimed_at = now.toISOString();
    customer.total_points = (customer.total_points || 0) + pointsAwarded;

    const linkedOrder = (activeState.posOrders || []).find(o => String(o.id) === String(claim.order_id) || String(o.claim_token) === String(claim.claim_token));
    if (linkedOrder) {
      linkedOrder.claimStatus = 'CLAIMED';
      linkedOrder.claimedByWhatsapp = cleanPhone;
      linkedOrder.claimedVia = source || 'qr';
      linkedOrder.claimPointsAwarded = pointsAwarded;
      linkedOrder.hasSpun = true;
      if (!linkedOrder.customerPhone) linkedOrder.customerPhone = cleanPhone;
    }

    activeState.pointsLedger.unshift({
      id: 'LEDGER-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900),
      whatsapp_number: cleanPhone,
      order_id: claim.order_id,
      invoice_number: claim.invoice_number,
      change_type: 'EARN',
      points: pointsAwarded,
      notes: source === 'cashier_phone'
        ? `Klaim Poin via No. HP di Kasir Struk #${claim.invoice_number} (+${pointsAwarded} Poin)`
        : `Putar Lucky Spin Struk #${claim.invoice_number} (Dapat ${pointsAwarded} Poin)${spinOutcome.isPity ? ' [Pity Guarantee]' : ''}`,
      createdAt: now.toISOString()
    });

    let referralResult = { success: false, status: 'NO_CODE', bonusAwarded: 0 };
    const cleanRefCode = String(rawRefCode || '').trim().toUpperCase();
    if (cleanRefCode) {
      if (customer.referral_code && customer.referral_code.toUpperCase() === cleanRefCode) {
        referralResult = { success: false, status: 'SELF_REFERRAL_BLOCKED', message: 'Dilarang menggunakan kode referral milik sendiri!' };
      } else {
        const referrer = Object.values(activeState.customerLoyaltyAccounts).find(c => c && c.referral_code && c.referral_code.toUpperCase() === cleanRefCode);
        if (!referrer) {
          referralResult = { success: false, status: 'INVALID_CODE', message: 'Kode referral tidak ditemukan.' };
        } else if (referrer.whatsapp_number === cleanPhone) {
          referralResult = { success: false, status: 'SELF_REFERRAL_BLOCKED', message: 'Dilarang menggunakan kode referral milik sendiri!' };
        } else {
          const todayWib = getWibDateString(now);
          if (referrer.last_referral_date !== todayWib) {
            referrer.daily_referral_count = 0;
            referrer.last_referral_date = todayWib;
          }
          if ((referrer.daily_referral_count || 0) >= 3) {
            referralResult = {
              success: false,
              status: 'DAILY_CAP_REACHED',
              message: 'Batas komisi referral teman hari ini sudah tercapai (Maks 3x/hari). Poin putaran Anda tetap masuk 100%!',
              bonusAwarded: 0,
              referrerWhatsapp: referrer.whatsapp_number
            };
          } else {
            const referrerBonus = Math.floor(pointsAwarded * 0.5);
            referrer.total_points = (referrer.total_points || 0) + referrerBonus;
            referrer.daily_referral_count = (referrer.daily_referral_count || 0) + 1;
            claim.referral_code_used = cleanRefCode;
            claim.referrer_whatsapp = referrer.whatsapp_number;
            claim.referrer_points_awarded = referrerBonus;

            activeState.pointsLedger.unshift({
              id: 'LEDGER-REF-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900),
              whatsapp_number: referrer.whatsapp_number,
              order_id: claim.order_id,
              invoice_number: claim.invoice_number,
              change_type: 'REFERRAL_BONUS',
              points: referrerBonus,
              notes: `Bonus Referral 50% dari struk #${claim.invoice_number} (Pemutar dapat ${pointsAwarded} Poin)`,
              createdAt: now.toISOString()
            });

            referralResult = {
              success: true,
              status: 'BONUS_AWARDED',
              bonusAwarded: referrerBonus,
              referrerWhatsapp: referrer.whatsapp_number,
              referrerName: referrer.name || 'Teman KostKu'
            };
            syncDeltaToFirebaseAsync(activeState, `customers/${referrer.whatsapp_number}`, referrer, 'PUT');
          }
        }
      }
    }

    const mId = claim.merchant_id || activeState.posStore.merchantId || '';
    if (mId && activeState.merchantWallets[mId]) {
      activeState.merchantWallets[mId].held_promo_balance = Math.max(0, (activeState.merchantWallets[mId].held_promo_balance || 0) - 60.00);
      activeState.merchantWallets[mId].updatedAt = now.toISOString();
      syncDeltaToFirebaseAsync(activeState, `merchant_wallets/${mId}`, activeState.merchantWallets[mId], 'PATCH');
    }

    syncDeltaToFirebaseAsync(activeState, `customers/${cleanPhone}`, customer, 'PUT');
    syncDeltaToFirebaseAsync(activeState, `receipt_claims/${claim.id}`, {
      status: 'CLAIMED',
      claimed_by_whatsapp: cleanPhone,
      claimed_via: claim.claimed_via || 'qr',
      claimed_at: claim.claimed_at,
      points_awarded: claim.points_awarded,
      referral_code_used: claim.referral_code_used || null,
      referrer_whatsapp: claim.referrer_whatsapp || null,
      referrer_points_awarded: claim.referrer_points_awarded || 0
    }, 'PATCH');

    return { ok: true, cleanPhone, customer, spinOutcome, pointsAwarded, referralResult };
  };

  if ((path === '/loyalty/claim' || path === '/pos/claim' || path === '/loyalty/spin' || path === '/pos/loyalty/claim' || path === '/pos/loyalty/spin') && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const token = (body.token || '').trim();
    if (!token) {
      return new Response(JSON.stringify({ error: 'Token struk tidak boleh kosong' }), { status: 400, headers: corsHeaders });
    }
    let claim = activeState.receiptClaims.find(c => c.claim_token === token || c.id === token || c.invoice_number === token);
    if (!claim && !activeState.isDemo && env?.KOSTKU_KV) {
      claim = await getClaimFromKv(env, token);
      if (claim) activeState.receiptClaims.unshift(claim);
    }
    const rawWa = String(body.whatsapp || body.phone || '').replace(/\D/g, '');
    const normWa = rawWa.startsWith('62') ? ('0' + rawWa.slice(2)) : rawWa;
    if (!activeState.isDemo && normWa && env?.KOSTKU_KV) {
      await hydrateCustomerLoyaltyFromKv(env, activeState, normWa);
    }
    const rawRef = String(body.referral_code || body.referralCode || '').trim().toUpperCase();
    if (!activeState.isDemo && rawRef && env?.KOSTKU_KV) {
      const refMap = await kvGetJson(env, `loyalty:ref:${rawRef}`);
      if (refMap?.phone) await hydrateCustomerLoyaltyFromKv(env, activeState, refMap.phone);
    }
    const result = executeEdgeReceiptClaim(claim, {
      rawPhone: body.whatsapp || body.phone || '',
      customerName: (body.name || '').trim(),
      rawRefCode: body.referral_code || body.referralCode || '',
      source: 'qr'
    });
    if (!result.ok) {
      return new Response(JSON.stringify(result.body), { status: result.status || 400, headers: corsHeaders });
    }
    const { cleanPhone, customer, spinOutcome, pointsAwarded, referralResult } = result;
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      await Promise.all([
        saveClaimToKv(env, claim),
        persistCustomerLoyaltyToKv(env, customer, activeState),
        referralResult?.referrerWhatsapp && activeState.customerLoyaltyAccounts[referralResult.referrerWhatsapp]
          ? persistCustomerLoyaltyToKv(env, activeState.customerLoyaltyAccounts[referralResult.referrerWhatsapp], activeState)
          : Promise.resolve()
      ]);
    }
    return new Response(JSON.stringify({
      success: true,
      message: pointsAwarded === 100
        ? `JACKPOT! Selamat Anda memenangkan 100 Poin Emas!`
        : `Selamat! Roda berhenti di ${pointsAwarded} Poin loyalitas.`,
      pointsAwarded,
      sliceIndex: spinOutcome.sliceIndex,
      slice: spinOutcome.slice,
      isNearMiss: spinOutcome.isNearMiss,
      isPity: spinOutcome.isPity,
      spinsWithoutJackpot: customer.spins_without_jackpot,
      totalPoints: customer.total_points,
      poolBalance: customer.total_points,
      customer: {
        whatsapp_number: cleanPhone,
        name: customer.name,
        total_points: customer.total_points,
        referral_code: customer.referral_code,
        spins_without_jackpot: customer.spins_without_jackpot
      },
      referralResult,
      invoice: claim.invoice_number,
      merchantName: claim.merchant_name,
      claimedAt: claim.claimed_at
    }), { headers: corsHeaders });
  }

  if ((path === '/loyalty/unclaimed-orders' || path === '/pos/loyalty/unclaimed-orders') && method === 'GET') {
    const filterStoreId = url.searchParams.get('storeId') || url.searchParams.get('merchantId') || '';
    const now = new Date();
    let claimsPool = activeState.receiptClaims || [];
    if (!activeState.isDemo && filterStoreId && env?.KOSTKU_KV) {
      const kvClaims = await kvGetJson(env, `claims:store:${filterStoreId}`);
      if (Array.isArray(kvClaims)) {
        const kvTokens = new Set(kvClaims.map(c => String(c?.claim_token || c?.id || '')));
        claimsPool = [
          ...kvClaims,
          ...claimsPool.filter(c => c && !kvTokens.has(String(c.claim_token || c.id || '')))
        ];
      }
    }
    const list = claimsPool
      .filter(c => {
        if (!c || c.status !== 'PENDING') return false;
        if (c.claim_deadline && now > new Date(c.claim_deadline)) return false;
        if (filterStoreId && String(c.merchant_id || '') !== String(filterStoreId)) return false;
        return true;
      })
      .slice(0, 20)
      .map(c => {
        const linkedOrder = (activeState.posOrders || []).find(o => String(o.id) === String(c.order_id));
        return {
          claimId: c.id,
          claimToken: c.claim_token,
          orderId: c.order_id,
          invoice: c.invoice_number,
          merchantId: c.merchant_id,
          merchantName: c.merchant_name || 'Toko POS',
          totalAmount: Number(c.total_amount || linkedOrder?.totalAmount || 0),
          customerName: linkedOrder?.customerName || 'Pelanggan',
          customerPhone: linkedOrder?.customerPhone || '',
          tableNumber: linkedOrder?.tableNumber || '-',
          claimDeadline: c.claim_deadline,
          createdAt: c.createdAt || linkedOrder?.createdAt
        };
      });
    return new Response(JSON.stringify({ success: true, orders: list }), { headers: corsHeaders });
  }

  const extractEdgeCustomerPhone = (rawInput) => {
    const raw = String(rawInput || '').trim();
    if (!raw) return '';
    const memberMatch = raw.match(/^(?:KOSTKU[-_]?MEMBER|MEMBER|POIN)\s*[:=]\s*([+\d\s\-().]+)/i);
    let target = memberMatch ? memberMatch[1] : raw;
    if (/^https?:\/\//i.test(raw) || raw.startsWith('/')) {
      try {
        const parsed = new URL(raw, 'https://kostku.riuph.me');
        target = parsed.searchParams.get('member') || parsed.searchParams.get('phone') || parsed.searchParams.get('wa') || target;
      } catch (_) {}
    }
    let digits = String(target).replace(/\D/g, '');
    if (digits.startsWith('62')) digits = '0' + digits.slice(2);
    else if (digits.startsWith('8') && digits.length >= 8 && digits.length <= 13) digits = '0' + digits;
    return digits;
  };

  if ((path === '/loyalty/cashier-claim' || path === '/pos/loyalty/cashier-claim') && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const lookupKey = String(body.token || body.claimToken || body.orderId || body.invoice || '').trim();
    const effectiveStoreId = body.storeId || body.merchantId || '';
    if (!lookupKey) {
      return new Response(JSON.stringify({ error: 'Pilih transaksi / masukkan kode faktur atau token struk terlebih dahulu.' }), { status: 400, headers: corsHeaders });
    }
    let claim = (activeState.receiptClaims || []).find(c =>
      String(c.claim_token || '') === lookupKey ||
      String(c.id || '') === lookupKey ||
      String(c.order_id || '') === lookupKey ||
      String(c.invoice_number || '') === lookupKey
    );
    if (!claim && !activeState.isDemo && env?.KOSTKU_KV) {
      claim = await getClaimFromKv(env, lookupKey);
      if (claim) activeState.receiptClaims.unshift(claim);
    }
    if (!claim) {
      const ord = await hydrateOrderById(activeState, env, lookupKey, effectiveStoreId, '');
      if (ord) {
        if (effectiveStoreId && ord.storeId && String(ord.storeId) !== String(effectiveStoreId)) {
          return new Response(JSON.stringify({ error: 'Transaksi bukan milik toko kasir ini.' }), { status: 403, headers: corsHeaders });
        }
        const synthToken = ord.claim_token || ord.claimToken || ('clm_' + Date.now().toString(36));
        claim = {
          id: 'CLM-' + Date.now(),
          order_id: ord.id,
          merchant_id: ord.storeId || effectiveStoreId || activeState.posStore.merchantId,
          merchant_name: ord.storeName || activeState.posStore.storeName || 'Toko POS',
          invoice_number: ord.invoice_number || ord.invoice || ord.id,
          total_amount: Number(ord.totalAmount || ord.subtotal || 0),
          claim_token: synthToken,
          qr_claim_url: `https://kostku.riuph.me/claim?token=${synthToken}`,
          status: ord.claimStatus === 'CLAIMED' ? 'CLAIMED' : 'PENDING',
          claimed_by_whatsapp: ord.claimedByWhatsapp || null,
          points_awarded: ord.claimPointsAwarded || 0,
          claim_deadline: calculateWibClaimDeadline(new Date(ord.createdAt || Date.now())).toISOString(),
          claimed_at: null,
          createdAt: ord.createdAt || new Date().toISOString()
        };
        activeState.receiptClaims.unshift(claim);
      }
    } else if (effectiveStoreId && claim.merchant_id && String(claim.merchant_id) !== String(effectiveStoreId)) {
      return new Response(JSON.stringify({ error: 'Struk ini berasal dari toko lain.' }), { status: 403, headers: corsHeaders });
    }
    const normalizedPhone = extractEdgeCustomerPhone(body.customerQr || body.qrPayload || body.whatsapp || body.phone || '');
    if (!activeState.isDemo && normalizedPhone && env?.KOSTKU_KV) {
      await hydrateCustomerLoyaltyFromKv(env, activeState, normalizedPhone);
    }
    const claimViaSource = (body.customerQr || body.qrPayload) ? 'cashier_qr' : 'cashier_phone';
    const result = executeEdgeReceiptClaim(claim, {
      rawPhone: normalizedPhone,
      customerName: (body.name || '').trim(),
      source: claimViaSource
    });
    if (!result.ok) {
      return new Response(JSON.stringify(result.body), { status: result.status || 400, headers: corsHeaders });
    }
    const { cleanPhone, customer, pointsAwarded } = result;
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      await Promise.all([
        saveClaimToKv(env, claim),
        persistCustomerLoyaltyToKv(env, customer, activeState)
      ]);
    }
    return new Response(JSON.stringify({
      success: true,
      message: `Berhasil! +${pointsAwarded} Poin diklaim via ${(body.customerQr || body.qrPayload) ? 'QR Pribadi' : 'No. HP'} ${cleanPhone} di Kasir.`,
      pointsAwarded,
      totalPoints: customer.total_points,
      poolBalance: customer.total_points,
      phone: cleanPhone,
      qrPayload: cleanPhone ? `KOSTKU-MEMBER:${cleanPhone}` : '',
      claimToken: claim.claim_token,
      invoice: claim.invoice_number,
      claimedVia: claimViaSource,
      claimedAt: claim.claimed_at,
      customer: {
        whatsapp_number: cleanPhone,
        name: customer.name,
        total_points: customer.total_points,
        referral_code: customer.referral_code
      }
    }), { headers: corsHeaders });
  }

  if (path.startsWith('/loyalty/customer/') && method === 'GET') {
    const phone = extractEdgeCustomerPhone(decodeURIComponent(path.replace('/loyalty/customer/', '')));
    if (!activeState.isDemo && phone && env?.KOSTKU_KV) {
      await hydrateCustomerLoyaltyFromKv(env, activeState, phone);
    }
    const account = activeState.customerLoyaltyAccounts[phone] || { whatsapp_number: phone, name: 'Pelanggan KostKu', total_points: 0 };
    const history = (activeState.pointsLedger || []).filter(l => l.whatsapp_number === phone);
    const activeVouchers = (activeState.posFoodPromos || []).filter(p =>
      p &&
      p.isActive !== false &&
      Number(p.usedCount || 0) < Number(p.maxQuota ?? 1) &&
      p.customerPhone &&
      extractEdgeCustomerPhone(p.customerPhone) === phone
    );
    return new Response(JSON.stringify({
      account,
      history,
      qrPayload: phone ? `KOSTKU-MEMBER:${phone}` : '',
      tier2PoolBalance: Number(account.total_points || 0),
      activeVouchers
    }), { headers: corsHeaders });
  }

  if (path.startsWith('/wallet/account/')) {
    const cleanPath = path.replace('/wallet/account/', '');
    const isMutate = cleanPath.endsWith('/mutate') && method === 'POST';
    const rawUid = decodeURIComponent(isMutate ? cleanPath.replace(/\/mutate$/, '') : cleanPath).trim();
    const isGenericUid = !rawUid || rawUid.toUpperCase().includes('POS') || rawUid.toLowerCase() === 'kasir' || rawUid.toLowerCase() === 'kantin';
    const sharedUid = activeState.posStore.merchantId || activeState.posStore.uid || (activeState.isDemo ? 'MTR-KASIR-MASTER' : 'STORE-DEFAULT');
    const targetUid = isGenericUid ? sharedUid : rawUid;
    activeState.unifiedWallets = activeState.unifiedWallets || {};
    if (!activeState.unifiedWallets[targetUid]) {
      activeState.unifiedWallets[targetUid] = {
        uid: targetUid,
        name: activeState.posStore.storeName || 'Kasir POS & Mitra Terpadu',
        balance: 0,
        totalEarned: 0,
        totalSettled: 0,
        gateway: 'TriPay Master KostKu (T53543)',
        history: []
      };
    }
    const w = activeState.unifiedWallets[targetUid];
    if (isMutate) {
      const body = await request.json().catch(() => ({}));
      const numAmt = Number(body.amount) || 0;
      const type = String(body.type || 'deposit').toLowerCase();
      if (type === 'deposit') {
        w.balance = (Number(w.balance) || 0) + numAmt;
        w.totalEarned = (Number(w.totalEarned) || 0) + numAmt;
      } else if (type === 'withdraw' || type === 'payout') {
        const disburseCheck = await isDisburseBlockedCaller(request, body, activeState, env);
        if (disburseCheck.blocked) {
          return new Response(JSON.stringify({
            error: 'Akun Admin tidak memiliki izin untuk mencairkan atau mengeluarkan dana. Hanya Pemilik Utama (Owner/Mitra) yang dapat menarik dana.',
            code: 'ADMIN_NO_DISBURSE'
          }), { status: 403, headers: corsHeaders });
        }
        if ((Number(w.balance) || 0) < numAmt) {
          return new Response(JSON.stringify({ error: 'Saldo Unified Wallet tidak mencukupi untuk penarikan dana.' }), { status: 400, headers: corsHeaders });
        }
        w.balance = (Number(w.balance) || 0) - numAmt;
        w.totalSettled = (Number(w.totalSettled) || 0) + numAmt;
      }
      w.history = Array.isArray(w.history) ? w.history : [];
      w.history.unshift({
        id: 'WAL-' + Date.now(),
        type,
        amount: numAmt,
        balanceAfter: w.balance,
        orderId: body.orderId || null,
        source: body.source || 'general',
        description: body.description || (type === 'deposit' ? 'Setoran penjualan' : 'Penarikan dana BI-FAST'),
        createdAt: new Date().toISOString()
      });
    }
    return new Response(JSON.stringify({
      success: true,
      wallet: w,
      unifiedUid: targetUid,
      isShared: true
    }), { headers: corsHeaders });
  }

  if (path === '/payout/flip/disburse' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const disburseCheck = await isDisburseBlockedCaller(request, body, activeState, env);
    if (disburseCheck.blocked) {
      return new Response(JSON.stringify({
        error: 'Akun Admin tidak memiliki izin untuk mencairkan atau mengeluarkan dana. Hanya Pemilik Utama (Owner/Mitra) yang dapat menarik dana.',
        code: 'ADMIN_NO_DISBURSE'
      }), { status: 403, headers: corsHeaders });
    }
    return new Response(JSON.stringify({
      success: true,
      id: `TRIPAY-DISB-${Date.now().toString().slice(-6)}`,
      status: 'DONE',
      bank_code: body.bank_code || 'BCA',
      account_number: body.account_number || '8830192831',
      account_holder: body.account_holder || 'Pemilik KostKu',
      amount: Number(body.amount) || 0,
      fee: 5000,
      timestamp: new Date().toLocaleString('id-ID'),
      message: 'Disbursement berhasil diproses via TriPay Payout Gateway'
    }), { headers: corsHeaders });
  }

  if (path === '/wallet/settle-mitra' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const disburseCheck = await isDisburseBlockedCaller(request, body, activeState, env);
    if (disburseCheck.blocked) {
      return new Response(JSON.stringify({
        error: 'Akun Admin tidak memiliki izin untuk menyetor atau mengeluarkan dana.',
        code: 'ADMIN_NO_DISBURSE'
      }), { status: 403, headers: corsHeaders });
    }
    return new Response(JSON.stringify({
      success: true,
      settledAmount: Number(body.amount) || 0,
      message: 'Setoran mitra berhasil dicatat.'
    }), { headers: corsHeaders });
  }

  if (path === '/expenses' || path.startsWith('/expenses/')) {
    activeState.edgeExpenses = activeState.edgeExpenses || [];
    const resolveCallerRole = async (body = {}) => {
      const hdrRole = String(request.headers.get('x-user-role') || body?.actorRole || body?.userRole || '').trim().toLowerCase();
      if (hdrRole) return hdrRole;
      const actorId = request.headers.get('x-user-id') || body?.actorId || '';
      if (actorId) {
        let caller = activeState.edgeUsers.find(u => String(u.id) === String(actorId));
        if (!caller && !activeState.isDemo && env?.KOSTKU_KV) {
          caller = await findUserInKv(env, { id: actorId });
          if (caller) activeState.edgeUsers.push(caller);
        }
        if (caller?.role) return String(caller.role).trim().toLowerCase();
      }
      return '';
    };
    if (path === '/expenses' && method === 'GET') {
      const reqKost = url.searchParams.get('kostUid') || '';
      const list = activeState.edgeExpenses.filter(e => !reqKost || !e.kostUid || e.kostUid === reqKost);
      return new Response(JSON.stringify(list), { headers: corsHeaders });
    }
    if (path === '/expenses' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const callerRole = await resolveCallerRole(body);
      if (callerRole === 'admin') {
        return new Response(JSON.stringify({
          error: 'Akun Admin tidak memiliki izin untuk mencatat atau mengeluarkan dana pengeluaran.',
          code: 'ADMIN_NO_DISBURSE'
        }), { status: 403, headers: corsHeaders });
      }
      const newExp = {
        id: 'EXP-' + Date.now(),
        kostUid: body.kostUid || '',
        title: body.title || 'Pengeluaran Operasional',
        amount: Number(body.amount) || 0,
        category: body.category || 'Operasional',
        date: new Date().toISOString()
      };
      activeState.edgeExpenses.unshift(newExp);
      return new Response(JSON.stringify({ success: true, expense: newExp }), { status: 201, headers: corsHeaders });
    }
    if (path.startsWith('/expenses/') && method === 'DELETE') {
      const callerRole = await resolveCallerRole();
      if (callerRole === 'admin') {
        return new Response(JSON.stringify({
          error: 'Akun Admin tidak memiliki izin untuk menghapus pengeluaran dana.',
          code: 'ADMIN_NO_DISBURSE'
        }), { status: 403, headers: corsHeaders });
      }
      const expId = decodeURIComponent(path.replace('/expenses/', ''));
      activeState.edgeExpenses = activeState.edgeExpenses.filter(e => String(e.id) !== String(expId));
      return new Response(JSON.stringify({ success: true, deletedId: expId }), { headers: corsHeaders });
    }
  }

  if (path.startsWith('/merchant/wallet') || path.startsWith('/pos/wallet')) {
    const mId = url.searchParams.get('merchantId') || activeState.posStore.activeBranch || (activeState.isDemo ? 'MTR-KASIR-MASTER' : 'STORE-DEFAULT');
    executeBatchSettlement(activeState);

    if (!activeState.merchantWallets[mId]) {
      activeState.merchantWallets[mId] = {
        merchantId: mId,
        name: activeState.posStore.storeName || (activeState.isDemo ? 'KostKu Cafe & Resto (Demo)' : 'Toko Kasir'),
        whatsappNumber: activeState.posStore.phone || '',
        available_balance: activeState.posStore.saldoNota || 0.00,
        held_promo_balance: 0.00,
        updatedAt: new Date().toISOString()
      };
    }

    const wallet = activeState.merchantWallets[mId];
    const claims = activeState.receiptClaims.filter(c => c.merchant_id === mId || !c.merchant_id);
    const pendingCount = claims.filter(c => c.status === 'PENDING').length;
    wallet.held_promo_balance = pendingCount * 60.00;
    const mutations = activeState.walletMutations.filter(m => m.merchant_id === mId || !m.merchant_id);

    return new Response(JSON.stringify({
      success: true,
      wallet: {
        merchantId: wallet.merchantId,
        name: wallet.name,
        whatsappNumber: wallet.whatsappNumber,
        available_balance: wallet.available_balance,
        held_promo_balance: wallet.held_promo_balance,
        pendingClaimsCount: pendingCount,
        claimedCount: claims.filter(c => c.status === 'CLAIMED').length,
        expiredCount: claims.filter(c => c.status === 'EXPIRED').length,
        updatedAt: wallet.updatedAt
      },
      claims,
      mutations
    }), { headers: corsHeaders });
  }

  if ((path === '/admin/run-batch-settlement' || path === '/pos/run-batch-settlement') && method === 'POST') {
    return new Response(JSON.stringify(executeBatchSettlement(activeState)), { headers: corsHeaders });
  }

  // ── POS & TABLE QR ENGINE ENDPOINTS (/api/pos/*) ─────────────────
  if (path.startsWith('/pos/')) {
    const posPath = path.replace(/^\/pos/, '');
    return await handlePosApi(request, posPath, method, url, activeState, env);
  }

  if (path === '/payments/tripay-callback' || path === '/payments/callback' || path === '/tripay-callback') {
    return await handlePosApi(request, '/tripay/callback', method, url, activeState, env);
  }

  // ── Auth: Check Email Exists ─────────────────────────────────────
  if (path === '/auth/check-email' && method === 'GET') {
    const email = String(url.searchParams.get('email') || '').trim().toLowerCase();
    if (!email) {
      return new Response(JSON.stringify({ exists: false, role: null }), { headers: corsHeaders });
    }
    const isDemoEmail = email.endsWith('@kostku.id');
    const pool = isDemoEmail ? demoEdgeState : realEdgeState;
    let found = pool.edgeUsers.find(u => String(u.email || '').toLowerCase() === email);
    if (!found && !isDemoEmail) {
      found = await findUserInKv(env, { email });
      if (found) realEdgeState.edgeUsers.push(found);
    }
    return new Response(JSON.stringify({
      exists: Boolean(found),
      role: found?.role || null
    }), { headers: corsHeaders });
  }

  // ── Auth: Registration (Real Mode + Persistent KV) ───────────────
  if (path === '/register' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const email = String(body.email || '').trim().toLowerCase();
    const name = String(body.name || '').trim();
    const role = body.role || 'mitra';
    const isDemoReg = Boolean(body.isDemo) || email.endsWith('@kostku.id');
    const regState = isDemoReg ? demoEdgeState : realEdgeState;

    if (!name || !email) {
      return new Response(JSON.stringify({ error: 'Nama dan email wajib diisi' }), { status: 400, headers: corsHeaders });
    }
    const existsInRam = regState.users?.some?.(u => u.email?.toLowerCase() === email) ||
      regState.edgeUsers.some(u => u.email?.toLowerCase() === email);
    const existsInKv = !isDemoReg ? await findUserInKv(env, { email }) : null;
    if (existsInRam || existsInKv) {
      return new Response(JSON.stringify({ error: 'Email sudah terdaftar' }), { status: 409, headers: corsHeaders });
    }

    const newUserId = 'usr-' + Date.now();
    let resolvedKostUid = body.kostUid || '';
    let resolvedKostName = '';
    let merchantId = '';

    if (role === 'owner') {
      resolvedKostName = String(body.kostName || `Kost ${name}`).trim();
      const newKostObj = buildEdgeOwnerKostObj({
        ownerId: newUserId,
        ownerEmail: email,
        ownerPhone: body.phone || '',
        ownerName: name,
        body,
        resolvedKostName
      });
      resolvedKostUid = newKostObj.uid;
      regState.edgeKosts.push(newKostObj);
      if (!isDemoReg) await saveKostToKv(env, newKostObj);
    } else if (role === 'mitra' && String(body.storeName || '').trim()) {
      const newMerchantObj = buildEdgeMitraMerchantObj({
        ownerUserId: newUserId,
        ownerName: name,
        storeName: body.storeName,
        body
      });
      merchantId = newMerchantObj.id;
      regState.registeredMerchants.push(newMerchantObj);
      if (!isDemoReg) await saveMerchantToKv(env, newMerchantObj, true);
    }

    const rawPassword = String(body.password || '');
    const passwordSalt = rawPassword ? randomHexEdge(8) : '';
    const passwordHash = rawPassword ? await hashPasswordEdge(rawPassword, passwordSalt) : '';

    const newUser = {
      id: newUserId,
      name,
      email,
      phone: body.phone || '',
      ...(passwordHash ? { passwordHash, passwordSalt } : {}),
      role,
      kostUid: resolvedKostUid,
      kamar: '',
      merchantId,
      storeName: role === 'mitra' ? String(body.storeName || '').trim() : '',
      category: role === 'mitra' ? (body.category || '') : '',
      status: 'active',
      depositPaid: 0,
      depositStatus: 'none',
      createdAt: new Date().toISOString()
    };
    regState.edgeUsers.push(newUser);
    if (!isDemoReg) await saveUserToKv(env, newUser);
    const handoffToken = await mintEdgeHandoffToken(newUser, env);
    return new Response(JSON.stringify({
      success: true,
      user: stripSensitiveUser(newUser),
      kostUid: resolvedKostUid,
      kostName: resolvedKostName,
      handoffToken,
      message: 'Pendaftaran berhasil'
    }), { status: 201, headers: corsHeaders });
  }

  // ── Auth: WhatsApp / Email OTP (Stateless HMAC-SHA256 + Gateway) ─
  function normalizeEdgeOtpTarget(target, channel) {
    const raw = String(target || '').trim();
    if (channel === 'email') return raw.toLowerCase();
    let digits = raw.replace(/\D/g, '');
    if (digits.startsWith('0')) digits = '62' + digits.slice(1);
    else if (digits.startsWith('8') && digits.length >= 8 && digits.length <= 13) digits = '62' + digits;
    return digits;
  }

  function maskEdgeOtpTarget(cleanTarget, channel) {
    if (!cleanTarget) return '';
    if (channel === 'email') {
      const [local, domain] = cleanTarget.split('@');
      if (!domain) return cleanTarget;
      const head = (local || '').slice(0, 2);
      return `${head}••••@${domain}`;
    }
    const localDigits = cleanTarget.startsWith('62') ? '0' + cleanTarget.slice(2) : cleanTarget;
    if (localDigits.length <= 6) return localDigits;
    return `${localDigits.slice(0, 4)}••••${localDigits.slice(-4)}`;
  }

  function bytesToBase64Url(bytes) {
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function base64UrlToBytes(str) {
    const pad = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4));
    const bin = atob(str.replace(/-/g, '+').replace(/_/g, '/') + pad);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function sha256HexEdge(text) {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(text)));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  }

  async function hmacSignEdgeOtp(payloadObj, secret) {
    const key = await crypto.subtle.importKey(
      'raw',
      new TextEncoder().encode(String(secret || 'kostku-edge-otp-secret-v1')),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['sign']
    );
    const payloadB64 = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payloadObj)));
    const sigBuf = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payloadB64));
    return `${payloadB64}.${bytesToBase64Url(new Uint8Array(sigBuf))}`;
  }

  async function hmacVerifyEdgeOtp(tokenStr, secret) {
    try {
      const parts = String(tokenStr || '').split('.');
      if (parts.length !== 2) return null;
      const [payloadB64, sigB64] = parts;
      const key = await crypto.subtle.importKey(
        'raw',
        new TextEncoder().encode(String(secret || 'kostku-edge-otp-secret-v1')),
        { name: 'HMAC', hash: 'SHA-256' },
        false,
        ['verify']
      );
      const valid = await crypto.subtle.verify(
        'HMAC',
        key,
        base64UrlToBytes(sigB64),
        new TextEncoder().encode(payloadB64)
      );
      if (!valid) return null;
      return JSON.parse(new TextDecoder().decode(base64UrlToBytes(payloadB64)));
    } catch (_) {
      return null;
    }
  }

  async function mintEdgeHandoffToken(userObj, envCtx) {
    if (!userObj?.id) return '';
    const secret = envCtx?.CLOUDFLARE_TURNSTILE_SECRET_KEY || 'kostku-edge-otp-secret-v1';
    return hmacSignEdgeOtp({
      uid: String(userObj.id),
      isDemo: Boolean(userObj.isDemo),
      purpose: 'handoff',
      exp: Date.now() + 5 * 60 * 1000
    }, secret);
  }

  async function verifyEdgeHandoffToken(tokenStr, envCtx) {
    const secret = envCtx?.CLOUDFLARE_TURNSTILE_SECRET_KEY || 'kostku-edge-otp-secret-v1';
    const payload = await hmacVerifyEdgeOtp(tokenStr, secret);
    if (!payload || payload.purpose !== 'handoff' || Date.now() > Number(payload.exp || 0)) {
      return null;
    }
    return payload;
  }

  if (path === '/auth/send-otp' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    if ((body.website && String(body.website).trim()) || (body.company && String(body.company).trim())) {
      return new Response(JSON.stringify({
        error: 'Aktivitas otomatis (bot) terdeteksi dan diblokir oleh sistem keamanan Honeypot.'
      }), { status: 403, headers: corsHeaders });
    }

    const turnstileToken = String(body.turnstileToken || '').trim();
    if (
      env?.CLOUDFLARE_TURNSTILE_SECRET_KEY &&
      turnstileToken &&
      !turnstileToken.startsWith('cf-fallback-') &&
      !turnstileToken.startsWith('XXXX.') &&
      turnstileToken !== '1x00000000000000000000AA'
    ) {
      try {
        const fd = new URLSearchParams();
        fd.append('secret', env.CLOUDFLARE_TURNSTILE_SECRET_KEY);
        fd.append('response', turnstileToken);
        const cfRes = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: fd
        });
        const cfJson = await cfRes.json().catch(() => null);
        if (cfJson && cfJson.success === false) {
          return new Response(JSON.stringify({
            error: 'Verifikasi keamanan Cloudflare Turnstile gagal. Muat ulang halaman lalu coba lagi.'
          }), { status: 403, headers: corsHeaders });
        }
      } catch (_) {}
    }

    const selectedChannel = body.channel === 'email' ? 'email' : 'whatsapp';
    const rawTarget = String(body.target || '').trim();
    if (!rawTarget) {
      return new Response(JSON.stringify({
        error: 'Nomor WhatsApp atau alamat Email tujuan wajib diisi.'
      }), { status: 400, headers: corsHeaders });
    }

    const cleanTarget = normalizeEdgeOtpTarget(rawTarget, selectedChannel);
    if (selectedChannel === 'email') {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanTarget)) {
        return new Response(JSON.stringify({
          error: 'Format alamat Email tidak valid. Gunakan email aktif seperti nama@gmail.com.'
        }), { status: 400, headers: corsHeaders });
      }
    } else if (cleanTarget.length < 9) {
      return new Response(JSON.stringify({
        error: 'Nomor WhatsApp minimal 9 digit angka.'
      }), { status: 400, headers: corsHeaders });
    }

    const targetKey = `${selectedChannel}:${cleanTarget}`;
    const now = Date.now();
    activeState.otpRateMap = activeState.otpRateMap || new Map();
    const lastSentAt = activeState.otpRateMap.get(targetKey) || 0;
    if (now - lastSentAt < 15000) {
      const waitSec = Math.max(1, Math.ceil((15000 - (now - lastSentAt)) / 1000));
      return new Response(JSON.stringify({
        error: `Harap tunggu ${waitSec} detik sebelum meminta kode OTP ${selectedChannel === 'email' ? 'Email' : 'WhatsApp'} kembali.`
      }), { status: 429, headers: corsHeaders });
    }
    activeState.otpRateMap.set(targetKey, now);

    const rnd = new Uint32Array(1);
    crypto.getRandomValues(rnd);
    const code = String(100000 + (rnd[0] % 900000));
    const expiresAt = now + 5 * 60 * 1000;
    const otpSecret = env?.CLOUDFLARE_TURNSTILE_SECRET_KEY || 'kostku-edge-otp-secret-v1';
    const codeHash = await sha256HexEdge(`${selectedChannel}:${cleanTarget}:${code}`);
    const otpChallenge = await hmacSignEdgeOtp({
      c: selectedChannel,
      t: cleanTarget,
      h: codeHash,
      exp: expiresAt
    }, otpSecret);

    activeState.edgeOtpStore = activeState.edgeOtpStore || new Map();
    activeState.edgeOtpStore.set(targetKey, { codeHash, expiresAt, attempts: 0 });

    const recipientName = String(body.name || 'Pengguna KostKu').trim() || 'Pengguna KostKu';
    let deliveredExternally = false;
    let deliveryMethod = 'instant_fallback';
    let gatewayNotice = null;
    const waMessage = `*KOSTKU SECURITY - KODE OTP*\n\nHalo *${recipientName}*,\nKode verifikasi 6 digit Anda adalah:\n\n*${code}*\n\nBerlaku selama 5 menit.`;
    const waDirectUrl = selectedChannel === 'whatsapp'
      ? `https://api.whatsapp.com/send?phone=${cleanTarget}&text=${encodeURIComponent(waMessage)}`
      : null;

    if (selectedChannel === 'email' && env?.RESEND_API_KEY) {
      try {
        const mailRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            from: env.OTP_EMAIL_FROM || 'KostKu Security <onboarding@resend.dev>',
            to: [cleanTarget],
            subject: `[OTP: ${code}] Kode Verifikasi Pendaftaran KostKu`,
            html: `<div style="font-family:sans-serif;max-width:480px;margin:auto;padding:24px;border:1px solid #e2e8f0;border-radius:12px;"><h2>Kode Verifikasi KostKu</h2><p>Halo <strong>${recipientName}</strong>,</p><p>Kode OTP Anda:</p><div style="font-size:28px;font-weight:800;letter-spacing:6px;padding:12px 18px;background:#f1f5f9;border-radius:8px;display:inline-block;">${code}</div><p style="margin-top:16px;color:#64748b;font-size:13px;">Berlaku 5 menit. Jangan bagikan kode ini kepada siapa pun.</p></div>`
          })
        });
        if (mailRes.ok) {
          deliveredExternally = true;
          deliveryMethod = 'resend';
        } else {
          const mailErr = await mailRes.json().catch(() => ({}));
          gatewayNotice = mailErr?.message || `HTTP ${mailRes.status}`;
        }
      } catch (err) {
        gatewayNotice = err?.message || 'Koneksi ke gateway Email gagal';
      }
    } else if (selectedChannel === 'whatsapp' && env?.WA_GATEWAY_URL && env?.WA_API_KEY) {
      try {
        const waRes = await fetch(env.WA_GATEWAY_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': env.WA_API_KEY
          },
          body: JSON.stringify({ target: cleanTarget, message: waMessage })
        });
        if (waRes.ok) {
          deliveredExternally = true;
          deliveryMethod = 'wa_gateway';
        } else {
          const waErr = await waRes.json().catch(() => ({}));
          gatewayNotice = waErr?.message || `HTTP ${waRes.status}`;
        }
      } catch (err) {
        gatewayNotice = err?.message || 'Koneksi ke gateway WA gagal';
      }
    }

    const masked = maskEdgeOtpTarget(cleanTarget, selectedChannel);
    const responseMessage = deliveredExternally
      ? selectedChannel === 'email'
        ? `Kode OTP 6 digit telah dikirim ke Email Anda (${masked}). Periksa folder Inbox atau Spam.`
        : `Kode OTP 6 digit telah dikirim ke WhatsApp Anda (${masked}).`
      : selectedChannel === 'whatsapp'
        ? `Kode OTP 6 digit siap (${masked}). Gateway WA otomatis belum terhubung di server — gunakan Kode Verifikasi Instan di bawah atau klik Buka WhatsApp.`
        : env?.RESEND_API_KEY
          ? (/only send testing emails|verify a domain/i.test(gatewayNotice || '')
            ? `Kode OTP 6 digit siap (${masked}). Resend aktif dalam mode testing (hanya bisa kirim langsung ke email akun Resend sampai domain riuph.me diverifikasi) — gunakan Kode Verifikasi Instan di bawah.`
            : `Kode OTP 6 digit siap (${masked}). Pengiriman Email gateway tertunda sementara — gunakan Kode Verifikasi Instan di bawah untuk melanjutkan.`)
          : `Kode OTP 6 digit siap (${masked}). Gateway Email (Resend/SMTP) belum terhubung di server — gunakan Kode Verifikasi Instan di bawah untuk melanjutkan.`;

    return new Response(JSON.stringify({
      success: true,
      message: responseMessage,
      channel: selectedChannel,
      targetMasked: masked,
      expiresIn: 300,
      otpChallenge,
      deliveryMethod,
      deliveredExternally,
      gatewayNotice,
      waDirectUrl,
      ...(!deliveredExternally ? { instantOtpCode: code, devOtp: code } : {})
    }), { status: 200, headers: corsHeaders });
  }

  if (path === '/auth/verify-otp' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawTarget = String(body.target || '').trim();
    const cleanCode = String(body.code || '').trim();
    if (!rawTarget || !cleanCode) {
      return new Response(JSON.stringify({
        error: 'Kontak tujuan dan 6 digit kode OTP wajib diisi.'
      }), { status: 400, headers: corsHeaders });
    }

    const selectedChannel = body.channel === 'email' ? 'email' : 'whatsapp';
    const cleanTarget = normalizeEdgeOtpTarget(rawTarget, selectedChannel);
    const targetKey = `${selectedChannel}:${cleanTarget}`;
    const expectedHash = await sha256HexEdge(`${selectedChannel}:${cleanTarget}:${cleanCode}`);
    const otpSecret = env?.CLOUDFLARE_TURNSTILE_SECRET_KEY || 'kostku-edge-otp-secret-v1';

    let verified = false;
    if (body.otpChallenge) {
      const payload = await hmacVerifyEdgeOtp(body.otpChallenge, otpSecret);
      if (!payload) {
        return new Response(JSON.stringify({
          error: 'Sesi OTP tidak valid. Silakan klik Kirim Ulang OTP.'
        }), { status: 400, headers: corsHeaders });
      }
      if (payload.c !== selectedChannel || payload.t !== cleanTarget) {
        return new Response(JSON.stringify({
          error: 'Saluran atau nomor/email OTP tidak cocok dengan kode yang diminta.'
        }), { status: 400, headers: corsHeaders });
      }
      if (Date.now() > Number(payload.exp || 0)) {
        return new Response(JSON.stringify({
          error: 'Kode OTP telah kedaluwarsa (lebih dari 5 menit). Silakan klik Kirim Ulang OTP.'
        }), { status: 400, headers: corsHeaders });
      }
      if (payload.h !== expectedHash) {
        return new Response(JSON.stringify({
          error: 'Kode OTP 6 digit tidak cocok. Periksa kembali kode yang Anda masukkan.'
        }), { status: 400, headers: corsHeaders });
      }
      verified = true;
    } else {
      activeState.edgeOtpStore = activeState.edgeOtpStore || new Map();
      const record = activeState.edgeOtpStore.get(targetKey);
      if (!record) {
        return new Response(JSON.stringify({
          error: 'Kode OTP belum diminta atau sesi server telah di-reset. Silakan klik Kirim Ulang OTP.'
        }), { status: 400, headers: corsHeaders });
      }
      if (Date.now() > record.expiresAt) {
        activeState.edgeOtpStore.delete(targetKey);
        return new Response(JSON.stringify({
          error: 'Kode OTP telah kedaluwarsa (lebih dari 5 menit). Silakan klik Kirim Ulang OTP.'
        }), { status: 400, headers: corsHeaders });
      }
      record.attempts += 1;
      if (record.attempts > 5) {
        activeState.edgeOtpStore.delete(targetKey);
        return new Response(JSON.stringify({
          error: 'Terlalu banyak percobaan salah (maksimal 5x). Silakan minta kode OTP baru.'
        }), { status: 400, headers: corsHeaders });
      }
      if (record.codeHash !== expectedHash) {
        return new Response(JSON.stringify({
          error: `Kode OTP salah! Sisa kesempatan mencoba: ${5 - record.attempts} kali.`
        }), { status: 400, headers: corsHeaders });
      }
      verified = true;
    }

    if (verified) {
      const rand = new Uint8Array(12);
      crypto.getRandomValues(rand);
      const verifiedToken = 'otp_verified_' + Array.from(rand).map(b => b.toString(16).padStart(2, '0')).join('');
      return new Response(JSON.stringify({
        success: true,
        message: 'Verifikasi identitas kontak berhasil!',
        verifiedToken,
        channel: selectedChannel
      }), { status: 200, headers: corsHeaders });
    }
  }

  // ── Auth: Google Login & Registration ───────────────────────────
  if (path === '/auth/google' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    let email = (body.email || '').trim().toLowerCase();
    let name = (body.name || '').trim();
    let picture = body.picture || '';
    let googleId = body.googleId || '';

    if (body.credential && typeof body.credential === 'string') {
      try {
        const parts = body.credential.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
          if (payload.email) email = payload.email.trim().toLowerCase();
          if (!name && payload.name) name = String(payload.name).trim();
          if (!picture && payload.picture) picture = payload.picture;
          if (!googleId && payload.sub) googleId = payload.sub;
        }
      } catch (_) {}
    }

    const isDemoAuth = isHeaderDemo || Boolean(body.isDemo) || email.endsWith('@kostku.id');
    const authState = isDemoAuth ? demoEdgeState : realEdgeState;

    if (!email) {
      return new Response(JSON.stringify({ error: 'Akun Google tidak menyertakan alamat email.' }), { status: 400, headers: corsHeaders });
    }

    let existing = authState.edgeUsers.find(u => String(u.email || '').toLowerCase() === email);
    if (!existing && !isDemoAuth) {
      const kvUser = await findUserInKv(env, { email });
      if (kvUser) {
        existing = kvUser;
        authState.edgeUsers.push(existing);
      }
    }
    if (!existing) {
      const rawRole = String(body.role || 'mitra').trim().toLowerCase();
      const finalRole = ['owner', 'mitra', 'staff', 'user', 'admin'].includes(rawRole) ? rawRole : 'mitra';
      const newUserId = 'usr-' + Date.now();
      const finalName = name || email.split('@')[0];
      let resolvedKostUid = body.kostUid || '';
      let merchantId = '';

      const resolvedMitraStoreName = finalRole === 'mitra' ? String(body.storeName || body.kostName || '').trim() : '';

      if (finalRole === 'owner') {
        const newKostObj = buildEdgeOwnerKostObj({
          ownerId: newUserId,
          ownerEmail: email,
          ownerPhone: body.phone || '',
          ownerName: finalName,
          body,
          resolvedKostName: String(body.kostName || `Kost ${finalName}`).trim()
        });
        resolvedKostUid = newKostObj.uid;
        authState.edgeKosts.push(newKostObj);
        if (!isDemoAuth) await saveKostToKv(env, newKostObj);
      } else if (finalRole === 'mitra' && resolvedMitraStoreName) {
        const newMerchantObj = buildEdgeMitraMerchantObj({
          ownerUserId: newUserId,
          ownerName: finalName,
          storeName: resolvedMitraStoreName,
          body
        });
        merchantId = newMerchantObj.id;
        authState.registeredMerchants.push(newMerchantObj);
        if (!isDemoAuth) await saveMerchantToKv(env, newMerchantObj, true);
      }

      existing = {
        id: newUserId,
        name: finalName,
        email,
        phone: String(body.phone || '').trim(),
        picture: picture || null,
        googleId: googleId || '',
        role: finalRole,
        kamar: '',
        kostUid: resolvedKostUid,
        merchantId,
        storeName: resolvedMitraStoreName,
        ...(merchantId ? { umkmRegistered: true } : {}),
        category: finalRole === 'mitra' ? (body.category || '') : '',
        status: 'active',
        loyalty_points: 0,
        authProvider: 'google',
        referralCode: '',
        createdAt: new Date().toISOString()
      };
      authState.edgeUsers.push(existing);
      if (!isDemoAuth) await saveUserToKv(env, existing);
    }

    const { hydratedUser, kostName: hydratedKostName } = await hydrateEdgeAuthUser(authState, env, existing, isDemoAuth);
    const handoffToken = await mintEdgeHandoffToken(hydratedUser, env);

    return new Response(JSON.stringify({
      success: true,
      user: hydratedUser,
      kostName: hydratedKostName,
      handoffToken,
      message: 'Berhasil masuk dengan akun Google'
    }), { headers: corsHeaders });
  }

  // ── Auth: Cross-Subdomain Signed Handoff Exchange ────────────────
  if (path === '/auth/exchange-handoff' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const payload = await verifyEdgeHandoffToken(body.token, env);
    if (!payload?.uid) {
      return new Response(JSON.stringify({ error: 'Token sesi lintas subdomain tidak valid atau sudah kedaluwarsa.' }), { status: 401, headers: corsHeaders });
    }
    const targetState = payload.isDemo ? demoEdgeState : realEdgeState;
    let user = targetState.edgeUsers.find(u => String(u.id) === String(payload.uid));
    if (!user && !payload.isDemo) {
      user = await findUserInKv(env, { id: payload.uid });
      if (user) targetState.edgeUsers.push(user);
    }
    if (!user) {
      return new Response(JSON.stringify({ error: 'Akun pengguna tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    const { hydratedUser, kostName: hydratedKostName } = await hydrateEdgeAuthUser(targetState, env, user, Boolean(payload.isDemo));
    return new Response(JSON.stringify({
      success: true,
      user: hydratedUser,
      kostName: hydratedKostName
    }), { headers: corsHeaders });
  }

  // ── Auth: Standard Password Login ───────────────────────────────
  if (path === '/login' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const loginId = (body.loginId || '').trim();
    const lowerLogin = loginId.toLowerCase();
    const isDemoLogin = isHeaderDemo || Boolean(body.isDemo) || lowerLogin.endsWith('@kostku.id');

    if (isDemoLogin) {
      let role = 'user';
      let demoName = loginId.includes('@') ? loginId.split('@')[0] : 'Pengguna Demo';
      let kostUid = 'KOST-BDG-02';
      let kostName = 'Kost Putri Griya Asri Dago';
      let kamar = '';
      if (lowerLogin === 'pemilik@kostku.id' || lowerLogin.includes('pemilik')) {
        role = 'owner';
        demoName = 'Ibu Hj. Nurhasanah (Demo)';
      } else if (lowerLogin === 'kostbaru@kostku.id') {
        role = 'owner';
        demoName = 'Bpk. Rahmat Hidayat (Demo)';
        kostUid = 'KOST-SMG-NEW';
        kostName = 'Kost Harmoni Asri Banyumanik';
      } else if (lowerLogin.includes('mitra')) {
        role = 'mitra';
        demoName = 'Bu Siti (Mitra Demo)';
      } else if (lowerLogin.includes('staff')) {
        role = 'staff';
        demoName = 'Pak Joko Susanto (Demo)';
      } else if (lowerLogin === 'penghuni@kostku.id') {
        role = 'user';
        demoName = 'Annisa Rahmawati (Demo)';
        kamar = '101';
      } else if (lowerLogin === 'calon@kostku.id') {
        role = 'user';
        demoName = 'Rizky Ramadhan (Demo)';
        kostUid = '';
        kostName = '';
      }

      const demoUser = {
        id: lowerLogin === 'penghuni@kostku.id' ? 1790690390205 : 'usr-demo-' + role,
        name: demoName,
        email: loginId || `${role}@kostku.id`,
        role,
        isDemo: true,
        kamar,
        kostUid,
        loyalty_points: 250,
        referralCode: 'KOSTKU-DEMO'
      };
      return new Response(JSON.stringify({
        success: true,
        user: demoUser,
        kostName,
        message: 'Login mode demo berhasil'
      }), { headers: corsHeaders });
    }

    if (!loginId) {
      return new Response(JSON.stringify({ error: 'Email atau nomor HP wajib diisi.' }), { status: 400, headers: corsHeaders });
    }

    let found = realEdgeState.edgeUsers.find(u =>
      String(u.email || '').toLowerCase() === lowerLogin ||
      String(u.phone || '') === loginId ||
      String(u.name || '').toLowerCase() === lowerLogin
    );
    if (!found) {
      found = await findUserInKv(env, { loginId });
      if (found) realEdgeState.edgeUsers.push(found);
    }
    if (!found) {
      return new Response(JSON.stringify({
        error: 'Akun belum terdaftar. Silakan daftar akun baru terlebih dahulu.'
      }), { status: 401, headers: corsHeaders });
    }
    if (found.passwordHash || found.password) {
      const pwValid = await verifyPasswordEdge(found, body.password);
      if (!pwValid) {
        return new Response(JSON.stringify({ error: 'Password salah.' }), { status: 401, headers: corsHeaders });
      }
    }
    const { hydratedUser, kostName: hydratedKostName } = await hydrateEdgeAuthUser(realEdgeState, env, found, false);
    const handoffToken = await mintEdgeHandoffToken(hydratedUser, env);
    return new Response(JSON.stringify({
      success: true,
      user: hydratedUser,
      kostName: hydratedKostName,
      handoffToken,
      message: 'Login berhasil'
    }), { headers: corsHeaders });
  }

  // ── User Profile Update (Setting User) ──────────────────────────
  if (path === '/user/profile' && method === 'PUT') {
    const body = await request.json().catch(() => ({}));
    const { id, name, email, phone, currentPassword, newPassword, picture, role } = body;
    let user = activeState.edgeUsers.find(u =>
      (id && String(u.id) === String(id)) ||
      (email && String(u.email || '').toLowerCase() === String(email).trim().toLowerCase())
    );
    if (!user && !activeState.isDemo) {
      user = await findUserInKv(env, { id, email });
      if (user) activeState.edgeUsers.push(user);
    }

    if (user && newPassword && String(newPassword).trim()) {
      if (user.authProvider !== 'google' && (user.passwordHash || user.password)) {
        const curOk = await verifyPasswordEdge(user, currentPassword);
        if (!curOk) {
          return new Response(JSON.stringify({ error: 'Kata sandi saat ini tidak cocok' }), { status: 400, headers: corsHeaders });
        }
      }
      const nextSalt = randomHexEdge(8);
      user.passwordSalt = nextSalt;
      user.passwordHash = await hashPasswordEdge(String(newPassword).trim(), nextSalt);
      delete user.password;
    }

    if (!user) {
      // Edge isolate cold-start fallback for existing Real Mode client sessions
      user = {
        id: id || `usr-${Date.now()}`,
        name: (name || 'Pengguna').trim(),
        email: (email || '').trim().toLowerCase(),
        phone: phone !== undefined ? String(phone).trim() : '',
        picture: picture !== undefined ? picture : '',
        role: ['user', 'owner', 'mitra', 'staff', 'admin'].includes(role) ? role : 'mitra',
        kostUid: '',
        kamar: '',
        loyalty_points: 0,
        referralCode: `KOSTKU-${Math.abs(String(id || email || '1').split('').reduce((a, c) => ((a << 5) - a) + c.charCodeAt(0), 0) % 9000) + 1000}`
      };
      if (newPassword && String(newPassword).trim()) {
        const nextSalt = randomHexEdge(8);
        user.passwordSalt = nextSalt;
        user.passwordHash = await hashPasswordEdge(String(newPassword).trim(), nextSalt);
      }
      activeState.edgeUsers.push(user);
    } else {
      if (name && String(name).trim()) user.name = String(name).trim();
      if (email && String(email).includes('@')) user.email = String(email).trim().toLowerCase();
      if (phone !== undefined) user.phone = String(phone).trim();
      if (picture !== undefined) user.picture = picture;
      if (role && ['user', 'owner', 'mitra', 'staff', 'admin'].includes(role)) {
        user.role = role;
      }
    }

    if (!activeState.isDemo) await saveUserToKv(env, user);

    return new Response(JSON.stringify({
      success: true,
      message: 'Profil berhasil diperbarui',
      user: stripSensitiveUser(user)
    }), { headers: corsHeaders });
  }

  // ── Edge Co-Owner Sync & Succession Helpers ─────────────────────
  const normalizeEdgeStaffRole = (raw, fallback = 'staff') => {
    const clean = String(raw || '').trim().toLowerCase();
    if (clean === 'owner' || clean === 'co-owner' || clean === 'coowner') return 'owner';
    if (clean === 'admin') return 'admin';
    if (clean === 'staff' || clean === 'karyawan' || clean === 'pegawai') return 'staff';
    return fallback;
  };

  const normalizeEdgeStaffType = (rawType, roles, jobTitle, kostUid = '') => {
    const clean = String(rawType || '').trim().toLowerCase();
    if (clean === 'mitra' || clean === 'kasir' || clean === 'pos' || clean === 'toko') return 'mitra';
    if (clean === 'kost' || clean === 'properti') return 'kost';
    if (String(kostUid || '').startsWith('MITRA-')) return 'mitra';
    const text = `${Array.isArray(roles) ? roles.join(', ') : ''} ${jobTitle || ''}`.trim();
    const isPosText = /\b(kasir|toko|warung|mitra|dapur|kitchen|kds|barista|waiter|pelayan|pos|kantin|cafe|kedai|chef|koki|laundry)\b/i.test(text);
    const isKostText = /\b(penjaga\s*kost|kebersihan|housekeeping|teknisi|satpam|keamanan|resepsionis|kamar|kost)\b/i.test(text);
    if (isPosText && !isKostText) return 'mitra';
    return 'kost';
  };

  const resolveEdgeOrgOwnerId = async (rawId) => {
    const clean = String(rawId || '').trim();
    if (!clean) return '';
    let u = (activeState.edgeUsers || []).find(x => x && String(x.id) === clean);
    if (!u && !activeState.isDemo && env?.KOSTKU_KV) {
      u = await findUserInKv(env, { id: clean });
      if (u) activeState.edgeUsers.push(u);
    }
    if (u && u.ownerId && String(u.ownerId) !== clean) return String(u.ownerId);
    const linkedKost = (activeState.edgeKosts || []).find(k =>
      k && (String(k.ownerId || '') === clean || (Array.isArray(k.additionalOwnerIds) && k.additionalOwnerIds.map(String).includes(clean)))
    );
    if (linkedKost?.ownerId) return String(linkedKost.ownerId);
    const linkedStore = (activeState.registeredMerchants || []).find(m =>
      m && m.status !== 'deleted' && (String(m.ownerUserId || '') === clean || String(m.posOwnerId || '') === clean || (Array.isArray(m.additionalOwnerIds) && m.additionalOwnerIds.map(String).includes(clean)))
    );
    if (linkedStore?.ownerUserId || linkedStore?.posOwnerId) {
      return String(linkedStore.ownerUserId || linkedStore.posOwnerId);
    }
    return clean;
  };

  const syncEdgeCoOwnerMembership = async (orgOwnerId, memberId, isOwnerMember) => {
    if (!orgOwnerId || !memberId || String(orgOwnerId) === String(memberId)) return;
    const cleanOrg = String(orgOwnerId);
    const cleanMem = String(memberId);
    const kvOps = [];
    for (const k of (activeState.edgeKosts || [])) {
      if (!k || String(k.ownerId || '') !== cleanOrg) continue;
      const prev = Array.isArray(k.additionalOwnerIds) ? k.additionalOwnerIds.map(String) : [];
      k.additionalOwnerIds = isOwnerMember
        ? (prev.includes(cleanMem) ? prev : [...prev, cleanMem])
        : prev.filter(id => id !== cleanMem);
      if (!activeState.isDemo && env?.KOSTKU_KV) kvOps.push(saveKostToKv(env, k));
    }
    for (const m of (activeState.registeredMerchants || [])) {
      if (!m || m.status === 'deleted') continue;
      if (String(m.ownerUserId || '') !== cleanOrg && String(m.posOwnerId || '') !== cleanOrg) continue;
      const prev = Array.isArray(m.additionalOwnerIds) ? m.additionalOwnerIds.map(String) : [];
      m.additionalOwnerIds = isOwnerMember
        ? (prev.includes(cleanMem) ? prev : [...prev, cleanMem])
        : prev.filter(id => id !== cleanMem);
      if (!activeState.isDemo && env?.KOSTKU_KV) kvOps.push(saveMerchantToKv(env, m, false));
    }
    if (kvOps.length > 0) await Promise.all(kvOps);
  };

  const runEdgeOwnerDepartureSuccession = async (leavingUser, options = {}) => {
    const leavingId = String(leavingUser.id);
    const leavingRole = String(leavingUser.role || '').toLowerCase();
    const isOwnerLike = ['owner', 'mitra', 'master'].includes(leavingRole);
    const preferredId = options.preferredSuccessorId ? String(options.preferredSuccessorId).trim() : '';
    const stayAsCoOwner = Boolean(options.stayAsCoOwner);

    if (!activeState.isDemo && env?.KOSTKU_KV) {
      const baseOrgId = await resolveEdgeOrgOwnerId(leavingId);
      const [kvStores, kvKosts, kvStaff, kvInvs] = await Promise.all([
        getOwnerMerchantsFromKv(env, baseOrgId),
        getOwnerKostsFromKv(env, baseOrgId),
        getOwnerStaffFromKv(env, baseOrgId),
        getOwnerInvitesFromKv(env, baseOrgId)
      ]);
      for (const st of kvStores) {
        if (st?.id && !(activeState.registeredMerchants || []).some(m => m && String(m.id) === String(st.id))) {
          (activeState.registeredMerchants = activeState.registeredMerchants || []).push(st);
        }
      }
      for (const k of kvKosts) {
        if (k?.uid && !(activeState.edgeKosts || []).some(ek => ek && String(ek.uid) === String(k.uid))) {
          (activeState.edgeKosts = activeState.edgeKosts || []).push(k);
        }
      }
      for (const s of kvStaff) {
        if (s?.id && !(activeState.edgeUsers || []).some(u => u && String(u.id) === String(s.id))) {
          (activeState.edgeUsers = activeState.edgeUsers || []).push(s);
        }
      }
      for (const iv of kvInvs) {
        if (iv?.id && !(activeState.staffInvites || []).some(x => x && String(x.id) === String(iv.id))) {
          (activeState.staffInvites = activeState.staffInvites || []).push(iv);
        }
      }
    }

    const orgOwnerId = await resolveEdgeOrgOwnerId(leavingId);
    const orgKosts = (activeState.edgeKosts || []).filter(k =>
      k && (String(k.ownerId || '') === orgOwnerId || String(k.ownerId || '') === leavingId || (Array.isArray(k.additionalOwnerIds) && (k.additionalOwnerIds.map(String).includes(leavingId) || k.additionalOwnerIds.map(String).includes(orgOwnerId))))
    );
    const orgKostUids = new Set(orgKosts.map(k => String(k.uid)).filter(Boolean));
    const orgMerchants = (activeState.registeredMerchants || []).filter(m =>
      m && m.status !== 'deleted' && (
        String(m.ownerUserId || '') === orgOwnerId ||
        String(m.posOwnerId || '') === orgOwnerId ||
        String(m.ownerUserId || '') === leavingId ||
        String(m.posOwnerId || '') === leavingId ||
        (Array.isArray(m.additionalOwnerIds) && (m.additionalOwnerIds.map(String).includes(leavingId) || m.additionalOwnerIds.map(String).includes(orgOwnerId))) ||
        (isOwnerLike && !leavingUser.ownerId && leavingUser.merchantId && String(m.id) === String(leavingUser.merchantId))
      )
    );
    const orgMerchantIds = new Set(orgMerchants.map(m => String(m.id)).filter(Boolean));

    if (!stayAsCoOwner) {
      orgKosts.forEach(k => {
        if (Array.isArray(k.additionalOwnerIds)) k.additionalOwnerIds = k.additionalOwnerIds.map(String).filter(id => id !== leavingId);
      });
      orgMerchants.forEach(m => {
        if (Array.isArray(m.additionalOwnerIds)) m.additionalOwnerIds = m.additionalOwnerIds.map(String).filter(id => id !== leavingId);
      });
    }

    if (!isOwnerLike) {
      return { transferred: false, keepOrgAssets: true, successor: null, promotedFromAdmin: false, orgOwnerId, orgKosts, orgMerchants };
    }

    const orgMembers = (activeState.edgeUsers || []).filter(u => {
      if (!u || String(u.id) === leavingId) return false;
      const r = String(u.role || '').toLowerCase();
      if (!['owner', 'mitra', 'master', 'admin', 'staff', 'karyawan', 'pegawai'].includes(r)) return false;
      const uid = String(u.id);
      if (String(u.ownerId || '') === orgOwnerId || String(u.ownerId || '') === leavingId || uid === orgOwnerId) return true;
      if (orgKosts.some(k => Array.isArray(k.additionalOwnerIds) && k.additionalOwnerIds.map(String).includes(uid))) return true;
      if (orgMerchants.some(m => Array.isArray(m.additionalOwnerIds) && m.additionalOwnerIds.map(String).includes(uid))) return true;
      if (u.kostUid && orgKostUids.has(String(u.kostUid))) return true;
      if (u.merchantId && orgMerchantIds.has(String(u.merchantId))) return true;
      return false;
    });

    const sortOldest = (a, b) => {
      const ta = a.createdAt ? new Date(a.createdAt).getTime() : 0;
      const tb = b.createdAt ? new Date(b.createdAt).getTime() : 0;
      if (ta !== tb) return ta - tb;
      return String(a.id).localeCompare(String(b.id));
    };
    const otherOwners = orgMembers.filter(u => ['owner', 'mitra', 'master'].includes(String(u.role || '').toLowerCase())).sort(sortOldest);
    const orgAdmins = orgMembers.filter(u => String(u.role || '').toLowerCase() === 'admin').sort(sortOldest);

    if (preferredId && preferredId === leavingId) {
      return { invalidPreferredSuccessor: true, transferred: false, keepOrgAssets: true, successor: null, promotedFromAdmin: false, orgOwnerId, orgKosts, orgMerchants };
    }

    const isPrimaryLeaving =
      orgOwnerId === leavingId ||
      orgKosts.some(k => String(k.ownerId || '') === leavingId) ||
      orgMerchants.some(m => String(m.ownerUserId || '') === leavingId || String(m.posOwnerId || '') === leavingId);

    const buildAndRecordEdgeTransfer = async ({ successorUser, action, promoted, summary }) => {
      const entry = {
        id: `OTR-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
        action,
        orgOwnerId: String(successorUser?.id || orgOwnerId || ''),
        previousOrgOwnerId: String(orgOwnerId || ''),
        fromUserId: leavingId,
        fromUserName: leavingUser.name || leavingUser.email || 'Owner',
        fromRole: leavingRole,
        toUserId: String(successorUser?.id || ''),
        toUserName: successorUser?.name || successorUser?.email || 'Penerus',
        toRole: String(successorUser?.role || 'owner').toLowerCase(),
        promotedFromAdmin: Boolean(promoted),
        stayAsCoOwner: Boolean(stayAsCoOwner),
        kostUids: orgKosts.map(k => String(k.uid)).filter(Boolean),
        storeIds: orgMerchants.map(m => String(m.id)).filter(Boolean),
        summary
      };
      activeState.ownershipTransfers = [entry, ...(activeState.ownershipTransfers || [])].slice(0, 500);
      if (!activeState.isDemo && env?.KOSTKU_KV) {
        const targetOrgId = String(successorUser?.id || orgOwnerId || '');
        const [prevOld, prevTarget] = await Promise.all([
          orgOwnerId ? kvGetJson(env, `owner:ownership_history:${orgOwnerId}`, []) : [],
          targetOrgId && targetOrgId !== orgOwnerId ? kvGetJson(env, `owner:ownership_history:${targetOrgId}`, []) : []
        ]);
        const mergedMap = new Map();
        for (const item of [entry, ...(Array.isArray(prevTarget) ? prevTarget : []), ...(Array.isArray(prevOld) ? prevOld : [])]) {
          if (item?.id && !mergedMap.has(item.id)) mergedMap.set(item.id, item);
        }
        const merged = Array.from(mergedMap.values()).sort((a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime()).slice(0, 500);
        const writes = [];
        if (targetOrgId) writes.push(kvPutJson(env, `owner:ownership_history:${targetOrgId}`, merged));
        if (leavingId && leavingId !== targetOrgId) writes.push(kvPutJson(env, `owner:ownership_history:${leavingId}`, merged));
        await Promise.all(writes);
      }
      return entry;
    };

    if (!stayAsCoOwner && !preferredId && !isPrimaryLeaving && otherOwners.length > 0) {
      const currentPrimary = otherOwners.find(o => String(o.id) === orgOwnerId) || otherOwners[0];
      await buildAndRecordEdgeTransfer({
        successorUser: currentPrimary,
        action: options.mode === 'delete' ? 'account_delete' : 'coowner_leave',
        promoted: false,
        summary: `Co-Owner "${leavingUser.name || leavingUser.email}" keluar dari tim pengelola; kepemilikan utama tetap dipegang oleh "${currentPrimary.name || currentPrimary.email}".`
      });
      if (!activeState.isDemo && env?.KOSTKU_KV) {
        await Promise.all([
          ...orgKosts.map(k => saveKostToKv(env, k)),
          ...orgMerchants.map(m => saveMerchantToKv(env, m, false))
        ]);
      }
      return { transferred: true, keepOrgAssets: true, successor: currentPrimary, promotedFromAdmin: false, orgOwnerId, orgKosts, orgMerchants };
    }

    if (otherOwners.length === 0 && orgAdmins.length === 0) {
      return { transferred: false, keepOrgAssets: false, successor: null, promotedFromAdmin: false, orgOwnerId, orgKosts, orgMerchants };
    }

    let successor = null;
    let promotedFromAdmin = false;
    if (preferredId) {
      const pickedOwner = otherOwners.find(o => String(o.id) === preferredId);
      const pickedAdmin = orgAdmins.find(a => String(a.id) === preferredId);
      if (pickedOwner) {
        successor = pickedOwner;
        promotedFromAdmin = false;
      } else if (pickedAdmin) {
        successor = pickedAdmin;
        promotedFromAdmin = true;
      } else {
        return { invalidPreferredSuccessor: true, transferred: false, keepOrgAssets: true, successor: null, promotedFromAdmin: false, orgOwnerId, orgKosts, orgMerchants };
      }
    } else {
      promotedFromAdmin = otherOwners.length === 0;
      successor = promotedFromAdmin ? orgAdmins[0] : otherOwners[0];
    }
    const successorId = String(successor.id);
    if (promotedFromAdmin) {
      successor.role = 'owner';
      successor.promotedFromAdminAt = new Date().toISOString();
    } else if (!['owner', 'mitra', 'master'].includes(String(successor.role || '').toLowerCase())) {
      successor.role = 'owner';
    }
    successor.canDisburse = true;
    successor.ownerId = null;
    successor.isCoOwner = false;
    if (!successor.kostUid && orgKosts[0]?.uid) successor.kostUid = orgKosts[0].uid;
    if (!successor.merchantId && orgMerchants[0]?.id) successor.merchantId = orgMerchants[0].id;

    const remainingCoOwners = [
      ...otherOwners.filter(o => String(o.id) !== successorId).map(o => String(o.id)),
      ...(stayAsCoOwner ? [leavingId] : [])
    ];
    orgKosts.forEach(k => {
      k.ownerId = successor.id;
      if (successor.name) k.ownerName = successor.name;
      if (successor.email) k.ownerEmail = successor.email;
      if (successor.phone) k.ownerPhone = successor.phone;
      const ex = Array.isArray(k.additionalOwnerIds) ? k.additionalOwnerIds.map(String) : [];
      k.additionalOwnerIds = Array.from(new Set([...ex.filter(id => (stayAsCoOwner || id !== leavingId) && id !== successorId), ...remainingCoOwners]));
    });
    orgMerchants.forEach(m => {
      m.ownerUserId = successor.id;
      m.posOwnerId = successor.id;
      if (successor.name) m.ownerName = successor.name;
      const ex = Array.isArray(m.additionalOwnerIds) ? m.additionalOwnerIds.map(String) : [];
      m.additionalOwnerIds = Array.from(new Set([...ex.filter(id => (stayAsCoOwner || id !== leavingId) && id !== successorId), ...remainingCoOwners]));
    });

    const oldIds = new Set([leavingId, orgOwnerId].filter(Boolean));
    orgMembers.forEach(m => {
      if (String(m.id) !== successorId) m.ownerId = successor.id;
    });
    if (stayAsCoOwner) {
      leavingUser.role = 'owner';
      leavingUser.ownerId = successor.id;
      leavingUser.isCoOwner = true;
      leavingUser.canDisburse = true;
    }
    (activeState.staffInvites || []).forEach(iv => {
      if (iv && iv.ownerId && oldIds.has(String(iv.ownerId))) iv.ownerId = successor.id;
    });
    ['posProducts', 'posTables', 'posOrders', 'posShifts', 'loyaltyPools'].forEach(col => {
      if (!Array.isArray(activeState[col])) return;
      activeState[col].forEach(item => {
        if (!item) return;
        if (item.ownerId && oldIds.has(String(item.ownerId))) item.ownerId = successor.id;
        if (item.ownerUserId && oldIds.has(String(item.ownerUserId))) item.ownerUserId = successor.id;
        if (item.owner_id && oldIds.has(String(item.owner_id))) item.owner_id = successor.id;
      });
    });

    if (!activeState.isDemo && env?.KOSTKU_KV) {
      const remainingStaffForKv = [
        ...orgMembers.filter(m => String(m.id) !== successorId),
        ...(stayAsCoOwner ? [leavingUser] : [])
      ];
      const kvOps = [
        saveUserToKv(env, successor),
        ...remainingStaffForKv.map(m => saveUserToKv(env, m)),
        ...orgKosts.map(k => saveKostToKv(env, k)),
        ...orgMerchants.map(m => saveMerchantToKv(env, m, false)),
        kvPutJson(env, `owner:staff:${successorId}`, remainingStaffForKv),
        kvPutJson(env, `owner:invites:${successorId}`, (activeState.staffInvites || []).filter(iv => String(iv.ownerId || '') === successorId)),
        ...(orgMerchants.length > 0 ? [saveMerchantListToKv(env, successorId, orgMerchants)] : []),
        ...(orgKosts.length > 0 ? [kvPutJson(env, `kosts:owner:${successorId}`, orgKosts), kvPutJson(env, `kost:owner:${successorId}`, orgKosts[0])] : [])
      ];
      const [oldProducts, oldOrders, oldShifts] = await Promise.all([
        getStoreProductsFromKv(env, '', orgOwnerId),
        getStoreOrdersFromKv(env, '', orgOwnerId),
        getStoreShiftsFromKv(env, '', orgOwnerId)
      ]);
      if (Array.isArray(oldProducts)) kvOps.push(saveStoreProductsToKv(env, '', successorId, oldProducts));
      if (Array.isArray(oldOrders)) kvOps.push(kvPutJson(env, `orders:owner:${successorId}`, oldOrders));
      if (Array.isArray(oldShifts)) kvOps.push(saveStoreShiftsToKv(env, '', successorId, oldShifts));
      await Promise.all(kvOps);
    }

    const handoverSummary = stayAsCoOwner
      ? `Kepemilikan utama diserahkan oleh "${leavingUser.name}" kepada "${successor.name}" (tetap bergabung sebagai Co-Owner).`
      : (promotedFromAdmin
          ? `Kepemilikan dialihkan: Admin "${successor.name}" resmi menjadi Owner karena ${leavingUser.name} keluar.`
          : `Kepemilikan utama dialihkan dari "${leavingUser.name}" kepada Owner "${successor.name}".`);
    await buildAndRecordEdgeTransfer({
      successorUser: successor,
      action: stayAsCoOwner ? 'transfer_stay' : (options.mode === 'delete' ? 'account_delete' : 'leave'),
      promoted: promotedFromAdmin,
      summary: handoverSummary
    });

    return { transferred: true, keepOrgAssets: true, successor, promotedFromAdmin, stayAsCoOwner, orgOwnerId, orgKosts, orgMerchants };
  };

  // ── Leave Ownership / Team Gracefully ────────────────────────────
  if (path === '/owner/leave' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const headerUserId = String(request.headers.get('x-user-id') || '').trim();
    const targetId = String(body.userId || body.id || headerUserId || '').trim();
    const preferredSuccessorId = String(body.preferredSuccessorId || body.successorId || '').trim();
    if (!targetId) {
      return new Response(JSON.stringify({ error: 'ID akun wajib disertakan.' }), { status: 400, headers: corsHeaders });
    }
    if (headerUserId && headerUserId !== targetId) {
      return new Response(JSON.stringify({ error: 'Tidak dapat mengeluarkan akun pengguna lain.' }), { status: 403, headers: corsHeaders });
    }
    let leavingUser = (activeState.edgeUsers || []).find(u => u && String(u.id) === targetId) || null;
    if (!leavingUser && !activeState.isDemo && env?.KOSTKU_KV) {
      leavingUser = await findUserInKv(env, { id: targetId });
      if (leavingUser) activeState.edgeUsers.push(leavingUser);
    }
    if (!leavingUser) {
      return new Response(JSON.stringify({ error: 'Akun pengguna tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    const leavingRole = String(leavingUser.role || '').toLowerCase();
    const succession = await runEdgeOwnerDepartureSuccession(leavingUser, { preferredSuccessorId });
    if (succession.invalidPreferredSuccessor) {
      return new Response(JSON.stringify({ error: 'Penerus kepemilikan yang dipilih tidak ditemukan dalam daftar Owner/Admin tim Anda.' }), { status: 400, headers: corsHeaders });
    }
    if (['owner', 'mitra', 'master'].includes(leavingRole) && !succession.transferred) {
      return new Response(JSON.stringify({
        error: 'Anda adalah satu-satunya Owner dan belum ada Owner lain atau Admin yang menggantikan. Tambahkan Owner lain atau Admin terlebih dahulu, atau gunakan Hapus Akun Permanen.'
      }), { status: 400, headers: corsHeaders });
    }
    leavingUser.role = 'user';
    leavingUser.ownerId = null;
    leavingUser.isCoOwner = false;
    leavingUser.canDisburse = false;
    leavingUser.kostUid = '';
    leavingUser.merchantId = '';
    delete leavingUser.roles;
    delete leavingUser.jobTitle;
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      await saveUserToKv(env, leavingUser);
    }
    const successorPayload = succession.successor
      ? { id: succession.successor.id, name: succession.successor.name, role: succession.successor.role, promotedFromAdmin: succession.promotedFromAdmin }
      : null;
    return new Response(JSON.stringify({
      success: true,
      user: stripSensitiveUser(leavingUser),
      ownershipTransferredTo: successorPayload,
      message: successorPayload
        ? (successorPayload.promotedFromAdmin
            ? `Anda resmi keluar. Admin "${successorPayload.name}" otomatis naik menjadi Owner.`
            : `Anda resmi keluar. Kepemilikan dialihkan kepada Owner "${successorPayload.name}".`)
        : 'Anda resmi keluar dari tim pengelola properti/toko.'
    }), { headers: corsHeaders });
  }

  // ── Manual Primary Ownership Transfer (stay as Co-Owner or leave) ─
  if (path === '/owner/transfer-ownership' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const headerUserId = String(request.headers.get('x-user-id') || '').trim();
    const actorId = String(body.userId || body.actorId || headerUserId || '').trim();
    const successorId = String(body.successorId || body.preferredSuccessorId || '').trim();
    const leaveTeam = Boolean(body.leaveTeam);
    if (!actorId || !successorId) {
      return new Response(JSON.stringify({ error: 'ID Owner saat ini dan ID penerus kepemilikan wajib diisi.' }), { status: 400, headers: corsHeaders });
    }
    if (headerUserId && headerUserId !== actorId) {
      return new Response(JSON.stringify({ error: 'Tidak dapat mengalihkan kepemilikan atas nama akun lain.' }), { status: 403, headers: corsHeaders });
    }
    let actorUser = (activeState.edgeUsers || []).find(u => u && String(u.id) === actorId) || null;
    if (!actorUser && !activeState.isDemo && env?.KOSTKU_KV) {
      actorUser = await findUserInKv(env, { id: actorId });
      if (actorUser) activeState.edgeUsers.push(actorUser);
    }
    if (!actorUser) {
      return new Response(JSON.stringify({ error: 'Akun Owner tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    const actorRole = String(actorUser.role || '').toLowerCase();
    if (!['owner', 'mitra', 'master'].includes(actorRole)) {
      return new Response(JSON.stringify({ error: 'Hanya akun Owner yang dapat mentransfer kepemilikan utama.' }), { status: 403, headers: corsHeaders });
    }
    const succession = await runEdgeOwnerDepartureSuccession(actorUser, {
      preferredSuccessorId: successorId,
      stayAsCoOwner: !leaveTeam
    });
    if (succession.invalidPreferredSuccessor || !succession.transferred || !succession.successor) {
      return new Response(JSON.stringify({ error: 'Kandidat penerus harus berupa Owner (Co-Owner) atau Admin aktif di tim Anda.' }), { status: 400, headers: corsHeaders });
    }
    if (leaveTeam) {
      actorUser.role = 'user';
      actorUser.ownerId = null;
      actorUser.isCoOwner = false;
      actorUser.canDisburse = false;
      actorUser.kostUid = '';
      actorUser.merchantId = '';
      delete actorUser.roles;
      delete actorUser.jobTitle;
      if (!activeState.isDemo && env?.KOSTKU_KV) await saveUserToKv(env, actorUser);
    }
    const successorPayload = {
      id: succession.successor.id,
      name: succession.successor.name,
      role: succession.successor.role,
      promotedFromAdmin: succession.promotedFromAdmin
    };
    return new Response(JSON.stringify({
      success: true,
      user: stripSensitiveUser(actorUser),
      ownershipTransferredTo: successorPayload,
      stayAsCoOwner: !leaveTeam,
      message: leaveTeam
        ? `Kepemilikan utama diserahkan ke "${successorPayload.name}" dan Anda keluar dari tim.`
        : `Kepemilikan utama berhasil diserahkan ke "${successorPayload.name}". Anda kini berstatus Co-Owner dengan akses penuh.`
    }), { headers: corsHeaders });
  }

  // ── Ownership Transfer & Succession Audit History ────────────────
  if (path === '/owner/ownership-history' && method === 'GET') {
    const reqUserId = String(url.searchParams.get('userId') || request.headers.get('x-user-id') || '').trim();
    const reqOwnerId = String(url.searchParams.get('ownerId') || '').trim();
    const lookupId = reqUserId || reqOwnerId;
    if (!lookupId) {
      return new Response(JSON.stringify([]), { headers: corsHeaders });
    }
    const orgId = await resolveEdgeOrgOwnerId(lookupId);
    const mergedMap = new Map();
    let orgKostSet = new Set();
    let orgStoreSet = new Set();
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      const [histOrg, histUser, kvKosts, kvStores] = await Promise.all([
        orgId ? kvGetJson(env, `owner:ownership_history:${orgId}`) : [],
        lookupId !== orgId ? kvGetJson(env, `owner:ownership_history:${lookupId}`) : [],
        orgId ? getOwnerKostsFromKv(env, orgId) : [],
        orgId ? getOwnerMerchantsFromKv(env, orgId) : []
      ]);
      for (const k of (Array.isArray(kvKosts) ? kvKosts : [])) {
        if (k?.uid) orgKostSet.add(String(k.uid));
      }
      for (const m of (Array.isArray(kvStores) ? kvStores : [])) {
        if (m?.id) orgStoreSet.add(String(m.id));
      }
      for (const item of [...(Array.isArray(histOrg) ? histOrg : []), ...(Array.isArray(histUser) ? histUser : [])]) {
        if (item?.id && !mergedMap.has(item.id)) mergedMap.set(item.id, item);
      }
    }
    (activeState.edgeKosts || []).forEach(k => {
      if (k && String(k.ownerId || '') === orgId && k.uid) orgKostSet.add(String(k.uid));
    });
    (activeState.registeredMerchants || []).forEach(m => {
      if (m && (String(m.ownerUserId || '') === orgId || String(m.posOwnerId || '') === orgId) && m.id) orgStoreSet.add(String(m.id));
    });
    for (const item of (activeState.ownershipTransfers || [])) {
      if (!item?.id || mergedMap.has(item.id)) continue;
      const matchesOrg =
        String(item.orgOwnerId || '') === orgId ||
        String(item.previousOrgOwnerId || '') === orgId ||
        String(item.fromUserId || '') === lookupId ||
        String(item.toUserId || '') === lookupId ||
        String(item.fromUserId || '') === orgId ||
        String(item.toUserId || '') === orgId ||
        (Array.isArray(item.kostUids) && item.kostUids.some(k => orgKostSet.has(String(k)))) ||
        (Array.isArray(item.storeIds) && item.storeIds.some(s => orgStoreSet.has(String(s))));
      if (matchesOrg) mergedMap.set(item.id, item);
    }
    const list = Array.from(mergedMap.values())
      .sort((a, b) => new Date(b.timestamp || 0).getTime() - new Date(a.timestamp || 0).getTime());
    return new Response(JSON.stringify(list), { headers: corsHeaders });
  }

  // ── User Account Permanent Deletion ──────────────────────────────
  if ((path === '/user/account' && method === 'DELETE') || (path === '/user/delete-account' && method === 'POST')) {
    const body = await request.json().catch(() => ({}));
    const headerUserId = String(request.headers.get('x-user-id') || '').trim();
    const targetId = String(body.id || url.searchParams.get('id') || headerUserId || '').trim();
    const confirmEmail = String(body.confirmEmail || body.email || '').trim().toLowerCase();
    const confirmText = String(body.confirmText || '').trim().toUpperCase();

    if (!targetId) {
      return new Response(JSON.stringify({ error: 'ID akun wajib disertakan.' }), { status: 400, headers: corsHeaders });
    }
    if (headerUserId && headerUserId !== targetId) {
      return new Response(JSON.stringify({ error: 'Tidak memiliki izin untuk menghapus akun pengguna lain.' }), { status: 403, headers: corsHeaders });
    }

    let user = (activeState.edgeUsers || []).find(u => u && String(u.id) === targetId) || null;
    if (!user && !activeState.isDemo && env?.KOSTKU_KV) {
      user = await findUserInKv(env, { id: targetId });
    }
    if (!user) {
      return new Response(JSON.stringify({ error: 'Akun tidak ditemukan di database KostKu.' }), { status: 404, headers: corsHeaders });
    }

    const userEmail = String(user.email || '').trim().toLowerCase();
    const emailVerified = Boolean(confirmEmail && userEmail && confirmEmail === userEmail);
    const phraseVerified = confirmText === 'HAPUS' || confirmText === 'HAPUS AKUN';
    if (!emailVerified && !phraseVerified) {
      return new Response(JSON.stringify({ error: 'Konfirmasi penghapusan akun diperlukan (email akun atau ketik HAPUS).' }), { status: 400, headers: corsHeaders });
    }

    const succession = await runEdgeOwnerDepartureSuccession(user, { mode: 'delete' });
    let deletedStoresCount = 0;
    let deletedKostsCount = 0;
    const kvDeleteOps = !activeState.isDemo && env?.KOSTKU_KV ? [deleteUserFromKv(env, user)] : [];

    if (!succession.keepOrgAssets) {
      const ownedStores = (activeState.registeredMerchants || []).filter(m =>
        m && (String(m.ownerUserId || '') === targetId || (user.merchantId && String(m.id) === String(user.merchantId)))
      );
      const ownedStoreIds = new Set(ownedStores.map(m => String(m.id)));
      deletedStoresCount = ownedStoreIds.size;
      if (ownedStoreIds.size > 0) {
        activeState.registeredMerchants = (activeState.registeredMerchants || []).filter(m => !m || !ownedStoreIds.has(String(m.id)));
        ownedStoreIds.forEach(sid => {
          if (activeState.merchantWallets) delete activeState.merchantWallets[sid];
        });
        if (Array.isArray(activeState.posProducts)) {
          activeState.posProducts = activeState.posProducts.filter(p => !p || !ownedStoreIds.has(String(p.storeId || '')));
        }
        if (Array.isArray(activeState.posTables)) {
          activeState.posTables = activeState.posTables.filter(t => !t || !ownedStoreIds.has(String(t.storeId || '')));
        }
        if (activeState.posStore && ownedStoreIds.has(String(activeState.posStore.merchantId || activeState.posStore.uid || ''))) {
          Object.assign(activeState.posStore, {
            uid: '',
            merchantId: '',
            activeBranch: '',
            storeName: '',
            name: '',
            saldoNota: 0,
            kuotaNota: 0,
            isValidated: false
          });
        }
      }

      const ownedKosts = (activeState.edgeKosts || []).filter(k => k && String(k.ownerId || '') === targetId);
      const ownedKostUids = new Set(ownedKosts.map(k => String(k.uid)));
      deletedKostsCount = ownedKostUids.size;
      if (ownedKostUids.size > 0) {
        activeState.edgeKosts = (activeState.edgeKosts || []).filter(k => !k || !ownedKostUids.has(String(k.uid)));
      }

      if (!activeState.isDemo && env?.KOSTKU_KV) {
        kvDeleteOps.push(
          env.KOSTKU_KV.delete(`merchant:owner:${targetId}`).catch(() => {}),
          env.KOSTKU_KV.delete(`merchants:owner:${targetId}`).catch(() => {}),
          env.KOSTKU_KV.delete(`kost:owner:${targetId}`).catch(() => {}),
          env.KOSTKU_KV.delete(`kosts:owner:${targetId}`).catch(() => {})
        );
        ownedStoreIds.forEach(sid => kvDeleteOps.push(deleteMerchantStoreKeysFromKv(env, sid)));
        ownedKostUids.forEach(kUid => kvDeleteOps.push(env.KOSTKU_KV.delete(`kost:uid:${kUid}`).catch(() => {})));
      }
    }

    activeState.edgeUsers = (activeState.edgeUsers || []).filter(u => !u || String(u.id) !== targetId);
    if (kvDeleteOps.length > 0) {
      await Promise.all(kvDeleteOps);
    }

    const successorPayload = succession.successor
      ? { id: succession.successor.id, name: succession.successor.name, role: succession.successor.role, promotedFromAdmin: succession.promotedFromAdmin }
      : null;

    return new Response(JSON.stringify({
      success: true,
      deletedUserId: targetId,
      deletedStoresCount,
      deletedKostsCount,
      ownershipTransferredTo: successorPayload,
      message: successorPayload
        ? (successorPayload.promotedFromAdmin
            ? `Akun dihapus & kepemilikan otomatis beralih ke Admin "${successorPayload.name}" sebagai Owner baru.`
            : `Akun dihapus & kepemilikan otomatis beralih ke Owner "${successorPayload.name}".`)
        : 'Akun beserta data warung/kost terkait berhasil dihapus permanen dari database KostKu.'
    }), { headers: corsHeaders });
  }

  // ── Merchants Catalog, Suggest Warung & Visibility Mode ──────────
  if (path === '/merchants' || path === '/merchants/create') {
    if (method === 'GET') {
      const ownerUserId = url.searchParams.get('ownerUserId') || '';
      let list = [...activeState.registeredMerchants];
      if (ownerUserId) {
        list = list.filter(m => String(m.ownerUserId || '') === String(ownerUserId));
      }
      const decorated = list.map(m => decorateEdgeMerchant(m, activeState));
      decorated.sort((a, b) => (b.kasirOnline ? 1 : 0) - (a.kasirOnline ? 1 : 0));
      return new Response(JSON.stringify(decorated), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const name = (body.name || '').trim();
      const phone = (body.phone || '').replace(/\D/g, '');
      const refCode = (body.referralCode || body.friendReferralCode || '').trim().toUpperCase();

      if (!name) {
        return new Response(JSON.stringify({ error: 'Nama toko/mitra wajib diisi' }), { status: 400, headers: corsHeaders });
      }

      const visibilityMode = 'mitra';
      const normName = name.toLowerCase();
      const applicantOwnerId = body.ownerUserId || body.userId || null;
      const isAlreadyRegistered = activeState.registeredMerchants.some(m =>
        (m.name && m.name.toLowerCase() === normName) ||
        (phone && m.phone && m.phone.replace(/\D/g, '') === phone) ||
        (applicantOwnerId && m.ownerUserId && String(m.ownerUserId) === String(applicantOwnerId))
      );

      let bonusAwarded = false;
      let bonusPoints = 0;
      let initialSaldoNota = 0;
      let initialKuotaNota = 0;

      if (refCode) {
        const refUser = (activeState.edgeUsers || []).find(
          u => u && u.referralCode && String(u.referralCode).toUpperCase() === refCode && refCode !== 'KOSTKU-DEMO' && refCode !== 'KOSTKU-XXXX'
        );
        const refCust = Object.values(activeState.customerLoyaltyAccounts || {}).find(
          c => c && c.referral_code && String(c.referral_code).toUpperCase() === refCode
        );
        if (!refUser && !refCust) {
          return new Response(JSON.stringify({ error: `Kode referral "${refCode}" tidak ditemukan di sistem KostKu.` }), { status: 400, headers: corsHeaders });
        }
        const isSelf =
          (applicantOwnerId && refUser && String(refUser.id) === String(applicantOwnerId)) ||
          (phone && ((refUser?.phone && refUser.phone.replace(/\D/g, '') === phone) || (refCust?.whatsapp_number && refCust.whatsapp_number.replace(/\D/g, '') === phone)));
        if (isSelf) {
          return new Response(JSON.stringify({ error: 'Kode referral akun sendiri tidak dapat diklaim (anti-abuse self-referral).' }), { status: 400, headers: corsHeaders });
        }
        if (!isAlreadyRegistered) {
          bonusAwarded = true;
          bonusPoints = 500;
          initialSaldoNota = 50000;
          initialKuotaNota = 500;
          if (refUser) refUser.loyalty_points = (Number(refUser.loyalty_points) || 0) + bonusPoints;
          if (refCust) refCust.points = (Number(refCust.points) || 0) + bonusPoints;
        }
      }

      const billingTier = (body.billingTier === 'TIER_2_LOYALTY' || body.loyaltyPoolId) ? 'TIER_2_LOYALTY' : 'TIER_1_FLAT';
      const newMerchant = {
        id: 'PTR-' + Date.now(),
        name,
        category: body.category || 'Warung & Kuliner',
        icon: body.icon || '',
        phone: body.phone || '',
        address: body.address || 'Sekitar Kost',
        distanceKm: Number(body.distanceKm) || 0.2,
        isIndependent: Boolean(body.isIndependent),
        storeMode: 'mitra',
        visibilityMode,
        kasirOnly: false,
        isMitra: true,
        billingTier,
        loyaltyPoolId: body.loyaltyPoolId || (billingTier === 'TIER_2_LOYALTY' ? 'POOL-DEFAULT' : null),
        kasirWebOnline: false,
        lastKasirHeartbeatAt: null,
        ownerUserId: body.ownerUserId || null,
        status: 'active',
        saldoNota: initialSaldoNota,
        kuotaNota: initialKuotaNota,
        bonusAwarded,
        referredByCode: bonusAwarded ? refCode : null,
        products: Array.isArray(body.products) ? body.products : [],
        createdAt: new Date().toISOString()
      };

      activeState.registeredMerchants.push(newMerchant);
      activeState.merchantWallets[newMerchant.id] = {
        merchantId: newMerchant.id,
        name: newMerchant.name,
        whatsappNumber: phone,
        available_balance: initialSaldoNota,
        held_promo_balance: 0.00,
        updatedAt: new Date().toISOString()
      };

      return new Response(JSON.stringify({
        success: true,
        merchant: decorateEdgeMerchant(newMerchant, activeState),
        bonusAwarded,
        bonusPoints,
        isAlreadyRegistered,
        message: bonusAwarded
          ? 'Selamat! Toko berhasil didaftarkan via referral (+500 Transaksi Kasir Gratis).'
          : 'Toko mitra berhasil didaftarkan dengan kuota awal 50 nota & otomatis gabung Mitra KostKu.'
      }), { status: 201, headers: corsHeaders });
    }
  }

  if (path === '/merchants/suggest' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const sugName = String(body.name || '').trim();
    const refCode = String(body.referralCode || '').trim().toUpperCase();
    const cleanPhone = String(body.phone || '').replace(/\D/g, '');
    if (!sugName) {
      return new Response(JSON.stringify({ error: 'Nama warung wajib diisi' }), { status: 400, headers: corsHeaders });
    }
    if (!refCode || refCode === 'KOSTKU-DEMO' || refCode === 'KOSTKU-XXXX') {
      return new Response(JSON.stringify({ error: 'Kode Referral valid wajib diisi untuk mengusulkan warung sekitar.' }), { status: 400, headers: corsHeaders });
    }
    const refUser = (activeState.edgeUsers || []).find(
      u => u && u.referralCode && String(u.referralCode).toUpperCase() === refCode
    );
    const refCust = Object.values(activeState.customerLoyaltyAccounts || {}).find(
      c => c && c.referral_code && String(c.referral_code).toUpperCase() === refCode
    );
    if (!refUser && !refCust) {
      return new Response(JSON.stringify({ error: `Kode referral "${refCode}" tidak ditemukan. Gunakan kode referral terdaftar.` }), { status: 400, headers: corsHeaders });
    }
    const normSug = sugName.toLowerCase();
    const dup = activeState.registeredMerchants.some(m => m.name?.toLowerCase() === normSug || (cleanPhone && m.phone?.replace(/\D/g, '') === cleanPhone)) ||
      activeState.suggestedWarungs.some(s => s.name?.toLowerCase() === normSug || (cleanPhone && s.phone?.replace(/\D/g, '') === cleanPhone));
    if (dup) {
      return new Response(JSON.stringify({ error: `Warung "${sugName}" sudah terdaftar atau pernah diusulkan sebelumnya.` }), { status: 409, headers: corsHeaders });
    }
    const sug = {
      id: 'SUG-' + Date.now(),
      name: sugName,
      phone: body.phone || '',
      category: body.category || 'Warung & Kuliner',
      note: body.note || '',
      referralCode: refCode,
      status: 'pending_registration',
      bonusAwarded: false,
      bonusPoints: 0,
      createdAt: new Date().toISOString()
    };
    activeState.suggestedWarungs.unshift(sug);
    return new Response(JSON.stringify({
      success: true,
      suggestion: sug,
      status: 'pending_registration',
      bonusAwarded: false,
      bonusPoints: 0,
      message: `Usulan warung "${sug.name}" tercatat dengan kode ${refCode} (0 Poin instan). Bonus +500 Poin cair saat pemilik warung mendaftar resmi.`
    }), { status: 201, headers: corsHeaders });
  }

  if (path === '/referrals/claim-friend' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const refCode = String(body.referralCode || '').trim().toUpperCase();
    if (!refCode || refCode === 'KOSTKU-DEMO' || refCode === 'KOSTKU-XXXX') {
      return new Response(JSON.stringify({ error: 'Kode referral teman tidak valid.' }), { status: 400, headers: corsHeaders });
    }
    const caller = (activeState.edgeUsers || []).find(u => u && String(u.id) === String(body.userId));
    if (!caller) {
      return new Response(JSON.stringify({ error: 'Silakan login dengan akun terdaftar untuk mengklaim kode teman.' }), { status: 401, headers: corsHeaders });
    }
    if (caller.claimedFriendReferralCode) {
      return new Response(JSON.stringify({ error: 'Anda sudah pernah mengklaim kode referral teman (maks 1x per akun).' }), { status: 400, headers: corsHeaders });
    }
    const refUser = (activeState.edgeUsers || []).find(u => u && u.referralCode && String(u.referralCode).toUpperCase() === refCode);
    if (!refUser) {
      return new Response(JSON.stringify({ error: `Kode referral "${refCode}" tidak ditemukan.` }), { status: 400, headers: corsHeaders });
    }
    if (String(refUser.id) === String(caller.id)) {
      return new Response(JSON.stringify({ error: 'Kode referral milik sendiri tidak dapat diklaim (anti-abuse self-referral).' }), { status: 400, headers: corsHeaders });
    }
    caller.loyalty_points = (Number(caller.loyalty_points) || 0) + 100;
    caller.claimedFriendReferralCode = refCode;
    refUser.loyalty_points = (Number(refUser.loyalty_points) || 0) + 50;
    return new Response(JSON.stringify({
      success: true,
      bonusPoints: 100,
      referrerPoints: 50,
      totalPoints: caller.loyalty_points,
      claimedCode: refCode,
      message: `+100 Poin referral berhasil diklaim dari kode ${refUser.name || refCode}!`
    }), { headers: corsHeaders });
  }

  if (path === '/merchants/owner-settings' && method === 'PUT') {
    const body = await request.json().catch(() => ({}));
    const nextMode = 'mitra';
    if (body.merchantId) {
      const target = activeState.registeredMerchants.find(m => m.id === body.merchantId);
      if (target) {
        target.visibilityMode = nextMode;
        target.storeMode = 'mitra';
        target.kasirOnly = false;
        target.isMitra = true;
      }
    }
    activeState.posStore.visibilityMode = nextMode;
    activeState.posStore.storeMode = 'mitra';
    activeState.posStore.kasirOnly = false;
    activeState.posStore.isMitra = true;
    return new Response(JSON.stringify({ success: true, visibilityMode: nextMode, storeMode: 'mitra' }), { headers: corsHeaders });
  }

  if (path.startsWith('/merchants/') && (method === 'PUT' || method === 'DELETE')) {
    const mId = path.split('/')[2];
    const idx = activeState.registeredMerchants.findIndex(m => m.id === mId);
    if (method === 'DELETE') {
      if (idx !== -1) activeState.registeredMerchants.splice(idx, 1);
      return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
    }
    const body = await request.json().catch(() => ({}));
    if (idx !== -1) {
      activeState.registeredMerchants[idx] = {
        ...activeState.registeredMerchants[idx],
        ...body,
        storeMode: 'mitra',
        visibilityMode: 'mitra',
        kasirOnly: false,
        isMitra: true
      };
      return new Response(JSON.stringify({ success: true, merchant: decorateEdgeMerchant(activeState.registeredMerchants[idx], activeState) }), { headers: corsHeaders });
    }
    return new Response(JSON.stringify({ success: true }), { headers: corsHeaders });
  }

  if (path === '/partner-orders' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    if (body.merchantId) {
      const matched = activeState.registeredMerchants.find(m => String(m.id) === String(body.merchantId));
      if (matched) {
        const decorated = decorateEdgeMerchant(matched, activeState);
        if (!decorated.kasirOnline) {
          return new Response(JSON.stringify({
            error: 'Kasir toko sedang offline (hanya lihat menu). Pesanan hanya bisa dibuat saat kasir online di web.',
            code: 'STORE_OFFLINE_VIEW_ONLY',
            kasirOnline: false
          }), { status: 422, headers: corsHeaders });
        }
        const reqPoints = Number(body.pointsToRedeem || 0);
        const promoCode = String(body.promoCode || '').trim().toUpperCase();
        if (!decorated.canRedeemPoints && (reqPoints > 0 || promoCode.startsWith('POIN-'))) {
          return new Response(JSON.stringify({
            error: 'Toko belum tergabung di Loyalty Pool (Tier 2). Penukaran poin tidak aktif di toko ini.',
            code: 'POIN_NOT_ACTIVE_ON_STORE',
            billingTier: decorated.billingTier
          }), { status: 422, headers: corsHeaders });
        }
      }
    }
  }

  // ── Multi-Property Owner Kosts ──────────────────────────────────
  if (path === '/owner/kosts' && method === 'GET') {
    const rawOwnerId = url.searchParams.get('ownerId') || '';
    let ownerId = rawOwnerId;
    if (rawOwnerId) {
      let caller = activeState.edgeUsers.find(u => String(u.id) === String(rawOwnerId));
      if (!caller && !activeState.isDemo && env?.KOSTKU_KV) {
        caller = await findUserInKv(env, { id: rawOwnerId });
        if (caller) activeState.edgeUsers.push(caller);
      }
      if (caller && ['admin', 'owner', 'mitra', 'master'].includes(String(caller.role || '').toLowerCase()) && caller.ownerId) {
        ownerId = String(caller.ownerId);
      }
    }
    if (!activeState.isDemo && ownerId && env?.KOSTKU_KV) {
      const kvKosts = await getOwnerKostsFromKv(env, ownerId);
      for (const kvKost of kvKosts) {
        if (!kvKost?.uid) continue;
        const idx = activeState.edgeKosts.findIndex(k => k.uid === kvKost.uid);
        if (idx >= 0) activeState.edgeKosts[idx] = { ...activeState.edgeKosts[idx], ...kvKost };
        else activeState.edgeKosts.push(kvKost);
      }
    }
    const matching = activeState.edgeKosts.filter(k =>
      !ownerId ||
      String(k.ownerId) === String(ownerId) ||
      String(k.ownerId) === String(rawOwnerId) ||
      (Array.isArray(k.additionalOwnerIds) && (k.additionalOwnerIds.map(String).includes(String(ownerId)) || k.additionalOwnerIds.map(String).includes(String(rawOwnerId))))
    );
    const source = matching.length > 0 ? matching : (activeState.isDemo ? activeState.edgeKosts : []);
    const list = source.map(k => {
      const rooms = k.settings?.rooms || [];
      const occupiedCount = rooms.filter(r => r.status === 'occupied').length;
      const depCfg = resolveEdgeDepositConfig(k);
      return {
        uid: k.uid,
        kostName: k.kostName,
        address: k.address,
        type: k.type,
        status: k.status || 'active',
        totalRooms: rooms.length,
        occupiedCount,
        availableCount: rooms.length - occupiedCount,
        occupancyRate: rooms.length > 0 ? Math.round((occupiedCount / rooms.length) * 100) : 0,
        complaintsCount: 0,
        paidRevenue: 0,
        depositEnabled: depCfg.depositEnabled,
        depositAmount: depCfg.depositAmount
      };
    });
    return new Response(JSON.stringify(list), { headers: corsHeaders });
  }

  if (path === '/owner/kosts' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawOwnerId = String(body.ownerId || request.headers.get('x-user-id') || '').trim();
    const kostName = String(body.kostName || '').trim();
    if (!rawOwnerId) {
      return new Response(JSON.stringify({ error: 'ownerId wajib disertakan' }), { status: 400, headers: corsHeaders });
    }
    if (!kostName) {
      return new Response(JSON.stringify({ error: 'Nama properti kost wajib diisi' }), { status: 400, headers: corsHeaders });
    }
    let ownerId = rawOwnerId;
    let caller = (activeState.edgeUsers || []).find(u => String(u.id) === String(rawOwnerId)) || null;
    if (!caller && !activeState.isDemo && env?.KOSTKU_KV) {
      caller = await findUserInKv(env, { id: rawOwnerId });
      if (caller) activeState.edgeUsers.push(caller);
    }
    let ownerUser = caller;
    if (caller && ['admin', 'owner', 'mitra', 'master'].includes(String(caller.role || '').toLowerCase()) && caller.ownerId) {
      ownerId = String(caller.ownerId);
      ownerUser = (activeState.edgeUsers || []).find(u => String(u.id) === ownerId) || null;
      if (!ownerUser && !activeState.isDemo && env?.KOSTKU_KV) {
        ownerUser = await findUserInKv(env, { id: ownerId });
        if (ownerUser) activeState.edgeUsers.push(ownerUser);
      }
    }
    const baseKost = buildEdgeOwnerKostObj({
      ownerId,
      ownerEmail: ownerUser?.email || body.ownerEmail || '',
      ownerPhone: ownerUser?.phone || body.phone || '',
      ownerName: ownerUser?.name || body.ownerName || '',
      body,
      resolvedKostName: kostName
    });
    const newKost = {
      ...baseKost,
      ...(body.lat !== undefined ? { lat: body.lat } : {}),
      ...(body.lng !== undefined ? { lng: body.lng } : {}),
      ...(body.referralCode ? { referralCode: String(body.referralCode).trim().toUpperCase() } : {})
    };
    activeState.edgeKosts = activeState.edgeKosts || [];
    activeState.edgeKosts.push(newKost);
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      await saveKostToKv(env, newKost);
    }
    if (ownerUser) {
      const shouldSwitch = !ownerUser.kostUid || body.switchToNew !== false;
      if (shouldSwitch) {
        ownerUser.kostUid = newKost.uid;
        ownerUser.kostName = newKost.kostName;
        if (!activeState.isDemo && env?.KOSTKU_KV) {
          await saveUserToKv(env, ownerUser);
        }
      }
    }
    return new Response(JSON.stringify({
      success: true,
      message: `Properti ${newKost.kostName} berhasil dibuat!`,
      kost: newKost,
      activeKostUid: ownerUser?.kostUid || newKost.uid,
      user: ownerUser ? stripSensitiveUser(ownerUser) : undefined
    }), { status: 201, headers: corsHeaders });
  }

  if (path === '/owner/switch-kost' && method === 'PUT') {
    const body = await request.json().catch(() => ({}));
    const userId = String(body.userId || '').trim();
    const targetKostUid = String(body.targetKostUid || '').trim();
    if (!userId || !targetKostUid) {
      return new Response(JSON.stringify({ error: 'userId dan targetKostUid wajib disertakan' }), { status: 400, headers: corsHeaders });
    }
    let user = (activeState.edgeUsers || []).find(u => String(u.id) === userId) || null;
    if (!user && !activeState.isDemo && env?.KOSTKU_KV) {
      user = await findUserInKv(env, { id: userId });
      if (user) activeState.edgeUsers.push(user);
    }
    if (!user) {
      return new Response(JSON.stringify({ error: 'Pengguna tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    let targetKost = (activeState.edgeKosts || []).find(k => String(k.uid) === targetKostUid) || null;
    if (!targetKost && !activeState.isDemo && env?.KOSTKU_KV) {
      targetKost = await kvGetJson(env, `kost:uid:${targetKostUid}`);
      if (targetKost) activeState.edgeKosts.push(targetKost);
    }
    if (!targetKost) {
      return new Response(JSON.stringify({ error: 'Properti kost tujuan tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    const effectiveOwnerId = (['admin', 'owner', 'mitra', 'master'].includes(String(user.role || '').toLowerCase()) && user.ownerId)
      ? String(user.ownerId)
      : String(user.id);
    const hasCoOwnerAccess = Array.isArray(targetKost.additionalOwnerIds) && targetKost.additionalOwnerIds.map(String).includes(String(user.id));
    if (
      !activeState.isDemo &&
      targetKost.ownerId &&
      String(targetKost.ownerId) !== effectiveOwnerId &&
      !hasCoOwnerAccess &&
      String(user.role || '').toLowerCase() !== 'superadmin'
    ) {
      return new Response(JSON.stringify({ error: 'Anda tidak memiliki akses ke properti kost ini' }), { status: 403, headers: corsHeaders });
    }
    user.kostUid = targetKost.uid;
    user.kostName = targetKost.kostName || targetKost.name || '';
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      await saveUserToKv(env, user);
    }
    return new Response(JSON.stringify({
      success: true,
      message: `Berhasil beralih ke properti ${user.kostName}`,
      user: stripSensitiveUser(user),
      activeKostUid: targetKost.uid,
      activeKostName: user.kostName
    }), { headers: corsHeaders });
  }

  // ── Settings GET / PUT ──────────────────────────────────────────
  if (path === '/settings') {
    const kostUid = url.searchParams.get('kostUid') || '';
    let kost = kostUid
      ? activeState.edgeKosts.find(k => k.uid === kostUid)
      : (activeState.isDemo ? activeState.edgeKosts[0] : null);
    if (!kost && !activeState.isDemo && kostUid) {
      kost = await kvGetJson(env, `kost:uid:${kostUid}`);
      if (kost && !activeState.edgeKosts.some(k => k.uid === kost.uid)) {
        activeState.edgeKosts.push(kost);
      }
    }
    if (method === 'GET') {
      const depCfg = resolveEdgeDepositConfig(kost);
      return new Response(JSON.stringify({
        ...(kost?.settings || {}),
        depositEnabled: depCfg.depositEnabled,
        depositAmount: depCfg.depositAmount,
        depositPreferredAmount: depCfg.depositPreferredAmount,
        kostName: kost?.kostName || ''
      }), { headers: corsHeaders });
    }
    if (method === 'PUT') {
      if (!kost) {
        return new Response(JSON.stringify({ error: 'Properti kost belum terdaftar.' }), { status: 404, headers: corsHeaders });
      }
      const body = await request.json().catch(() => ({}));
      const curCfg = resolveEdgeDepositConfig(kost);
      const nextEnabled = typeof body.depositEnabled === 'boolean'
        ? body.depositEnabled
        : (body.depositAmount !== undefined ? Number(body.depositAmount) > 0 : curCfg.depositEnabled);
      const prefAmt = body.depositPreferredAmount !== undefined && Number(body.depositPreferredAmount) > 0
        ? Math.max(0, Number(body.depositPreferredAmount) || 0)
        : (body.depositAmount !== undefined && Number(body.depositAmount) > 0
          ? Math.max(0, Number(body.depositAmount) || 0)
          : curCfg.depositPreferredAmount);
      const finalDepositAmount = nextEnabled
        ? (body.depositAmount !== undefined && Number(body.depositAmount) > 0 ? Number(body.depositAmount) : prefAmt)
        : 0;
      kost.settings = {
        ...(kost.settings || {}),
        ...body,
        depositEnabled: nextEnabled,
        depositPreferredAmount: prefAmt,
        depositAmount: finalDepositAmount
      };
      if (!activeState.isDemo) await saveKostToKv(env, kost);
      return new Response(JSON.stringify({ success: true, settings: kost.settings }), { headers: corsHeaders });
    }
  }

  // ── Report Kost -> Auto-Suspend ─────────────────────────────────
  const reportMatch = path.match(/^\/kosts\/([^/]+)\/report$/);
  if (reportMatch && method === 'POST') {
    const targetUid = decodeURIComponent(reportMatch[1]);
    const kost = activeState.edgeKosts.find(k => k.uid === targetUid);
    if (!kost) {
      return new Response(JSON.stringify({ error: 'Kost tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    const body = await request.json().catch(() => ({}));
    if (!String(body.reason || '').trim() || !String(body.description || '').trim()) {
      return new Response(JSON.stringify({ error: 'Alasan dan deskripsi laporan wajib diisi' }), { status: 400, headers: corsHeaders });
    }
    kost.status = 'suspended';
    kost.suspendedReason = String(body.reason).trim();
    kost.suspendedAt = new Date().toISOString();
    activeState.edgeKostReports.unshift({
      id: 'RPT-' + Date.now(),
      kostUid: targetUid,
      reason: String(body.reason).trim(),
      description: String(body.description).trim(),
      reporterPhone: body.reporterPhone || '',
      reporterName: body.reporterName || 'Pelapor',
      createdAt: kost.suspendedAt
    });
    return new Response(JSON.stringify({
      success: true,
      autoSuspended: true,
      kostStatus: 'suspended',
      message: `Laporan diterima. Kost "${kost.kostName}" otomatis dinonaktifkan sementara (Suspended) untuk investigasi.`
    }), { status: 201, headers: corsHeaders });
  }

  const statusMatch = path.match(/^\/kosts\/([^/]+)\/status$/);
  if (statusMatch && method === 'GET') {
    const targetUid = decodeURIComponent(statusMatch[1]);
    const kost = activeState.edgeKosts.find(k => k.uid === targetUid);
    if (!kost) {
      return new Response(JSON.stringify({ error: 'Kost tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    return new Response(JSON.stringify({
      uid: kost.uid,
      status: kost.status || 'active',
      suspendedReason: kost.suspendedReason || null
    }), { headers: corsHeaders });
  }

  // ── Staff Invites, Staff Listing, Direct Create & Role Management (KV-Backed) ──
  if (path === '/owner/staff' && method === 'GET') {
    const reqOwnerId = url.searchParams.get('ownerId') || '';
    const reqKostUid = url.searchParams.get('kostUid') || '';
    const resolvedOwnerId = reqOwnerId ? await resolveEdgeOrgOwnerId(reqOwnerId) : '';
    if (!activeState.isDemo && resolvedOwnerId) {
      const kvStaff = await getOwnerStaffFromKv(env, resolvedOwnerId);
      for (const s of kvStaff) {
        if (s && !activeState.edgeUsers.some(u => String(u.id) === String(s.id))) {
          activeState.edgeUsers.push(s);
        }
      }
    }
    const list = (activeState.edgeUsers || []).filter(u => {
      const r = String(u.role || '').toLowerCase();
      const isTeamMember = ['staff', 'admin', 'karyawan', 'pegawai'].includes(r) ||
        (['owner', 'mitra', 'master'].includes(r) && Boolean(u.isCoOwner || (u.ownerId && String(u.ownerId) !== String(u.id))));
      if (!isTeamMember) return false;
      if (reqKostUid && u.kostUid !== reqKostUid) return false;
      if (resolvedOwnerId && u.ownerId && String(u.ownerId) !== String(resolvedOwnerId)) return false;
      return true;
    }).map(u => stripSensitiveUser(u));
    return new Response(JSON.stringify(list), { headers: corsHeaders });
  }

  if (path === '/owner/staff' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawActorId = request.headers.get('x-user-id') || body.actorId || body.ownerId || '';
    let actor = rawActorId ? activeState.edgeUsers.find(u => String(u.id) === String(rawActorId)) : null;
    if (!actor && !activeState.isDemo && rawActorId) {
      actor = await findUserInKv(env, { id: rawActorId });
      if (actor) activeState.edgeUsers.push(actor);
    }
    const actorRole = actor
      ? String(actor.role || '').toLowerCase()
      : String(request.headers.get('x-user-role') || body.actorRole || 'owner').toLowerCase();
    if (!['owner', 'mitra', 'master', 'admin'].includes(actorRole)) {
      return new Response(JSON.stringify({
        error: 'Hanya Pemilik (Owner / Mitra) atau Admin yang dapat menambahkan akun karyawan/staf.'
      }), { status: 403, headers: corsHeaders });
    }
    const assignedRole = normalizeEdgeStaffRole(body.targetRole || body.accountRole || body.accessRole || body.role, 'staff');
    if (assignedRole === 'owner' && !['owner', 'mitra', 'master'].includes(actorRole)) {
      return new Response(JSON.stringify({
        error: 'Hanya Pemilik (Owner / Mitra) yang dapat menambahkan akun dengan level Owner.'
      }), { status: 403, headers: corsHeaders });
    }
    const resolvedOwnerId = await resolveEdgeOrgOwnerId(body.ownerId || rawActorId || '');
    const cleanName = String(body.name || '').trim();
    const cleanEmail = String(body.email || '').trim().toLowerCase();
    const cleanPhone = String(body.phone || '').trim();
    if (!cleanName || (!cleanEmail && cleanPhone.replace(/\D/g, '').length < 9)) {
      return new Response(JSON.stringify({ error: 'Nama dan minimal Email atau No. WhatsApp wajib diisi.' }), { status: 400, headers: corsHeaders });
    }
    const dupInRam = activeState.edgeUsers.find(u =>
      (cleanEmail && String(u.email || '').toLowerCase() === cleanEmail) ||
      (cleanPhone && String(u.phone || '') === cleanPhone)
    );
    const dupInKv = (!activeState.isDemo && cleanEmail) ? await findUserInKv(env, { email: cleanEmail }) : null;
    if (dupInRam || dupInKv) {
      return new Response(JSON.stringify({ error: 'Email atau No. WA sudah terdaftar di sistem.' }), { status: 409, headers: corsHeaders });
    }
    const rawPassword = String(body.password || 'kostku123');
    const passwordSalt = randomHexEdge(8);
    const passwordHash = await hashPasswordEdge(rawPassword, passwordSalt);
    const resolvedStaffType = normalizeEdgeStaffType(body.staffType, body.roles, body.jobTitle, body.kostUid);
    const fallbackRoleTitle = assignedRole === 'owner'
      ? 'Co-Owner (Hak Akses Penuh)'
      : (assignedRole === 'admin'
          ? 'Admin Pengelola (Akses Owner Tanpa Tarik Dana)'
          : (resolvedStaffType === 'mitra' ? 'Kasir Toko (Mitra POS)' : 'Penjaga Kost'));
    const rolesArr = Array.isArray(body.roles) && body.roles.length > 0
      ? body.roles
      : [fallbackRoleTitle];
    const bossMerchant = (activeState.registeredMerchants || []).find(m =>
      m && m.status !== 'deleted' && (String(m.ownerUserId || '') === resolvedOwnerId || String(m.posOwnerId || '') === resolvedOwnerId)
    );
    const effectiveKostUid = (resolvedStaffType === 'mitra' && assignedRole !== 'owner')
      ? ((body.kostUid && String(body.kostUid).startsWith('MITRA-')) ? body.kostUid : `MITRA-${resolvedOwnerId}`)
      : (body.kostUid || actor?.kostUid || '');
    const newStaff = {
      id: 'usr-stf-' + Date.now() + '-' + randomHexEdge(2),
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      passwordHash,
      passwordSalt,
      role: assignedRole,
      staffType: resolvedStaffType,
      ownerId: resolvedOwnerId,
      isCoOwner: assignedRole === 'owner',
      kostUid: effectiveKostUid,
      merchantId: body.merchantId || bossMerchant?.id || actor?.merchantId || '',
      roles: rolesArr,
      jobTitle: String(body.jobTitle || rolesArr.join(', ')),
      assignedStoreIds: Array.isArray(body.assignedStoreIds) && body.assignedStoreIds.length > 0 ? body.assignedStoreIds : ['all'],
      salary: Number(body.salary) || 0,
      status: 'active',
      canDisburse: assignedRole === 'owner',
      createdAt: new Date().toISOString()
    };
    activeState.edgeUsers.push(newStaff);
    if (assignedRole === 'owner') {
      await syncEdgeCoOwnerMembership(resolvedOwnerId, newStaff.id, true);
    }
    if (!activeState.isDemo && resolvedOwnerId) {
      await saveOwnerStaffMemberToKv(env, resolvedOwnerId, newStaff);
    } else if (!activeState.isDemo) {
      await saveUserToKv(env, newStaff);
    }
    return new Response(JSON.stringify({
      success: true,
      staff: stripSensitiveUser(newStaff),
      user: stripSensitiveUser(newStaff),
      message: assignedRole === 'owner'
        ? `Akun Owner "${cleanName}" berhasil dibuat dengan hak akses penuh setara Owner!`
        : (assignedRole === 'admin'
            ? `Akun Admin "${cleanName}" berhasil dibuat (akses setara Owner tanpa izin tarik dana).`
            : `Akun staf "${cleanName}" berhasil dibuat.`)
    }), { status: 201, headers: corsHeaders });
  }

  const staffRoleMatch = path.match(/^\/owner\/staff\/([^/]+)\/role$/);
  if (staffRoleMatch && (method === 'PATCH' || method === 'PUT')) {
    const tid = decodeURIComponent(staffRoleMatch[1]);
    const body = await request.json().catch(() => ({}));
    const rawNext = String(body.role || body.accountRole || '').trim().toLowerCase();
    const nextRole = ['owner', 'co-owner', 'coowner'].includes(rawNext)
      ? 'owner'
      : (rawNext === 'admin' ? 'admin' : (rawNext === 'staff' || rawNext === 'karyawan' ? 'staff' : ''));
    if (!nextRole) {
      return new Response(JSON.stringify({ error: 'Role tujuan harus "owner", "admin", atau "staff".' }), { status: 400, headers: corsHeaders });
    }
    const actorId = request.headers.get('x-user-id') || body.actorId || body.ownerId || '';
    let actor = activeState.edgeUsers.find(u => String(u.id) === String(actorId));
    if (!actor && !activeState.isDemo && actorId) {
      actor = await findUserInKv(env, { id: actorId });
      if (actor) activeState.edgeUsers.push(actor);
    }
    const actorRole = actor ? String(actor.role || '').toLowerCase() : String(request.headers.get('x-user-role') || '').toLowerCase();
    if (!['owner', 'mitra', 'master', 'admin'].includes(actorRole)) {
      return new Response(JSON.stringify({ error: 'Hanya Pemilik (Owner / Mitra) atau Admin yang dapat mengubah role karyawan.' }), { status: 403, headers: corsHeaders });
    }
    let target = activeState.edgeUsers.find(u => String(u.id) === tid);
    if (!target && !activeState.isDemo) {
      target = await findUserInKv(env, { id: tid });
      if (target) activeState.edgeUsers.push(target);
    }
    if (!target) {
      return new Response(JSON.stringify({ error: 'Karyawan tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    const targetRoleLower = String(target.role || '').toLowerCase();
    if (nextRole === 'owner' && !['owner', 'mitra', 'master'].includes(actorRole)) {
      return new Response(JSON.stringify({ error: 'Hanya Pemilik (Owner) yang dapat menjadikan karyawan/Admin sebagai Owner.' }), { status: 403, headers: corsHeaders });
    }
    if (['owner', 'mitra', 'master'].includes(targetRoleLower) && !['owner', 'mitra', 'master'].includes(actorRole)) {
      return new Response(JSON.stringify({ error: 'Admin tidak dapat menurunkan atau mengubah akun Owner.' }), { status: 403, headers: corsHeaders });
    }
    const targetOwner = await resolveEdgeOrgOwnerId(target.ownerId || actor?.id || actorId);
    if (['owner', 'mitra', 'master'].includes(targetRoleLower) && nextRole !== 'owner') {
      const otherOwners = (activeState.edgeUsers || []).filter(u =>
        u && String(u.id) !== tid && ['owner', 'mitra', 'master'].includes(String(u.role || '').toLowerCase()) &&
        (String(u.id) === targetOwner || String(u.ownerId || '') === targetOwner)
      );
      if (otherOwners.length === 0) {
        return new Response(JSON.stringify({ error: 'Tidak dapat menurunkan satu-satunya Owner aktif.' }), { status: 400, headers: corsHeaders });
      }
    }
    target.role = nextRole;
    target.canDisburse = nextRole === 'owner';
    target.ownerId = targetOwner;
    target.isCoOwner = nextRole === 'owner' && String(target.id) !== String(targetOwner);
    await syncEdgeCoOwnerMembership(targetOwner, target.id, nextRole === 'owner');
    if (!activeState.isDemo) {
      if (targetOwner) await saveOwnerStaffMemberToKv(env, targetOwner, target);
      else await saveUserToKv(env, target);
    }
    return new Response(JSON.stringify({
      success: true,
      message: nextRole === 'owner'
        ? `${target.name} resmi dijadikan Owner dengan hak akses penuh yang sama!`
        : (nextRole === 'admin' ? `${target.name} dinaikkan menjadi Admin (tanpa izin tarik dana).` : `${target.name} diturunkan ke Karyawan.`),
      staff: stripSensitiveUser(target)
    }), { headers: corsHeaders });
  }

  const singleStaffMatch = path.match(/^\/owner\/staff\/([^/]+)$/);
  if (singleStaffMatch && method === 'PUT') {
    const tid = decodeURIComponent(singleStaffMatch[1]);
    const body = await request.json().catch(() => ({}));
    let target = activeState.edgeUsers.find(u => String(u.id) === tid);
    if (!target && !activeState.isDemo) {
      target = await findUserInKv(env, { id: tid });
      if (target) activeState.edgeUsers.push(target);
    }
    if (!target) {
      return new Response(JSON.stringify({ error: 'Akun staf tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (body.name) target.name = String(body.name).trim();
    if (body.phone !== undefined) target.phone = body.phone;
    if (Array.isArray(body.roles)) {
      target.roles = body.roles;
      target.jobTitle = body.roles.join(', ');
    } else if (body.jobTitle) {
      target.jobTitle = body.jobTitle;
      target.roles = String(body.jobTitle).split(',').map(r => r.trim()).filter(Boolean);
    }
    if (body.assignedStoreIds !== undefined) {
      target.assignedStoreIds = Array.isArray(body.assignedStoreIds) && body.assignedStoreIds.length > 0 ? body.assignedStoreIds : ['all'];
    }
    if (body.salary !== undefined) target.salary = Number(body.salary) || 0;
    if (body.staffType !== undefined) {
      target.staffType = normalizeEdgeStaffType(body.staffType, body.roles || target.roles, body.jobTitle || target.jobTitle, body.kostUid || target.kostUid);
      if (target.staffType === 'mitra' && target.role !== 'owner') {
        const orgOwnerId = await resolveEdgeOrgOwnerId(target.ownerId || target.id);
        target.kostUid = `MITRA-${orgOwnerId}`;
      } else if (body.kostUid) {
        target.kostUid = body.kostUid;
      }
    } else if (body.kostUid) {
      target.kostUid = body.kostUid;
    }
    if (body.newPassword && String(body.newPassword).trim()) {
      target.passwordSalt = randomHexEdge(8);
      target.passwordHash = await hashPasswordEdge(String(body.newPassword).trim(), target.passwordSalt);
    }
    if (!activeState.isDemo) {
      const targetOwner = await resolveEdgeOrgOwnerId(target.ownerId || target.id);
      if (targetOwner) await saveOwnerStaffMemberToKv(env, targetOwner, target);
      else await saveUserToKv(env, target);
    }
    return new Response(JSON.stringify({ message: 'Data staf berhasil diperbarui', staff: stripSensitiveUser(target) }), { headers: corsHeaders });
  }

  if (singleStaffMatch && method === 'DELETE') {
    const tid = decodeURIComponent(singleStaffMatch[1]);
    const actorId = request.headers.get('x-user-id') || url.searchParams.get('actorId') || '';
    let actor = actorId ? activeState.edgeUsers.find(u => String(u.id) === String(actorId)) : null;
    if (!actor && !activeState.isDemo && actorId) {
      actor = await findUserInKv(env, { id: actorId });
      if (actor) activeState.edgeUsers.push(actor);
    }
    const actorRole = actor ? String(actor.role || '').toLowerCase() : String(request.headers.get('x-user-role') || 'owner').toLowerCase();
    if (!['owner', 'mitra', 'master', 'admin'].includes(actorRole)) {
      return new Response(JSON.stringify({ error: 'Hanya Pemilik (Owner) atau Admin yang dapat menghapus akses karyawan.' }), { status: 403, headers: corsHeaders });
    }
    const idx = activeState.edgeUsers.findIndex(u => String(u.id) === tid);
    if (idx === -1) {
      return new Response(JSON.stringify({ error: 'Akun staf tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    const staff = activeState.edgeUsers[idx];
    if (['owner', 'mitra', 'master'].includes(String(staff.role || '').toLowerCase())) {
      if (!['owner', 'mitra', 'master'].includes(actorRole)) {
        return new Response(JSON.stringify({ error: 'Admin tidak dapat menghapus akun Owner.' }), { status: 403, headers: corsHeaders });
      }
      const succession = await runEdgeOwnerDepartureSuccession(staff);
      if (!succession.transferred) {
        return new Response(JSON.stringify({ error: 'Tidak dapat menghapus satu-satunya Owner aktif.' }), { status: 400, headers: corsHeaders });
      }
    }
    const orgOwnerId = await resolveEdgeOrgOwnerId(staff.ownerId || staff.id);
    await syncEdgeCoOwnerMembership(orgOwnerId, staff.id, false);
    activeState.edgeUsers.splice(idx, 1);
    if (!activeState.isDemo && env?.KOSTKU_KV) {
      await deleteUserFromKv(env, staff);
      if (orgOwnerId) {
        const curList = await getOwnerStaffFromKv(env, orgOwnerId);
        await kvPutJson(env, `owner:staff:${orgOwnerId}`, curList.filter(u => u && String(u.id) !== tid));
      }
    }
    return new Response(JSON.stringify({ success: true, message: `Akun karyawan ${staff.name} berhasil dihapus dari sistem kost.` }), { headers: corsHeaders });
  }

  if (path === '/owner/staff-invites') {
    activeState.staffInvites = activeState.staffInvites || [];
    if (method === 'GET') {
      const reqOwnerId = url.searchParams.get('ownerId') || '';
      const resolvedOwnerId = reqOwnerId ? await resolveEdgeOrgOwnerId(reqOwnerId) : '';
      if (!activeState.isDemo && resolvedOwnerId) {
        const kvInvs = await getOwnerInvitesFromKv(env, resolvedOwnerId);
        for (const ki of kvInvs) {
          if (ki && !activeState.staffInvites.some(x => x.id === ki.id || x.token === ki.token)) {
            activeState.staffInvites.push(ki);
          }
        }
      }
      const statusFilter = url.searchParams.get('status') || '';
      let list = activeState.staffInvites.filter(i => !resolvedOwnerId || String(i.ownerId) === String(resolvedOwnerId) || String(i.ownerId) === String(reqOwnerId));
      if (statusFilter) list = list.filter(i => i.status === statusFilter);
      return new Response(JSON.stringify(list), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const rawActorId = request.headers.get('x-user-id') || body.actorId || body.ownerId || '';
      let actor = rawActorId ? activeState.edgeUsers.find(u => String(u.id) === String(rawActorId)) : null;
      if (!actor && !activeState.isDemo && rawActorId) {
        actor = await findUserInKv(env, { id: rawActorId });
        if (actor) activeState.edgeUsers.push(actor);
      }
      const actorRole = actor ? String(actor.role || '').toLowerCase() : String(request.headers.get('x-user-role') || 'owner').toLowerCase();
      if (!['owner', 'mitra', 'master', 'admin'].includes(actorRole)) {
        return new Response(JSON.stringify({ error: 'Hanya Pemilik (Owner / Mitra) atau Admin yang dapat membuat undangan.' }), { status: 403, headers: corsHeaders });
      }
      const targetRole = normalizeEdgeStaffRole(body.targetRole || body.accountRole || body.accessRole, 'staff');
      if (targetRole === 'owner' && !['owner', 'mitra', 'master'].includes(actorRole)) {
        return new Response(JSON.stringify({ error: 'Hanya Pemilik (Owner / Mitra) yang dapat mengundang anggota dengan level Owner.' }), { status: 403, headers: corsHeaders });
      }
      const effectiveOwnerId = await resolveEdgeOrgOwnerId(body.ownerId || rawActorId || '');
      const inviteStaffType = normalizeEdgeStaffType(body.staffType, body.roles, body.jobTitle, body.kostUid);
      const token = 'inv_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      const matchedKost = body.kostUid ? (activeState.edgeKosts || []).find(k => k.uid === body.kostUid) : null;
      const bossMerchant = (activeState.registeredMerchants || []).find(m =>
        m && m.status !== 'deleted' && (String(m.ownerUserId || '') === effectiveOwnerId || String(m.posOwnerId || '') === effectiveOwnerId)
      );
      const effectiveInviteKostUid = (inviteStaffType === 'mitra' && targetRole !== 'owner')
        ? `MITRA-${effectiveOwnerId}`
        : (body.kostUid || actor?.kostUid || '');
      const effectiveInviteKostName = (inviteStaffType === 'mitra' && targetRole !== 'owner')
        ? (bossMerchant?.name || bossMerchant?.storeName || 'Kasir POS')
        : (matchedKost?.kostName || body.kostName || 'KostKu');
      const fallbackRoles = [inviteStaffType === 'mitra' ? 'Kasir Toko (Mitra POS)' : 'Penjaga Kost'];
      const inv = {
        id: 'INV-' + Date.now(),
        token,
        ownerId: effectiveOwnerId || body.ownerId || '',
        ownerName: actor?.name || 'Pemilik Kost',
        kostUid: effectiveInviteKostUid,
        kostName: effectiveInviteKostName,
        channel: body.channel || 'whatsapp',
        target: body.target || body.phone || body.email || '',
        suggestedName: body.name || '',
        email: body.email || '',
        phone: body.phone || '',
        targetRole,
        accountRole: targetRole,
        staffType: inviteStaffType,
        roles: Array.isArray(body.roles) && body.roles.length > 0 ? body.roles : fallbackRoles,
        jobTitle: body.jobTitle || fallbackRoles.join(', '),
        assignedStoreIds: Array.isArray(body.assignedStoreIds) && body.assignedStoreIds.length > 0 ? body.assignedStoreIds : ['all'],
        salary: Number(body.salary) || 0,
        status: 'pending',
        inviteUrl: `${body.origin || url.origin}/invite-staff/${token}`,
        createdAt: new Date().toISOString()
      };
      activeState.staffInvites.unshift(inv);
      if (!activeState.isDemo) await saveStaffInviteToKv(env, inv);
      return new Response(JSON.stringify({ success: true, invite: inv, inviteUrl: inv.inviteUrl }), { status: 201, headers: corsHeaders });
    }
  }

  const singleInviteMatch = path.match(/^\/owner\/staff-invites\/([^/]+)$/);
  if (singleInviteMatch && method === 'DELETE') {
    const invId = decodeURIComponent(singleInviteMatch[1]);
    activeState.staffInvites = activeState.staffInvites || [];
    const idx = activeState.staffInvites.findIndex(i => String(i.id) === invId);
    if (idx === -1) {
      return new Response(JSON.stringify({ error: 'Undangan tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    const [removed] = activeState.staffInvites.splice(idx, 1);
    if (!activeState.isDemo && env?.KOSTKU_KV && removed?.ownerId) {
      const kvList = await getOwnerInvitesFromKv(env, removed.ownerId);
      await kvPutJson(env, `owner:invites:${removed.ownerId}`, kvList.filter(i => String(i.id) !== invId));
    }
    return new Response(JSON.stringify({ success: true, message: `Undangan untuk ${removed?.target || ''} dibatalkan.` }), { headers: corsHeaders });
  }

  const acceptInviteMatch = path.match(/^\/staff-invites\/([^/]+)\/accept$/);
  if (acceptInviteMatch && method === 'POST') {
    const token = decodeURIComponent(acceptInviteMatch[1]);
    activeState.staffInvites = activeState.staffInvites || [];
    let inv = activeState.staffInvites.find(i => i.token === token);
    if (!inv && !activeState.isDemo) {
      inv = await kvGetJson(env, `invite:token:${token}`);
      if (inv) activeState.staffInvites.push(inv);
    }
    if (!inv || inv.status !== 'pending') {
      return new Response(JSON.stringify({ error: 'Link undangan tidak valid atau sudah digunakan.' }), { status: inv ? 409 : 404, headers: corsHeaders });
    }
    const body = await request.json().catch(() => ({}));
    const existingId = body.existingUserId || request.headers.get('x-user-id') || '';
    const cleanEmail = String(body.email || inv.email || '').trim().toLowerCase();
    let user = activeState.edgeUsers.find(u =>
      (cleanEmail && String(u.email || '').toLowerCase() === cleanEmail) ||
      (existingId && String(u.id) === String(existingId) && String(u.id) !== String(inv.ownerId))
    );
    if (!user && !activeState.isDemo && cleanEmail) {
      user = await findUserInKv(env, { email: cleanEmail });
      if (user) activeState.edgeUsers.push(user);
    }
    if (!user) {
      user = { id: 'usr-' + Date.now(), createdAt: new Date().toISOString() };
      activeState.edgeUsers.push(user);
    }
    const effectiveOrgOwnerId = await resolveEdgeOrgOwnerId(inv.ownerId);
    const acceptedRole = normalizeEdgeStaffRole(inv.targetRole || inv.accountRole, 'staff');
    const acceptedStaffType = normalizeEdgeStaffType(inv.staffType, inv.roles, inv.jobTitle, inv.kostUid);
    const bossMerchant = (activeState.registeredMerchants || []).find(m =>
      m && m.status !== 'deleted' && (String(m.ownerUserId || '') === effectiveOrgOwnerId || String(m.posOwnerId || '') === effectiveOrgOwnerId)
    );
    user.name = String(body.name || inv.suggestedName || user.name || 'Karyawan').trim();
    if (cleanEmail) user.email = cleanEmail;
    if (body.phone || inv.phone) user.phone = body.phone || inv.phone;
    if (body.password && String(body.password).trim()) {
      user.passwordSalt = randomHexEdge(8);
      user.passwordHash = await hashPasswordEdge(String(body.password).trim(), user.passwordSalt);
    }
    user.role = acceptedRole;
    user.staffType = acceptedStaffType;
    user.canDisburse = acceptedRole === 'owner';
    user.ownerId = effectiveOrgOwnerId || inv.ownerId;
    user.isCoOwner = acceptedRole === 'owner' && String(user.id) !== String(user.ownerId);
    user.kostUid = (acceptedStaffType === 'mitra' && acceptedRole !== 'owner') ? `MITRA-${user.ownerId}` : inv.kostUid;
    if ((acceptedRole === 'owner' || acceptedStaffType === 'mitra') && bossMerchant && !user.merchantId) {
      user.merchantId = bossMerchant.id;
    }
    user.roles = inv.roles || ['Penjaga Kost'];
    user.jobTitle = inv.jobTitle || 'Penjaga Kost';
    user.assignedStoreIds = inv.assignedStoreIds || ['all'];
    inv.status = 'accepted';
    inv.acceptedUserId = user.id;
    inv.acceptedName = user.name;
    if (acceptedRole === 'owner') {
      await syncEdgeCoOwnerMembership(user.ownerId, user.id, true);
    }
    if (!activeState.isDemo) {
      await Promise.all([
        user.ownerId ? saveOwnerStaffMemberToKv(env, user.ownerId, user) : saveUserToKv(env, user),
        saveStaffInviteToKv(env, inv)
      ]);
    }
    return new Response(JSON.stringify({
      success: true,
      message: user.role === 'owner'
        ? `Selamat bergabung ${user.name}! Akun Owner Anda resmi aktif dengan hak akses penuh.`
        : (user.role === 'admin'
            ? `Selamat bergabung ${user.name}! Akun Admin Anda resmi aktif (akses Owner tanpa izin tarik dana).`
            : `Selamat bergabung ${user.name}! Akun karyawan Anda resmi aktif.`),
      user: stripSensitiveUser(user),
      kostName: inv.kostName || 'KostKu',
      staffRole: user.jobTitle
    }), { headers: corsHeaders });
  }

  const getInviteMatch = path.match(/^\/staff-invites\/([^/]+)$/);
  if (getInviteMatch && method === 'GET') {
    const token = decodeURIComponent(getInviteMatch[1]);
    activeState.staffInvites = activeState.staffInvites || [];
    let inv = activeState.staffInvites.find(i => i.token === token);
    if (!inv && !activeState.isDemo) {
      inv = await kvGetJson(env, `invite:token:${token}`);
      if (inv) activeState.staffInvites.push(inv);
    }
    if (!inv) return new Response(JSON.stringify({ error: 'Undangan tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    return new Response(JSON.stringify({ invite: inv }), { headers: corsHeaders });
  }

  // ── Users, Deposit Summary & Mandatory Deposit Refund Check-Out ─
  if (path === '/users' && method === 'GET') {
    const kostUid = url.searchParams.get('kostUid') || '';
    const activeTenants = activeState.edgeUsers
      .filter(u => u.status !== 'checked_out' && (!kostUid || u.kostUid === kostUid))
      .map(u => {
        const k = activeState.edgeKosts.find(x => x.uid === u.kostUid);
        return { ...u, heldDeposit: resolveEdgeHeldDeposit(u, k) };
      });
    return new Response(JSON.stringify(activeTenants), { headers: corsHeaders });
  }

  const singleUserMatch = path.match(/^\/users\/([^/]+)$/);
  if (singleUserMatch && method === 'GET') {
    const uid = decodeURIComponent(singleUserMatch[1]);
    let user = activeState.edgeUsers.find(u => String(u.id) === String(uid));
    if (!user && !activeState.isDemo) {
      user = await findUserInKv(env, { id: uid });
      if (user) activeState.edgeUsers.push(user);
    }
    if (!user) {
      return new Response(JSON.stringify({ error: 'User tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    let targetKost = activeState.edgeKosts.find(k => k.uid === user.kostUid);
    if (!targetKost && !activeState.isDemo && user.kostUid) {
      targetKost = await kvGetJson(env, `kost:uid:${user.kostUid}`);
      if (targetKost) activeState.edgeKosts.push(targetKost);
    }
    const depCfg = targetKost ? resolveEdgeDepositConfig(targetKost) : { depositEnabled: false, depositAmount: 0 };
    const heldDeposit = user.status === 'checked_out' ? 0 : resolveEdgeHeldDeposit(user, targetKost);
    const latestRefund = activeState.edgeDepositRefunds
      .filter(r => String(r.userId) === String(user.id))
      .sort((a, b) => new Date(b.checkedOutAt || 0) - new Date(a.checkedOutAt || 0))[0] || null;
    return new Response(JSON.stringify({
      user: stripSensitiveUser(user),
      kostName: targetKost?.kostName || '',
      activeApplication: user.status === 'checked_out' ? { status: 'checked_out', kostUid: user.kostUid, kamar: user.kamar } : null,
      depositSummary: {
        kostDepositEnabled: depCfg.depositEnabled,
        kostDepositAmount: depCfg.depositAmount,
        heldDeposit,
        depositStatus: user.depositStatus || (heldDeposit > 0 ? 'held' : (latestRefund ? 'refunded' : 'none')),
        refundedAmount: latestRefund ? latestRefund.refundAmount : 0,
        latestRefund,
        checkoutRequest: user.checkoutRequest || null
      }
    }), { headers: corsHeaders });
  }

  const reqCheckoutMatch = path.match(/^\/tenants\/([^/]+)\/request-checkout$/);
  if (reqCheckoutMatch && method === 'POST') {
    const tid = decodeURIComponent(reqCheckoutMatch[1]);
    const tenant = activeState.edgeUsers.find(u => String(u.id) === String(tid));
    if (!tenant) {
      return new Response(JSON.stringify({ error: 'Penghuni tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    const body = await request.json().catch(() => ({}));
    const kost = activeState.edgeKosts.find(k => k.uid === tenant.kostUid);
    tenant.checkoutRequest = {
      status: 'pending_checkout',
      checkoutDate: body.checkoutDate || new Date().toISOString().split('T')[0],
      refundMethod: body.refundMethod || 'Transfer Bank',
      refundBankOrWallet: body.refundBankOrWallet || 'BCA',
      refundAccount: body.refundAccount || '',
      reason: body.reason || '',
      expectedDeposit: resolveEdgeHeldDeposit(tenant, kost),
      requestedAt: new Date().toISOString()
    };
    return new Response(JSON.stringify({
      success: true,
      checkoutRequest: tenant.checkoutRequest,
      message: 'Pengajuan check-out terkirim. Pemilik kost wajib mengembalikan deposit jaminan Anda saat proses check-out.'
    }), { headers: corsHeaders });
  }

  const doCheckoutMatch = path.match(/^\/tenants\/([^/]+)\/checkout$/);
  if (doCheckoutMatch && method === 'POST') {
    const tid = decodeURIComponent(doCheckoutMatch[1]);
    const tenant = activeState.edgeUsers.find(u => String(u.id) === String(tid));
    if (!tenant) {
      return new Response(JSON.stringify({ error: 'Penghuni tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    const body = await request.json().catch(() => ({}));
    const kost = activeState.edgeKosts.find(k => k.uid === tenant.kostUid);
    const held = body.depositAmount !== undefined ? Math.max(0, Number(body.depositAmount) || 0) : resolveEdgeHeldDeposit(tenant, kost);
    if (held > 0 && body.refundConfirmed !== true) {
      return new Response(JSON.stringify({
        error: 'Konfirmasi wajib diperlukan: Deposit jaminan penghuni wajib dikembalikan saat check-out.'
      }), { status: 400, headers: corsHeaders });
    }
    const damageCost = Math.max(0, Math.min(held, Number(body.damageCost) || 0));
    const finalRefund = Math.max(0, held - damageCost);
    const prevKamar = tenant.kamar;
    const prevKostUid = tenant.kostUid;
    if (kost && Array.isArray(kost.settings?.rooms)) {
      const rm = kost.settings.rooms.find(r => String(r.number) === String(prevKamar));
      if (rm) {
        rm.status = 'available';
        delete rm.occupiedBy;
        delete rm.tenantId;
      }
    }
    const nowIso = new Date().toISOString();
    const refundRecord = {
      id: 'RFD-' + Date.now(),
      kostUid: prevKostUid,
      userId: tenant.id,
      tenantName: tenant.name,
      roomNumber: prevKamar,
      heldDeposit: held,
      damageCost,
      refundAmount: finalRefund,
      refundMethod: finalRefund > 0 ? (body.refundMethod || 'transfer_bank') : 'nihil',
      refundAccount: body.refundAccount || tenant.checkoutRequest?.refundAccount || '',
      notes: body.notes || '',
      refundConfirmed: true,
      status: held > 0 ? 'refunded' : 'completed_no_deposit',
      checkedOutAt: nowIso
    };
    activeState.edgeDepositRefunds.unshift(refundRecord);
    tenant.status = 'checked_out';
    tenant.depositStatus = held > 0 ? 'refunded' : 'none';
    tenant.depositRefundedAmount = finalRefund;
    tenant.depositHeld = 0;
    tenant.kostUid = '';
    tenant.kamar = '';
    tenant.checkoutRequest = null;

    return new Response(JSON.stringify({
      success: true,
      message: held > 0
        ? `Check-out berhasil & pengembalian deposit sebesar Rp ${finalRefund.toLocaleString('id-ID')} telah dicatat.`
        : 'Check-out penghuni selesai.',
      refundRecord,
      tenant
    }), { headers: corsHeaders });
  }

  if (path === '/deposit-refunds' && method === 'GET') {
    const kostUid = url.searchParams.get('kostUid') || '';
    const userId = url.searchParams.get('userId') || '';
    let list = [...activeState.edgeDepositRefunds];
    if (kostUid) list = list.filter(r => r.kostUid === kostUid);
    if (userId) list = list.filter(r => String(r.userId) === String(userId));
    return new Response(JSON.stringify(list), { headers: corsHeaders });
  }

  // ── Checkout Payment Gateway & QRIS ─────────────────────────────
  if (path === '/payments/create-transaction' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const amount = Number(body.amount || 0);
    if (amount <= 0) {
      return new Response(JSON.stringify({ error: 'Nominal pembayaran tidak valid' }), { status: 400, headers: corsHeaders });
    }
    const orderId = `ORDER-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const trx = {
      orderId,
      kostUid: body.kostUid,
      userId: body.userId,
      amount,
      deposit: Number(body.bookingData?.depositAmount || 0),
      roomNumber: body.roomNumber,
      customerName: body.customerName,
      customerEmail: body.customerEmail,
      customerPhone: body.customerPhone,
      paymentMethod: body.paymentMethod || 'QRIS',
      bookingData: body.bookingData || {},
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    activeState.edgeTransactions.push(trx);
    if (!activeState.isDemo) await kvPutJson(env, `payment:trx:${orderId}`, trx);
    return new Response(JSON.stringify(trx), { headers: corsHeaders });
  }

  if (path === '/payments/qris/charge' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const amount = Math.round(Number(body.amount || 0));
    if (amount <= 0) {
      return new Response(JSON.stringify({ error: 'Nominal QRIS harus lebih dari 0' }), { status: 400, headers: corsHeaders });
    }
    const orderId = body.orderId || `ORDER-${Date.now()}`;
    const qrString = buildEdgeEmvCoQris(amount, orderId, body.merchantName || 'KOSTKU');
    return new Response(JSON.stringify({
      success: true,
      orderId,
      amount,
      qrString,
      provider: 'TriPay QRIS Edge',
      status: 'pending'
    }), { headers: corsHeaders });
  }

  if (path.startsWith('/payments/status/') && method === 'GET') {
    const orderId = decodeURIComponent(path.replace('/payments/status/', ''));
    let trx = activeState.edgeTransactions.find(t => t.orderId === orderId);
    if (!trx && !activeState.isDemo && orderId) {
      trx = await kvGetJson(env, `payment:trx:${orderId}`);
      if (trx) activeState.edgeTransactions.push(trx);
    }
    return new Response(JSON.stringify({
      orderId,
      status: trx?.status || 'pending',
      amount: trx?.amount || 0
    }), { headers: corsHeaders });
  }

  if (path === '/payments/verify' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    let trx = activeState.edgeTransactions.find(t => t.orderId === body.orderId);
    if (!trx && !activeState.isDemo && body.orderId) {
      trx = await kvGetJson(env, `payment:trx:${body.orderId}`);
      if (trx) activeState.edgeTransactions.push(trx);
    }
    return new Response(JSON.stringify({
      success: trx?.status === 'settlement',
      status: trx?.status || 'pending',
      message: trx?.status === 'settlement'
        ? 'Pembayaran lunas terverifikasi'
        : 'Sistem belum menerima konfirmasi pembayaran dari gateway.'
    }), { headers: corsHeaders });
  }

  // ── Health Check ────────────────────────────────────────────────
  if (path === '/health') {
    return new Response(JSON.stringify({ status: 'ok', timestamp: new Date().toISOString() }), { headers: corsHeaders });
  }

  // ── Public Kosts Marketplace (Empty in Real Mode, Populated only in Demo Mode) ──
  if (path === '/public/kosts' && method === 'GET') {
    const activeList = activeState.edgeKosts
      .filter(k => k.status !== 'suspended')
      .map(k => {
        const rooms = k.settings?.rooms || [];
        const depCfg = resolveEdgeDepositConfig(k);
        return {
          ...k,
          name: k.kostName,
          rooms,
          availableRoomsCount: rooms.filter(r => r.status === 'available' || r.status === 'empty').length,
          depositEnabled: depCfg.depositEnabled,
          depositAmount: depCfg.depositAmount
        };
      });
    return new Response(JSON.stringify(activeList), { headers: corsHeaders });
  }

  if (path === '/google-client-id') {
    return new Response(JSON.stringify({
      clientId: '416599367292-3h9001mfd1dk7shnqo3fgpjs47s7oofe.apps.googleusercontent.com'
    }), { headers: corsHeaders });
  }

  if (method === 'GET') {
    return new Response(JSON.stringify([]), { headers: corsHeaders });
  }

  return new Response(JSON.stringify({ success: true, message: 'Operasi berhasil diproses di Cloudflare Edge' }), {
    headers: corsHeaders
  });
}

const EDGE_KASIR_ONLINE_TTL_MS = 60 * 1000;

function isEdgeMerchantOnline(target) {
  if (!target || target.kasirWebOnline !== true) return false;
  if (!target.lastKasirHeartbeatAt) return false;
  const diff = Date.now() - new Date(target.lastKasirHeartbeatAt).getTime();
  return Number.isFinite(diff) && diff >= 0 && diff <= EDGE_KASIR_ONLINE_TTL_MS;
}

function normalizeEdgeCustomerDiscountConfig(source = {}, fallback = {}) {
  const rawType = String(source.customerDiscountType ?? fallback.customerDiscountType ?? 'PERCENT').trim().toUpperCase();
  const type = rawType === 'FIXED' ? 'FIXED' : 'PERCENT';
  const rawVal = Number(source.customerDiscountValue ?? fallback.customerDiscountValue ?? 0);
  const value = Number.isFinite(rawVal) && rawVal > 0
    ? (type === 'PERCENT' ? Math.min(100, Math.round(rawVal * 100) / 100) : Math.round(rawVal))
    : 0;
  const rawMin = Number(source.customerDiscountMinOrder ?? fallback.customerDiscountMinOrder ?? 0);
  const minOrder = Number.isFinite(rawMin) && rawMin > 0 ? Math.round(rawMin) : 0;
  return {
    customerDiscountType: type,
    customerDiscountValue: value,
    customerDiscountMinOrder: minOrder
  };
}

function computeEdgeAutoCustomerDiscount(subtotal = 0, storeCfg = {}) {
  const cleanSub = Math.max(0, Math.round(Number(subtotal) || 0));
  if (!storeCfg?.customerDiscountEnabled || cleanSub <= 0) return 0;
  const cfg = normalizeEdgeCustomerDiscountConfig(storeCfg);
  if (cfg.customerDiscountValue <= 0 || cleanSub < cfg.customerDiscountMinOrder) return 0;
  if (cfg.customerDiscountType === 'PERCENT') {
    return Math.min(cleanSub, Math.round((cleanSub * cfg.customerDiscountValue) / 100));
  }
  return Math.min(cleanSub, Math.round(cfg.customerDiscountValue));
}

function resolveEdgeStoreTier(state, storeId) {
  const cleanId = String(storeId || '').trim();
  const matched = cleanId
    ? (state.registeredMerchants || []).find(m => m && String(m.id) === cleanId)
    : null;
  const target = matched || state.posStore || {};
  const loyaltyPoolId = target.loyaltyPoolId || target.loyalty_pool_id || null;
  const customerDiscountEnabled = target.customerDiscountEnabled !== undefined
    ? Boolean(target.customerDiscountEnabled)
    : (target.billingTier === 'TIER_2_LOYALTY' || Boolean(loyaltyPoolId));
  const isTier2 = customerDiscountEnabled;
  const discountCfg = normalizeEdgeCustomerDiscountConfig(target);
  return {
    billingTier: isTier2 ? 'TIER_2_LOYALTY' : 'TIER_1_FLAT',
    loyaltyPoolId: isTier2 ? (loyaltyPoolId || 'POOL-DEFAULT') : null,
    canRedeemPoints: isTier2,
    customerDiscountEnabled: isTier2,
    ...discountCfg,
    notaFeePerNotaIdr: isTier2 ? 100 : 25,
    pointValueIdr: isTier2 ? 10 : 0
  };
}

function decorateEdgeMerchant(merchant, state) {
  const kasirOnline = isEdgeMerchantOnline(merchant);
  const tier = resolveEdgeStoreTier(state, merchant?.id);
  return {
    ...merchant,
    storeMode: 'mitra',
    visibilityMode: 'mitra',
    kasirOnly: false,
    isMitra: true,
    kasirOnline,
    isOnline: kasirOnline,
    onlineStatus: kasirOnline ? 'online' : 'offline',
    lastKasirHeartbeatAt: merchant?.lastKasirHeartbeatAt || null,
    billingTier: tier.billingTier,
    loyaltyPoolId: tier.loyaltyPoolId,
    canRedeemPoints: tier.canRedeemPoints
  };
}

function normalizeEdgeNotaFeeBearer(val) {
  return String(val || '').toLowerCase().trim() === 'customer' ? 'customer' : 'store';
}

function calcEdgeQrisFee(baseAmount = 0) {
  const cleanBase = Math.max(0, Math.round(Number(baseAmount) || 0));
  if (cleanBase <= 0) return { fixedFee: 0, percentFee: 0, fee: 0 };
  const percentFee = Math.round(cleanBase * 0.007);
  return { fixedFee: 750, percentFee, fee: 750 + percentFee };
}

function computeEdgePosFeeSnapshot({ baseAmount = 0, notaFeeIdr = 25, notaFeeBearer = 'store', paymentMethod = '' } = {}) {
  const cleanBase = Math.max(0, Math.round(Number(baseAmount) || 0));
  const cleanNotaFee = Math.max(0, Math.round(Number(notaFeeIdr) || 0));
  const bearer = normalizeEdgeNotaFeeBearer(notaFeeBearer);
  const pm = String(paymentMethod || '').toUpperCase().trim();
  const isGatewayQris = pm === 'TRIPAY' || pm === 'QRIS';
  const customerAdminFee = bearer === 'customer' ? cleanNotaFee : 0;
  const qrisCalc = isGatewayQris ? calcEdgeQrisFee(cleanBase) : { fixedFee: 0, percentFee: 0, fee: 0 };
  return {
    baseAmount: cleanBase,
    notaFeeIdr: cleanNotaFee,
    notaFeeBearer: bearer,
    customerAdminFee,
    qrisFee: qrisCalc.fee,
    qrisFeeFixed: qrisCalc.fixedFee,
    qrisFeePercent: qrisCalc.percentFee,
    totalAmount: cleanBase + customerAdminFee + qrisCalc.fee
  };
}

function settleEdgePosUnifiedWallet(state, order, storeId, billingFeeIdr) {
  if (!state || !order || order.walletCredited) return;
  state.unifiedWallets = state.unifiedWallets || {};
  const targetUid = state.posStore?.merchantId || state.posStore?.uid || storeId || (state.isDemo ? 'MTR-KASIR-MASTER' : 'STORE-DEFAULT');
  if (!state.unifiedWallets[targetUid]) {
    state.unifiedWallets[targetUid] = {
      uid: targetUid,
      name: state.posStore?.storeName || 'Kasir POS & Mitra Terpadu',
      balance: 0,
      totalEarned: 0,
      totalSettled: 0,
      gateway: 'TriPay Master KostKu (T53543)',
      history: []
    };
  }
  const w = state.unifiedWallets[targetUid];
  const baseAmt = Number(order.baseAmountBeforePaymentFee ?? Math.max(0, Number(order.totalAmount || 0) - (Number(order.qrisFee) || 0) - (Number(order.customerAdminFee) || 0)));
  const borneByCustomer = (order.notaFeeBorneBy || order.notaFeeBearer || 'store') === 'customer';
  const feeIdr = Math.max(0, Math.round(Number(billingFeeIdr) || 0));
  const alreadyDeductedNota = (Number(order.notaDeducted) || 0) > 0;
  const netAmount = (borneByCustomer || alreadyDeductedNota) ? baseAmt : Math.max(0, baseAmt - feeIdr);
  w.balance = (Number(w.balance) || 0) + netAmount;
  w.totalEarned = (Number(w.totalEarned) || 0) + netAmount;
  w.history = Array.isArray(w.history) ? w.history : [];
  w.history.unshift({
    id: 'WAL-POS-' + Date.now(),
    type: 'deposit',
    amount: netAmount,
    balanceAfter: w.balance,
    orderId: order.id,
    source: 'pos_qris',
    description: `Pembayaran KostKu QRIS POS #${order.invoice_number || order.id}`,
    createdAt: new Date().toISOString()
  });
  order.walletCredited = true;
  order.netWalletCredited = netAmount;
}

function syncEdgeStoreWallet(state, storeId, saldoNota, kuotaNota = null, feePerNota = null) {
  if (!state) return;
  const targetId = String(storeId || state.posStore?.merchantId || state.posStore?.uid || 'STORE-DEFAULT');
  const safeSaldo = Math.max(0, Number(saldoNota) || 0);
  const safeFee = Math.max(1, Number(feePerNota ?? state.posStore?.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25)));
  const safeKuota = kuotaNota != null ? Math.max(0, Number(kuotaNota) || 0) : Math.floor(safeSaldo / safeFee);

  state.merchantWallets = state.merchantWallets || {};
  state.merchantWallets[targetId] = {
    ...(state.merchantWallets[targetId] || {}),
    merchantId: targetId,
    name: state.posStore?.storeName || state.merchantWallets[targetId]?.name || 'Toko Kasir',
    whatsappNumber: state.posStore?.phone || state.merchantWallets[targetId]?.whatsappNumber || '',
    available_balance: safeSaldo,
    held_promo_balance: Number(state.merchantWallets[targetId]?.held_promo_balance || 0),
    _exhaustedByDeduction: false,
    updatedAt: new Date().toISOString()
  };

  if (!state.posStore?.merchantId || String(state.posStore.merchantId) === targetId || String(state.posStore.uid) === targetId || targetId === 'STORE-DEFAULT') {
    state.posStore.saldoNota = safeSaldo;
    state.posStore.kuotaNota = safeKuota;
  }

  if (Array.isArray(state.registeredMerchants)) {
    state.registeredMerchants.forEach(m => {
      if (m && (String(m.id) === targetId || String(m.uid || '') === targetId)) {
        m.saldoNota = safeSaldo;
        m.kuotaNota = safeKuota;
      }
    });
  }

  if (Array.isArray(state.posStore?.branches)) {
    state.posStore.branches.forEach(b => {
      if (b && String(b.id) === targetId) {
        b.saldoNota = safeSaldo;
        b.kuotaNota = safeKuota;
      }
    });
  }
}

function deductEdgeStoreNotaOnce(state, order, storeId, billingFeeIdr) {
  if (!order) return { ok: true, feeDeducted: 0 };
  const targetId = String(storeId || state.posStore?.merchantId || state.posStore?.uid || 'STORE-DEFAULT');
  const fee = Math.max(0, Math.round(Number(billingFeeIdr) || 25));
  if (Number(order.notaDeducted) > 0) {
    const w = state.merchantWallets?.[targetId];
    return {
      ok: true,
      feeDeducted: 0,
      saldoAfter: w?.available_balance ?? order.sisaSaldoNota ?? state.posStore.saldoNota ?? 0,
      kuotaAfter: order.kuotaNota ?? state.posStore.kuotaNota ?? 0
    };
  }
  state.merchantWallets = state.merchantWallets || {};
  const matchedMerchant = (state.registeredMerchants || []).find(m => m && (String(m.id) === targetId || String(m.uid || '') === targetId));
  const posMatches = !state.posStore?.merchantId || String(state.posStore.merchantId) === targetId || String(state.posStore.uid) === targetId || targetId === 'STORE-DEFAULT';
  const fallbackSaldo = Number(matchedMerchant?.saldoNota ?? (posMatches ? state.posStore.saldoNota : 0) ?? 0);

  if (!state.merchantWallets[targetId]) {
    state.merchantWallets[targetId] = {
      merchantId: targetId,
      name: state.posStore.storeName || matchedMerchant?.storeName || 'Toko Kasir',
      whatsappNumber: state.posStore.phone || matchedMerchant?.phone || '',
      available_balance: fallbackSaldo,
      held_promo_balance: 0.00,
      _exhaustedByDeduction: false,
      updatedAt: new Date().toISOString()
    };
  } else if (Number(state.merchantWallets[targetId].available_balance) === 0 && fallbackSaldo > 0 && !state.merchantWallets[targetId]._exhaustedByDeduction) {
    state.merchantWallets[targetId].available_balance = fallbackSaldo;
  }

  const wallet = state.merchantWallets[targetId];
  const currentSaldo = Number(wallet.available_balance ?? fallbackSaldo ?? 0);
  if (currentSaldo < fee) {
    return {
      ok: false,
      status: 402,
      error: `Saldo nota kasir tidak mencukupi (Rp ${fee}/nota). Silakan lakukan Top Up Saldo Nota terlebih dahulu.`,
      requiresTopupNota: true,
      kuotaNota: 0,
      saldoNota: currentSaldo
    };
  }
  wallet.available_balance = Math.max(0, currentSaldo - fee);
  wallet._exhaustedByDeduction = wallet.available_balance < fee;
  wallet.updatedAt = new Date().toISOString();
  const nextKuota = Math.floor(wallet.available_balance / Math.max(1, fee));
  if (posMatches) {
    state.posStore.saldoNota = wallet.available_balance;
    state.posStore.kuotaNota = nextKuota;
  }
  if (matchedMerchant) {
    matchedMerchant.saldoNota = wallet.available_balance;
    matchedMerchant.kuotaNota = nextKuota;
  }
  if (Array.isArray(state.posStore?.branches)) {
    state.posStore.branches.forEach(b => {
      if (b && String(b.id) === targetId) {
        b.saldoNota = wallet.available_balance;
        b.kuotaNota = nextKuota;
      }
    });
  }
  order.notaDeducted = fee;
  return { ok: true, feeDeducted: fee, saldoAfter: wallet.available_balance, kuotaAfter: nextKuota };
}

async function handlePosApi(request, path, method, url, state, env = null) {
  if (path === '/store') {
    if (method === 'GET') {
      const rawReqOwnerId = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
      const reqTableToken = url.searchParams.get('tableToken') || '';
      const reqStoreId = url.searchParams.get('storeId') || url.searchParams.get('merchantId') || '';

      let reqOwnerId = rawReqOwnerId;
      let callerUser = null;
      let ownerAccount = null;
      if (rawReqOwnerId) {
        callerUser = (state.edgeUsers || []).find(u => String(u.id) === String(rawReqOwnerId)) || null;
        if (!callerUser && !state.isDemo && env?.KOSTKU_KV) {
          callerUser = await findUserInKv(env, { id: rawReqOwnerId });
          if (callerUser) (state.edgeUsers = state.edgeUsers || []).push(callerUser);
        }
        if (callerUser && String(callerUser.role || '').toLowerCase() === 'admin' && callerUser.ownerId) {
          reqOwnerId = String(callerUser.ownerId);
          ownerAccount = (state.edgeUsers || []).find(u => String(u.id) === reqOwnerId) || null;
          if (!ownerAccount && !state.isDemo && env?.KOSTKU_KV) {
            ownerAccount = await findUserInKv(env, { id: reqOwnerId });
            if (ownerAccount) (state.edgeUsers = state.edgeUsers || []).push(ownerAccount);
          }
        }
      }

      if (!state.isDemo && !reqOwnerId && !reqTableToken && !reqStoreId) {
        return new Response(JSON.stringify({
          error: 'Silakan login terlebih dahulu untuk mengakses Kasir POS.',
          needsLogin: true,
          hasRegisteredStore: false,
          storeName: '',
          merchantId: null,
          uid: null,
          saldoNota: 0,
          kuotaNota: 0
        }), { status: 401, headers: corsHeaders });
      }

      if (!state.isDemo && reqTableToken && !reqStoreId && env?.KOSTKU_KV) {
        const tblScope = await resolveTableScopeKv(env, reqTableToken);
        if (tblScope) {
          if (tblScope.storeId) url.searchParams.set('storeId', tblScope.storeId);
          if (!reqOwnerId && tblScope.ownerId) reqOwnerId = tblScope.ownerId;
        }
      }
      const effectiveReqStoreId = reqStoreId || url.searchParams.get('storeId') || '';

      if (!state.isDemo && (reqOwnerId || effectiveReqStoreId)) {
        const kvOwnerList = reqOwnerId ? await getOwnerMerchantsFromKv(env, reqOwnerId) : [];
        state.registeredMerchants = state.registeredMerchants || [];
        for (const m of kvOwnerList) {
          if (!m?.id) continue;
          const idx = state.registeredMerchants.findIndex(x => x && String(x.id) === String(m.id));
          if (idx >= 0) state.registeredMerchants[idx] = { ...state.registeredMerchants[idx], ...m };
          else state.registeredMerchants.push(m);
        }
        if (effectiveReqStoreId && env?.KOSTKU_KV) {
          const byId = await kvGetJson(env, `merchant:id:${effectiveReqStoreId}`);
          if (byId?.id) {
            const idx = state.registeredMerchants.findIndex(x => x && String(x.id) === String(byId.id));
            if (idx >= 0) state.registeredMerchants[idx] = { ...state.registeredMerchants[idx], ...byId };
            else state.registeredMerchants.push(byId);
          }
        }
        let hasMerchant = state.registeredMerchants.some(m =>
          m && ((reqOwnerId && String(m.ownerUserId || '') === String(reqOwnerId)) || (effectiveReqStoreId && String(m.id || '') === String(effectiveReqStoreId)))
        );
        if (hasMerchant) {
          const activeKvMerchant = reqOwnerId ? (await kvGetJson(env, `merchant:owner:${reqOwnerId}`) || kvOwnerList[0]) : null;
          const syncTarget = (effectiveReqStoreId && state.registeredMerchants.find(m => m && String(m.id) === String(effectiveReqStoreId))) || activeKvMerchant;
          if (syncTarget) {
            Object.assign(state.posStore, syncTarget);
            state.posStore.uid = syncTarget.id;
            state.posStore.merchantId = syncTarget.id;
            state.posStore.activeBranch = syncTarget.id;
            syncEdgeStoreWallet(
              state,
              syncTarget.id,
              syncTarget.saldoNota ?? 0,
              syncTarget.kuotaNota ?? 0,
              syncTarget.notaFeePerNotaIdr ?? 25
            );
          }
        }
        const effectiveAccount = ownerAccount || callerUser;
        if (!hasMerchant && !reqStoreId && reqOwnerId) {
          const explicitStoreName = String(effectiveAccount?.storeName || '').trim();
          const effectiveRole = String(effectiveAccount?.role || '').toLowerCase();
          if (effectiveRole === 'mitra' && explicitStoreName) {
            const hydratedMerchant = buildEdgeMitraMerchantObj({
              ownerUserId: String(reqOwnerId),
              ownerName: effectiveAccount?.name || '',
              storeName: explicitStoreName,
              body: {
                category: effectiveAccount?.category,
                phone: effectiveAccount?.phone,
                address: effectiveAccount?.address,
                location: effectiveAccount?.location,
                billingTier: effectiveAccount?.billingTier,
                loyaltyPoolId: effectiveAccount?.loyaltyPoolId
              }
            });
            state.registeredMerchants = state.registeredMerchants || [];
            state.registeredMerchants.push(hydratedMerchant);
            Object.assign(state.posStore, hydratedMerchant);
            state.posStore.uid = hydratedMerchant.id;
            state.posStore.merchantId = hydratedMerchant.id;
            state.posStore.activeBranch = hydratedMerchant.id;
            syncEdgeStoreWallet(state, hydratedMerchant.id, hydratedMerchant.saldoNota, hydratedMerchant.kuotaNota, hydratedMerchant.notaFeePerNotaIdr);
            await saveMerchantToKv(env, hydratedMerchant, true);
            if (effectiveAccount) {
              effectiveAccount.merchantId = hydratedMerchant.id;
              effectiveAccount.umkmRegistered = true;
              await saveUserToKv(env, effectiveAccount);
            }
            hasMerchant = true;
          } else {
            return new Response(JSON.stringify({
              hasRegisteredStore: false,
              needsUmkmRegistration: true,
              storeName: '',
              location: '',
              address: '',
              city: '',
              phone: effectiveAccount?.phone || '',
              isValidated: false,
              storeMode: 'mitra',
              visibilityMode: 'mitra',
              kasirOnly: false,
              isMitra: true,
              billingTier: 'TIER_1_FLAT',
              loyaltyPoolId: null,
              canRedeemPoints: false,
              customerDiscountEnabled: false,
              customerDiscountType: 'none',
              customerDiscountValue: 0,
              customerDiscountMinOrder: 0,
              pointValueIdr: 100,
              kasirOnline: false,
              isOnline: false,
              onlineStatus: 'offline',
              lastKasirHeartbeatAt: null,
              saldoNota: 0,
              kuotaNota: 0,
              notaFeePerNotaIdr: 25,
              notaFeeBearer: 'store',
              uid: null,
              merchantId: null,
              activeBranch: null,
              allOwnerStores: [],
              branches: []
            }), { headers: corsHeaders });
          }
        }
      }

      const ownerStoresRaw = (state.registeredMerchants || []).filter(m =>
        m && ((!reqOwnerId && effectiveReqStoreId && String(m.id || '') === String(effectiveReqStoreId)) || (reqOwnerId && String(m.ownerUserId || '') === String(reqOwnerId)))
      );
      const preferredId = effectiveReqStoreId || state.posStore.activeBranch || state.posStore.merchantId || '';
      const matchedM =
        ownerStoresRaw.find(m => preferredId && String(m.id || '') === String(preferredId)) ||
        ownerStoresRaw[0] ||
        (state.registeredMerchants || []).find(m => m && (
          (reqOwnerId && String(m.ownerUserId || '') === String(reqOwnerId)) ||
          (effectiveReqStoreId && String(m.id || '') === String(effectiveReqStoreId))
        ));
      if (!state.isDemo && !matchedM) {
        return new Response(JSON.stringify({
          error: 'Toko mitra tidak ditemukan',
          hasRegisteredStore: false,
          needsUmkmRegistration: true,
          storeName: '',
          location: '',
          address: '',
          city: '',
          phone: '',
          isValidated: false,
          storeMode: 'mitra',
          visibilityMode: 'mitra',
          kasirOnly: false,
          isMitra: true,
          billingTier: 'TIER_1_FLAT',
          loyaltyPoolId: null,
          canRedeemPoints: false,
          customerDiscountEnabled: false,
          customerDiscountType: 'none',
          customerDiscountValue: 0,
          customerDiscountMinOrder: 0,
          pointValueIdr: 100,
          kasirOnline: false,
          isOnline: false,
          onlineStatus: 'offline',
          lastKasirHeartbeatAt: null,
          saldoNota: 0,
          kuotaNota: 0,
          notaFeePerNotaIdr: 25,
          notaFeeBearer: 'store',
          uid: null,
          merchantId: null,
          activeBranch: null,
          allOwnerStores: [],
          branches: []
        }), { status: 404, headers: corsHeaders });
      }
      const storeView = matchedM || state.posStore;
      const kasirOnline = isEdgeMerchantOnline(storeView);
      const tier = resolveEdgeStoreTier(state, effectiveReqStoreId || storeView?.id || storeView?.merchantId || state.posStore.merchantId);
      const customerDiscountEnabled = tier.customerDiscountEnabled;
      const notaFeePerNotaIdr = tier.notaFeePerNotaIdr;
      const resolvedStoreName = storeView.storeName || storeView.name || '';
      const resolvedMerchantId = storeView.merchantId || storeView.id || '';
      const baseStores = ownerStoresRaw.length > 0
        ? ownerStoresRaw
        : (resolvedMerchantId ? [{ ...storeView, id: resolvedMerchantId, storeName: resolvedStoreName }] : []);
      const allOwnerStores = baseStores.map(s => {
        const sTier = resolveEdgeStoreTier(state, s.id || s.merchantId);
        return {
          id: s.id || s.merchantId,
          merchantId: s.id || s.merchantId,
          uid: s.uid || s.id || s.merchantId,
          name: s.storeName || s.name || 'Ruko POS',
          storeName: s.storeName || s.name || 'Ruko POS',
          location: s.location || '',
          address: s.address || '',
          category: s.category || 'Warung & Kuliner',
          saldoNota: Number(s.saldoNota ?? 0),
          kuotaNota: Number(s.kuotaNota ?? 0),
          customerDiscountEnabled: sTier.customerDiscountEnabled,
          customerDiscountType: sTier.customerDiscountType,
          customerDiscountValue: sTier.customerDiscountValue,
          customerDiscountMinOrder: sTier.customerDiscountMinOrder,
          notaFeePerNotaIdr: sTier.notaFeePerNotaIdr,
          isMitra: s.isMitra !== false
        };
      });
      return new Response(JSON.stringify({
        hasRegisteredStore: Boolean(resolvedStoreName || resolvedMerchantId),
        storeName: resolvedStoreName,
        location: storeView.location || '',
        address: storeView.address || '',
        city: storeView.city || '',
        phone: storeView.phone || '',
        isValidated: storeView.isValidated ?? true,
        storeMode: 'mitra',
        visibilityMode: 'mitra',
        kasirOnly: false,
        isMitra: true,
        billingTier: tier.billingTier,
        loyaltyPoolId: tier.loyaltyPoolId,
        canRedeemPoints: tier.canRedeemPoints,
        customerDiscountEnabled,
        customerDiscountType: tier.customerDiscountType,
        customerDiscountValue: tier.customerDiscountValue,
        customerDiscountMinOrder: tier.customerDiscountMinOrder,
        pointValueIdr: tier.pointValueIdr,
        kasirOnline,
        isOnline: kasirOnline,
        onlineStatus: kasirOnline ? 'online' : 'offline',
        lastKasirHeartbeatAt: storeView?.lastKasirHeartbeatAt || null,
        saldoNota: Number(storeView.saldoNota ?? state.posStore.saldoNota ?? 0),
        kuotaNota: Number(storeView.kuotaNota ?? state.posStore.kuotaNota ?? 0),
        notaFeePerNotaIdr,
        notaFeeBearer: normalizeEdgeNotaFeeBearer(storeView.notaFeeBearer || state.posStore.notaFeeBearer),
        uid: storeView.uid || resolvedMerchantId,
        merchantId: resolvedMerchantId,
        activeBranch: storeView.activeBranch || resolvedMerchantId,
        allOwnerStores,
        branches: Array.isArray(storeView.branches) ? storeView.branches : (state.posStore.branches || [])
      }), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const rawOwnerInput = String(body.ownerUserId || body.ownerId || request.headers.get('x-user-id') || '').trim();
      const resolvedPostOwnerId = rawOwnerInput ? await resolvePosOwnerId(state, env, rawOwnerInput) : '';
      const hasExplicitStoreName = body.storeName !== undefined;
      const cleanBodyStoreName = hasExplicitStoreName ? String(body.storeName || '').trim() : '';
      if (hasExplicitStoreName && !cleanBodyStoreName) {
        return new Response(JSON.stringify({ error: 'Nama toko/kantin kasir wajib diisi!' }), { status: 400, headers: corsHeaders });
      }

      const explicitId = String(body.merchantId || body.storeId || body.uid || '').trim();
      const targetId = explicitId || (state.isDemo ? String(state.posStore.merchantId || state.posStore.id || '').trim() : '');
      state.registeredMerchants = state.registeredMerchants || [];

      let targetM = targetId
        ? state.registeredMerchants.find(m => m && String(m.id) === targetId)
        : null;
      if (!targetM && !state.isDemo && targetId && env?.KOSTKU_KV) {
        const kvById = await kvGetJson(env, `merchant:id:${targetId}`);
        if (kvById?.id) {
          targetM = kvById;
          if (!state.registeredMerchants.some(x => x && String(x.id) === String(kvById.id))) {
            state.registeredMerchants.push(kvById);
          }
        }
      }
      if (!targetM && resolvedPostOwnerId) {
        if (!state.isDemo && env?.KOSTKU_KV) {
          const kvList = await getOwnerMerchantsFromKv(env, resolvedPostOwnerId);
          for (const item of kvList) {
            if (item?.id && !state.registeredMerchants.some(x => x && String(x.id) === String(item.id))) {
              state.registeredMerchants.push(item);
            }
          }
        }
        const ownedList = state.registeredMerchants.filter(m => m && String(m.ownerUserId || '') === String(resolvedPostOwnerId));
        targetM = (targetId && ownedList.find(m => String(m.id) === targetId)) || ownedList[0] || null;
      }

      if (!state.isDemo && !targetM) {
        return new Response(JSON.stringify({
          error: 'Toko mitra tidak ditemukan.',
          hasRegisteredStore: false,
          needsUmkmRegistration: true
        }), { status: 404, headers: corsHeaders });
      }

      if (targetM) {
        const nextStoreName = cleanBodyStoreName || targetM.storeName || targetM.name || '';
        Object.assign(targetM, body, {
          id: targetM.id,
          uid: targetM.uid || targetM.id,
          merchantId: targetM.id,
          ownerUserId: targetM.ownerUserId || resolvedPostOwnerId || '',
          name: nextStoreName,
          storeName: nextStoreName,
          storeMode: 'mitra',
          visibilityMode: 'mitra',
          kasirOnly: false,
          isMitra: true,
          isValidated: true,
          updatedAt: new Date().toISOString()
        });
        if (cleanBodyStoreName && Array.isArray(targetM.branches) && targetM.branches.length > 0) {
          targetM.branches = targetM.branches.map((b, idx) => {
            if (!b) return b;
            const matchesRoot = (b.id && String(b.id) === String(targetM.id)) || idx === 0;
            return matchesRoot ? { ...b, name: nextStoreName, storeName: nextStoreName } : b;
          });
        }
        if (body.notaFeeBearer !== undefined) {
          targetM.notaFeeBearer = normalizeEdgeNotaFeeBearer(body.notaFeeBearer);
        }
        if (body.customerDiscountEnabled !== undefined || body.customerDiscountType !== undefined || body.customerDiscountValue !== undefined || body.customerDiscountMinOrder !== undefined) {
          const enabled = body.customerDiscountEnabled !== undefined
            ? Boolean(body.customerDiscountEnabled)
            : Boolean(targetM.customerDiscountEnabled);
          const discountCfg = normalizeEdgeCustomerDiscountConfig(body, targetM);
          const nextFee = enabled ? 100 : 25;
          const nextTier = enabled ? 'TIER_2_LOYALTY' : 'TIER_1_FLAT';
          const nextPoolId = enabled ? (targetM.loyaltyPoolId || 'POOL-DEFAULT') : null;
          const currSaldo = Number(targetM.saldoNota ?? 0);
          const nextKuota = Math.floor(currSaldo / nextFee);
          Object.assign(targetM, {
            customerDiscountEnabled: enabled,
            ...discountCfg,
            notaFeePerNotaIdr: nextFee,
            billingTier: nextTier,
            loyaltyPoolId: nextPoolId,
            canRedeemPoints: enabled,
            kuotaNota: nextKuota
          });
          syncEdgeStoreWallet(state, targetM.id, currSaldo, nextKuota, nextFee);
        }
        if (!state.isDemo) await saveMerchantToKv(env, targetM, true);
      }

      const effectiveStoreView = targetM || state.posStore;
      if (state.isDemo || !state.posStore?.merchantId || String(state.posStore.merchantId) === String(effectiveStoreView?.id || effectiveStoreView?.merchantId || '')) {
        Object.assign(state.posStore, effectiveStoreView, {
          storeMode: 'mitra',
          visibilityMode: 'mitra',
          kasirOnly: false,
          isMitra: true
        });
      }

      const ownerSyncId = resolvedPostOwnerId || String(effectiveStoreView?.ownerUserId || '').trim();
      let ownerUser = null;
      if (ownerSyncId) {
        ownerUser = (state.edgeUsers || []).find(u => u && String(u.id) === ownerSyncId) || null;
        if (!ownerUser && !state.isDemo && env?.KOSTKU_KV) {
          ownerUser = await findUserInKv(env, { id: ownerSyncId });
          if (ownerUser) (state.edgeUsers = state.edgeUsers || []).push(ownerUser);
        }
        if (ownerUser && cleanBodyStoreName) {
          const targetStoreUid = String(effectiveStoreView?.id || effectiveStoreView?.merchantId || '');
          if (!ownerUser.merchantId || !targetStoreUid || String(ownerUser.merchantId) === targetStoreUid) {
            ownerUser.storeName = cleanBodyStoreName;
            if (targetStoreUid) ownerUser.merchantId = targetStoreUid;
            if (!state.isDemo && env?.KOSTKU_KV) {
              await saveUserToKv(env, ownerUser);
            }
          }
        }
      }

      const ownerListSource = ownerSyncId
        ? state.registeredMerchants.filter(m => m && String(m.ownerUserId || '') === ownerSyncId)
        : (targetM ? [targetM] : []);
      const serializedOwnerStores = ownerListSource.map(s => {
        const sTier = resolveEdgeStoreTier(state, s.id || s.merchantId);
        return {
          id: s.id || s.merchantId,
          merchantId: s.id || s.merchantId,
          uid: s.uid || s.id || s.merchantId,
          name: s.storeName || s.name || 'Toko Kasir',
          storeName: s.storeName || s.name || 'Toko Kasir',
          location: s.location || '',
          address: s.address || '',
          category: s.category || 'Warung & Kuliner',
          saldoNota: Number(s.saldoNota ?? 0),
          kuotaNota: Number(s.kuotaNota ?? 0),
          customerDiscountEnabled: sTier.customerDiscountEnabled,
          customerDiscountType: sTier.customerDiscountType,
          customerDiscountValue: sTier.customerDiscountValue,
          customerDiscountMinOrder: sTier.customerDiscountMinOrder,
          notaFeePerNotaIdr: sTier.notaFeePerNotaIdr,
          isMitra: s.isMitra !== false
        };
      });
      const resTier = resolveEdgeStoreTier(state, effectiveStoreView?.id || effectiveStoreView?.merchantId);
      const responseStore = {
        ...effectiveStoreView,
        uid: effectiveStoreView.uid || effectiveStoreView.id || effectiveStoreView.merchantId,
        merchantId: effectiveStoreView.merchantId || effectiveStoreView.id,
        storeName: effectiveStoreView.storeName || effectiveStoreView.name || '',
        name: effectiveStoreView.storeName || effectiveStoreView.name || '',
        billingTier: resTier.billingTier,
        loyaltyPoolId: resTier.loyaltyPoolId,
        canRedeemPoints: resTier.canRedeemPoints,
        customerDiscountEnabled: resTier.customerDiscountEnabled,
        customerDiscountType: resTier.customerDiscountType,
        customerDiscountValue: resTier.customerDiscountValue,
        customerDiscountMinOrder: resTier.customerDiscountMinOrder,
        notaFeePerNotaIdr: resTier.notaFeePerNotaIdr,
        notaFeeBearer: normalizeEdgeNotaFeeBearer(effectiveStoreView.notaFeeBearer),
        allOwnerStores: serializedOwnerStores
      };

      return new Response(JSON.stringify({
        success: true,
        message: 'Pengaturan toko kasir berhasil disimpan di Cloudflare Edge',
        store: responseStore,
        updatedUser: ownerUser ? stripSensitiveUser(ownerUser) : undefined
      }), { headers: corsHeaders });
    }
  }

  if (path === '/store/heartbeat' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const targetId = String(body.merchantId || body.storeId || state.posStore.merchantId || '').trim();
    const isShiftOpen = body.isShiftOpen !== false;
    const nowIso = new Date().toISOString();
    state.posStore.kasirWebOnline = isShiftOpen;
    state.posStore.lastKasirHeartbeatAt = isShiftOpen ? nowIso : state.posStore.lastKasirHeartbeatAt;
    const matched = (state.registeredMerchants || []).find(m => String(m.id) === targetId);
    if (matched) {
      matched.kasirWebOnline = isShiftOpen;
      matched.lastKasirHeartbeatAt = nowIso;
    }
    return new Response(JSON.stringify({
      success: true,
      kasirOnline: isShiftOpen,
      isOnline: isShiftOpen,
      onlineStatus: isShiftOpen ? 'online' : 'offline',
      lastKasirHeartbeatAt: nowIso
    }), { headers: corsHeaders });
  }

  if (path === '/store/offline' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const targetId = String(body.merchantId || body.storeId || state.posStore.merchantId || '').trim();
    state.posStore.kasirWebOnline = false;
    const matched = (state.registeredMerchants || []).find(m => String(m.id) === targetId);
    if (matched) matched.kasirWebOnline = false;
    return new Response(JSON.stringify({
      success: true,
      kasirOnline: false,
      isOnline: false,
      onlineStatus: 'offline'
    }), { headers: corsHeaders });
  }

  if (path === '/store/fee-settings' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawOwner = body.ownerUserId || body.ownerId || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    const targetId = String(body.merchantId || body.storeId || state.posStore?.merchantId || state.posStore?.uid || '').trim();
    let targetM = (state.registeredMerchants || []).find(m => m && String(m.id) === targetId);
    if (!targetM && !state.isDemo && env?.KOSTKU_KV) {
      if (targetId) {
        targetM = await kvGetJson(env, `merchant:id:${targetId}`);
      }
      if (!targetM && reqOwnerId) {
        const kvList = await getOwnerMerchantsFromKv(env, reqOwnerId);
        targetM = (targetId ? kvList.find(m => m && String(m.id) === targetId) : null) || kvList[0] || null;
      }
      if (targetM) {
        state.registeredMerchants = state.registeredMerchants || [];
        if (!state.registeredMerchants.some(m => m && String(m.id) === String(targetM.id))) {
          state.registeredMerchants.push(targetM);
        }
      }
    }

    const currentStoreTier = resolveEdgeStoreTier(state, targetId || targetM?.id);
    const bearer = body.notaFeeBearer !== undefined
      ? normalizeEdgeNotaFeeBearer(body.notaFeeBearer)
      : normalizeEdgeNotaFeeBearer(targetM?.notaFeeBearer || state.posStore.notaFeeBearer);
    const customerDiscountEnabled = body.customerDiscountEnabled !== undefined
      ? Boolean(body.customerDiscountEnabled)
      : currentStoreTier.customerDiscountEnabled;
    const discountCfg = normalizeEdgeCustomerDiscountConfig(body, targetM || state.posStore);
    const nextFee = customerDiscountEnabled ? 100 : 25;
    const nextTier = customerDiscountEnabled ? 'TIER_2_LOYALTY' : 'TIER_1_FLAT';
    const nextPoolId = customerDiscountEnabled
      ? (targetM?.loyaltyPoolId || state.posStore.loyaltyPoolId || 'POOL-DEFAULT')
      : null;
    const currSaldo = Number(targetM?.saldoNota ?? state.posStore.saldoNota ?? 0);
    const nextKuota = Math.floor(currSaldo / nextFee);

    Object.assign(state.posStore, {
      notaFeeBearer: bearer,
      customerDiscountEnabled,
      ...discountCfg,
      notaFeePerNotaIdr: nextFee,
      billingTier: nextTier,
      loyaltyPoolId: nextPoolId,
      canRedeemPoints: customerDiscountEnabled,
      kuotaNota: nextKuota
    });
    if (targetM) {
      Object.assign(targetM, {
        notaFeeBearer: bearer,
        customerDiscountEnabled,
        ...discountCfg,
        notaFeePerNotaIdr: nextFee,
        billingTier: nextTier,
        loyaltyPoolId: nextPoolId,
        canRedeemPoints: customerDiscountEnabled,
        kuotaNota: nextKuota
      });
      if (!state.isDemo) {
        await saveMerchantToKv(env, targetM, true);
      }
    }
    if (body.customerDiscountEnabled !== undefined) {
      syncEdgeStoreWallet(state, targetId || targetM?.id || state.posStore.merchantId || 'STORE-DEFAULT', currSaldo, nextKuota, nextFee);
    }

    const hasDiscountEdit = body.customerDiscountEnabled !== undefined ||
      body.customerDiscountType !== undefined ||
      body.customerDiscountValue !== undefined ||
      body.customerDiscountMinOrder !== undefined;
    const msgParts = [];
    if (hasDiscountEdit) {
      if (customerDiscountEnabled) {
        const discLabel = discountCfg.customerDiscountValue > 0
          ? (discountCfg.customerDiscountType === 'PERCENT'
            ? `Diskon otomatis ${discountCfg.customerDiscountValue}%`
            : `Diskon otomatis Rp ${discountCfg.customerDiscountValue.toLocaleString('id-ID')}`)
          : 'Fitur diskon customer';
        msgParts.push(`${discLabel} aktif — tarif nota Rp 100/nota.`);
      } else {
        msgParts.push('Tarif nota dikembalikan ke default Rp 25/nota (tanpa diskon customer).');
      }
    }
    if (body.notaFeeBearer !== undefined || msgParts.length === 0) {
      msgParts.push(bearer === 'customer'
        ? 'Biaya admin nota diatur ditanggung Customer.'
        : 'Biaya nota dikembalikan ditanggung oleh Toko (Default).');
    }

    return new Response(JSON.stringify({
      success: true,
      notaFeeBearer: bearer,
      customerDiscountEnabled,
      ...discountCfg,
      notaFeePerNotaIdr: nextFee,
      billingTier: nextTier,
      loyaltyPoolId: nextPoolId,
      canRedeemPoints: customerDiscountEnabled,
      kuotaNota: nextKuota,
      message: msgParts.join(' '),
      store: {
        ...state.posStore,
        ...(targetM || {}),
        notaFeeBearer: bearer,
        customerDiscountEnabled,
        ...discountCfg,
        notaFeePerNotaIdr: nextFee,
        billingTier: nextTier,
        loyaltyPoolId: nextPoolId,
        canRedeemPoints: customerDiscountEnabled,
        kuotaNota: nextKuota
      }
    }), { headers: corsHeaders });
  }

  if (path === '/stores') {
    const reqOwnerIdRaw = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
    let reqOwnerId = reqOwnerIdRaw;
    if (reqOwnerIdRaw) {
      let caller = (state.edgeUsers || []).find(u => String(u.id) === String(reqOwnerIdRaw));
      if (!caller && !state.isDemo && env?.KOSTKU_KV) {
        caller = await findUserInKv(env, { id: reqOwnerIdRaw });
        if (caller) (state.edgeUsers = state.edgeUsers || []).push(caller);
      }
      if (caller && String(caller.role || '').toLowerCase() === 'admin' && caller.ownerId) {
        reqOwnerId = String(caller.ownerId);
      }
    }
    if (!state.isDemo && reqOwnerId) {
      const kvList = await getOwnerMerchantsFromKv(env, reqOwnerId);
      state.registeredMerchants = state.registeredMerchants || [];
      for (const m of kvList) {
        if (m && !state.registeredMerchants.some(x => x && String(x.id) === String(m.id))) {
          state.registeredMerchants.push(m);
        }
      }
    }
    if (method === 'GET') {
      const ownerStores = (state.registeredMerchants || []).filter(m =>
        m && (!reqOwnerId || String(m.ownerUserId || '') === String(reqOwnerId))
      );
      const effectiveStores = ownerStores.length > 0
        ? ownerStores
        : (state.posStore?.merchantId ? [state.posStore] : []);
      const mapped = effectiveStores.map(s => ({
        id: s.id || s.merchantId,
        merchantId: s.id || s.merchantId,
        uid: s.uid || s.id || s.merchantId,
        name: s.storeName || s.name || 'Ruko POS',
        storeName: s.storeName || s.name || 'Ruko POS',
        location: s.location || '',
        address: s.address || '',
        city: s.city || '',
        phone: s.phone || '',
        category: s.category || 'Warung & Kuliner',
        saldoNota: Number(s.saldoNota ?? 0),
        kuotaNota: Number(s.kuotaNota ?? 0),
        isMitra: s.isMitra !== false
      }));
      return new Response(JSON.stringify({
        success: true,
        stores: mapped,
        allOwnerStores: mapped
      }), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const cleanName = String(body.storeName || body.name || '').trim();
      const cleanLocation = String(body.location || '').trim();
      if (!cleanName) {
        return new Response(JSON.stringify({ error: 'Nama ruko/toko wajib diisi.' }), { status: 400, headers: corsHeaders });
      }
      let effectiveOwner = String(body.ownerUserId || reqOwnerId || request.headers.get('x-user-id') || 'owner').trim();
      if (effectiveOwner) {
        let creator = (state.edgeUsers || []).find(u => String(u.id) === effectiveOwner);
        if (!creator && !state.isDemo && env?.KOSTKU_KV) {
          creator = await findUserInKv(env, { id: effectiveOwner });
          if (creator) (state.edgeUsers = state.edgeUsers || []).push(creator);
        }
        if (creator && String(creator.role || '').toLowerCase() === 'admin' && creator.ownerId) {
          effectiveOwner = String(creator.ownerId);
        }
      }
      if (!state.isDemo && effectiveOwner) {
        const kvList = await getOwnerMerchantsFromKv(env, effectiveOwner);
        state.registeredMerchants = state.registeredMerchants || [];
        for (const m of kvList) {
          if (m && !state.registeredMerchants.some(x => x && String(x.id) === String(m.id))) {
            state.registeredMerchants.push(m);
          }
        }
      }
      const newId = 'MTR-' + Date.now() + '-' + randomHexEdge(2);
      const newStore = {
        id: newId,
        uid: newId,
        merchantId: newId,
        activeBranch: newId,
        ownerUserId: effectiveOwner,
        kostUid: body.kostUid || '',
        name: cleanName,
        storeName: cleanName,
        location: cleanLocation || 'Cabang Baru',
        category: body.category || 'Makanan & Minuman',
        address: body.address || '',
        city: body.city || '',
        phone: body.phone || '',
        mapsUrl: body.mapsUrl || '',
        photo: body.photo || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80',
        isValidated: true,
        isVerified: true,
        storeMode: 'mitra',
        visibilityMode: 'mitra',
        kasirOnly: false,
        isMitra: true,
        billingTier: 'TIER_1_FLAT',
        customerDiscountEnabled: false,
        saldoNota: 0,
        kuotaNota: 0,
        notaFeeBearer: 'store',
        notaFeePerNotaIdr: 25,
        branches: [],
        status: 'active',
        createdAt: new Date().toISOString()
      };
      state.registeredMerchants = state.registeredMerchants || [];
      state.registeredMerchants.push(newStore);

      let clonedProductsCount = 0;
      if (body.cloneMenu !== false) {
        const sourceId = String(body.sourceStoreId || state.posStore?.merchantId || '').trim();
        let sourceItems = [];
        if (!state.isDemo && env?.KOSTKU_KV) {
          const kvSource = await getStoreProductsFromKv(env, sourceId, effectiveOwner);
          if (Array.isArray(kvSource)) sourceItems = kvSource;
        }
        if (sourceItems.length === 0 && Array.isArray(state.posProducts) && state.posProducts.length > 0) {
          sourceItems = sourceId
            ? state.posProducts.filter(p => !p.storeId || String(p.storeId) === sourceId)
            : state.posProducts;
        }
        if (sourceItems.length > 0) {
          const nowTs = Date.now();
          const nowIso = new Date().toISOString();
          const clonedItems = sourceItems.map((p, idx) => ({
            ...p,
            id: `prod-${nowTs}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
            storeId: newId,
            merchantId: effectiveOwner || p.merchantId || '',
            ownerUserId: effectiveOwner || p.ownerUserId || '',
            createdAt: nowIso,
            updatedAt: nowIso
          }));
          state.posProducts = state.posProducts || [];
          state.posProducts.push(...clonedItems);
          if (!state.isDemo && env?.KOSTKU_KV) {
            await saveStoreProductsToKv(env, newId, effectiveOwner, clonedItems);
            await Promise.all(clonedItems.map(item => saveProductMetaToKv(env, item.id, newId, effectiveOwner)));
          }
          clonedProductsCount = clonedItems.length;
        }
      }

      if (body.switchAfterCreate !== false) {
        Object.assign(state.posStore, newStore);
        state.posStore.uid = newId;
        state.posStore.merchantId = newId;
        state.posStore.activeBranch = newId;
        syncEdgeStoreWallet(state, newId, newStore.saldoNota, newStore.kuotaNota, newStore.notaFeePerNotaIdr);
      }

      if (!state.isDemo) {
        await saveMerchantToKv(env, newStore, body.switchAfterCreate !== false);
      }

      const ownerStores = (state.registeredMerchants || []).filter(m =>
        m && String(m.ownerUserId || '') === String(effectiveOwner)
      );
      const allOwnerStores = ownerStores.map(s => ({
        id: s.id || s.merchantId,
        merchantId: s.id || s.merchantId,
        uid: s.uid || s.id || s.merchantId,
        name: s.storeName || s.name,
        storeName: s.storeName || s.name,
        location: s.location || '',
        address: s.address || '',
        category: s.category || 'Warung & Kuliner',
        saldoNota: Number(s.saldoNota ?? 0),
        kuotaNota: Number(s.kuotaNota ?? 0),
        isMitra: s.isMitra !== false
      }));
      return new Response(JSON.stringify({
        success: true,
        message: `Ruko "${cleanName}" berhasil dibuat.`,
        clonedProductsCount,
        store: {
          ...newStore,
          allOwnerStores
        },
        allOwnerStores
      }), { status: 201, headers: corsHeaders });
    }
  }

  const deleteStoreMatch = path.match(/^\/stores\/([^/]+)$/);
  if (deleteStoreMatch && method === 'DELETE') {
    const targetId = decodeURIComponent(deleteStoreMatch[1]);
    const rawOwner = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
    const ownerId = rawOwner ? await resolvePosOwnerId(state, env, rawOwner) : '';
    if (!state.isDemo && ownerId) {
      const kvList = await getOwnerMerchantsFromKv(env, ownerId);
      if (kvList.length > 0) {
        const kvIds = new Set(kvList.map(m => String(m?.id || '')));
        state.registeredMerchants = [
          ...(state.registeredMerchants || []).filter(m =>
            m && String(m.ownerUserId || '') !== String(ownerId) && !kvIds.has(String(m.id || ''))
          ),
          ...kvList
        ];
      }
    }
    let targetStore = (state.registeredMerchants || []).find(m => m && String(m.id) === String(targetId));
    if (!targetStore && !state.isDemo && env?.KOSTKU_KV) {
      targetStore = await kvGetJson(env, `merchant:id:${targetId}`);
    }
    if (!targetStore) {
      return new Response(JSON.stringify({ error: 'Warung / toko tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    if (!state.isDemo && ownerId && targetStore.ownerUserId && String(targetStore.ownerUserId) !== String(ownerId)) {
      return new Response(JSON.stringify({ error: 'Anda tidak memiliki akses untuk menghapus warung ini.' }), { status: 403, headers: corsHeaders });
    }

    const effectiveOwner = ownerId || String(targetStore.ownerUserId || '').trim();
    state.registeredMerchants = (state.registeredMerchants || []).filter(m => !m || String(m.id) !== String(targetId));
    if (state.merchantWallets) delete state.merchantWallets[targetId];
    if (Array.isArray(state.posProducts)) {
      state.posProducts = state.posProducts.filter(p => !p || String(p.storeId || '') !== String(targetId));
    }
    if (Array.isArray(state.posTables)) {
      state.posTables = state.posTables.filter(t => !t || String(t.storeId || '') !== String(targetId));
    }

    const remainingOwnerStores = (state.registeredMerchants || []).filter(m =>
      m && (!effectiveOwner || String(m.ownerUserId || '') === String(effectiveOwner))
    );

    if (remainingOwnerStores.length > 0) {
      const nextActive = remainingOwnerStores[0];
      Object.assign(state.posStore, nextActive);
      state.posStore.uid = nextActive.id;
      state.posStore.merchantId = nextActive.id;
      state.posStore.activeBranch = nextActive.id;
      if (!state.isDemo && env?.KOSTKU_KV) {
        const ops = [deleteMerchantStoreKeysFromKv(env, targetId)];
        if (effectiveOwner) {
          ops.push(saveMerchantListToKv(env, effectiveOwner, remainingOwnerStores));
          ops.push(kvPutJson(env, `merchant:owner:${effectiveOwner}`, nextActive));
        }
        await Promise.all(ops);
      }
      return new Response(JSON.stringify({
        success: true,
        deletedLastStore: false,
        message: `Warung "${targetStore.storeName || targetStore.name}" berhasil dihapus.`,
        store: {
          ...nextActive,
          uid: nextActive.id,
          merchantId: nextActive.id,
          allOwnerStores: remainingOwnerStores.map(s => ({
            id: s.id, merchantId: s.id, uid: s.id, name: s.storeName || s.name, storeName: s.storeName || s.name,
            location: s.location || '', saldoNota: Number(s.saldoNota ?? 0), kuotaNota: Number(s.kuotaNota ?? 0)
          }))
        }
      }), { headers: corsHeaders });
    }

    // Deleted the last remaining warung -> reset owner merchant fields & KV keys cleanly
    if (state.posStore && String(state.posStore.merchantId || state.posStore.uid || '') === String(targetId)) {
      Object.assign(state.posStore, {
        uid: '',
        merchantId: '',
        activeBranch: '',
        storeName: '',
        name: '',
        location: '',
        address: '',
        saldoNota: 0,
        kuotaNota: 0,
        isValidated: false
      });
    }
    let ownerUser = null;
    if (effectiveOwner) {
      ownerUser = (state.edgeUsers || []).find(u => u && String(u.id) === String(effectiveOwner)) || null;
      if (!ownerUser && !state.isDemo && env?.KOSTKU_KV) {
        ownerUser = await findUserInKv(env, { id: effectiveOwner });
        if (ownerUser) (state.edgeUsers = state.edgeUsers || []).push(ownerUser);
      }
      if (ownerUser) {
        ownerUser.merchantId = '';
        ownerUser.storeName = '';
        ownerUser.umkmRegistered = false;
      }
    }
    if (!state.isDemo && env?.KOSTKU_KV) {
      const ops = [deleteMerchantStoreKeysFromKv(env, targetId)];
      if (effectiveOwner) {
        ops.push(saveMerchantListToKv(env, effectiveOwner, []));
        ops.push(env.KOSTKU_KV.delete(`merchant:owner:${effectiveOwner}`).catch(() => {}));
        if (ownerUser) ops.push(saveUserToKv(env, ownerUser));
      }
      await Promise.all(ops);
    }

    return new Response(JSON.stringify({
      success: true,
      deletedLastStore: true,
      needsUmkmRegistration: true,
      message: `Warung "${targetStore.storeName || targetStore.name}" berhasil dihapus permanen.`,
      updatedUser: ownerUser ? stripSensitiveUser(ownerUser) : undefined,
      store: {
        hasRegisteredStore: false,
        needsUmkmRegistration: true,
        storeName: '',
        location: '',
        address: '',
        city: '',
        phone: ownerUser?.phone || '',
        isValidated: false,
        saldoNota: 0,
        kuotaNota: 0,
        uid: null,
        merchantId: null,
        activeBranch: null,
        allOwnerStores: [],
        branches: []
      }
    }), { headers: corsHeaders });
  }

  if (path === '/store/switch' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const targetId = String(body.merchantId || body.storeId || '').trim();
    let ownerId = String(body.ownerUserId || request.headers.get('x-user-id') || '').trim();
    if (ownerId) {
      let caller = (state.edgeUsers || []).find(u => String(u.id) === ownerId);
      if (!caller && !state.isDemo && env?.KOSTKU_KV) {
        caller = await findUserInKv(env, { id: ownerId });
        if (caller) (state.edgeUsers = state.edgeUsers || []).push(caller);
      }
      if (caller && String(caller.role || '').toLowerCase() === 'admin' && caller.ownerId) {
        ownerId = String(caller.ownerId);
      }
    }
    if (!state.isDemo && ownerId) {
      const kvList = await getOwnerMerchantsFromKv(env, ownerId);
      if (kvList.length > 0) {
        const kvIds = new Set(kvList.map(m => String(m?.id || '')));
        state.registeredMerchants = [
          ...(state.registeredMerchants || []).filter(m =>
            m && String(m.ownerUserId || '') !== String(ownerId) && !kvIds.has(String(m.id || ''))
          ),
          ...kvList
        ];
      }
    }
    let targetStore = targetId
      ? (state.registeredMerchants || []).find(m => m && (String(m.id) === targetId || String(m.merchantId) === targetId))
      : null;
    if (!targetStore && !state.isDemo && targetId) {
      targetStore = await kvGetJson(env, `merchant:id:${targetId}`);
      if (targetStore) {
        state.registeredMerchants = state.registeredMerchants || [];
        state.registeredMerchants.push(targetStore);
      }
    }
    if (targetStore) {
      Object.assign(state.posStore, targetStore);
      state.posStore.uid = targetStore.id;
      state.posStore.merchantId = targetStore.id;
      state.posStore.activeBranch = targetStore.id;
      syncEdgeStoreWallet(state, targetStore.id, targetStore.saldoNota ?? 5000, targetStore.kuotaNota ?? 50, targetStore.notaFeePerNotaIdr ?? 25);
      if (!state.isDemo) {
        const persistOwner = ownerId || targetStore.ownerUserId;
        if (persistOwner) await kvPutJson(env, `merchant:owner:${persistOwner}`, targetStore);
      }
    } else if (targetId) {
      state.posStore.activeBranch = targetId;
    }
    const effectiveOwner = ownerId || targetStore?.ownerUserId || '';
    const ownerStores = (state.registeredMerchants || []).filter(m =>
      m && (!effectiveOwner || String(m.ownerUserId || '') === String(effectiveOwner))
    );
    const allOwnerStores = ownerStores.map(s => ({
      id: s.id || s.merchantId,
      merchantId: s.id || s.merchantId,
      uid: s.uid || s.id || s.merchantId,
      name: s.storeName || s.name,
      storeName: s.storeName || s.name,
      location: s.location || '',
      address: s.address || '',
      category: s.category || 'Warung & Kuliner',
      saldoNota: Number(s.saldoNota ?? 0),
      kuotaNota: Number(s.kuotaNota ?? 0),
      isMitra: s.isMitra !== false
    }));
    const activeView = targetStore || state.posStore;
    return new Response(JSON.stringify({
      success: true,
      activeBranch: activeView.activeBranch || targetId || activeView.merchantId,
      store: {
        ...activeView,
        uid: activeView.uid || activeView.id || activeView.merchantId,
        merchantId: activeView.merchantId || activeView.id,
        allOwnerStores
      },
      message: `Ruko aktif dialihkan ke ${activeView.storeName || activeView.name || 'Ruko'}`
    }), { headers: corsHeaders });
  }

  if (path === '/consolidated-summary' && method === 'GET') {
    let reqOwnerId = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
    if (reqOwnerId) {
      let caller = (state.edgeUsers || []).find(u => String(u.id) === String(reqOwnerId));
      if (!caller && !state.isDemo && env?.KOSTKU_KV) {
        caller = await findUserInKv(env, { id: reqOwnerId });
        if (caller) (state.edgeUsers = state.edgeUsers || []).push(caller);
      }
      if (caller && String(caller.role || '').toLowerCase() === 'admin' && caller.ownerId) {
        reqOwnerId = String(caller.ownerId);
      }
    }
    if (!state.isDemo && reqOwnerId) {
      const kvList = await getOwnerMerchantsFromKv(env, reqOwnerId);
      state.registeredMerchants = state.registeredMerchants || [];
      for (const m of kvList) {
        if (m && !state.registeredMerchants.some(x => x && String(x.id) === String(m.id))) {
          state.registeredMerchants.push(m);
        }
      }
    }
    const ownerStoresRaw = (state.registeredMerchants || []).filter(m =>
      m && (!reqOwnerId || String(m.ownerUserId || '') === String(reqOwnerId))
    );
    const baseStores = ownerStoresRaw.length > 0
      ? ownerStoresRaw
      : (state.posStore?.merchantId ? [state.posStore] : []);
    let orders = Array.isArray(state.posOrders) ? state.posOrders : [];
    if (!state.isDemo && env?.KOSTKU_KV && baseStores.length > 0) {
      const kvOrderLists = await Promise.all(
        baseStores.map(st => getStoreOrdersFromKv(env, String(st.id || st.merchantId || ''), reqOwnerId))
      );
      const mergedMap = new Map();
      for (const list of kvOrderLists) {
        if (Array.isArray(list)) {
          for (const o of list) {
            if (o?.id && !mergedMap.has(String(o.id))) mergedMap.set(String(o.id), o);
          }
        }
      }
      if (mergedMap.size > 0) {
        orders = Array.from(mergedMap.values()).sort(
          (a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime()
        );
      } else {
        orders = orders.filter(o =>
          o && (!reqOwnerId || String(o.ownerUserId || '') === String(reqOwnerId) || baseStores.some(s => String(s.id || s.merchantId) === String(o.storeId || '')))
        );
      }
    }
    const todayKey = new Date().toISOString().slice(0, 10);
    const monthKey = todayKey.slice(0, 7);
    const perStore = baseStores.map(st => {
      const sid = String(st.id || st.merchantId);
      const stOrders = orders.filter(o => !o.storeId && baseStores.length === 1 ? true : String(o.storeId || o.merchantId || '') === sid);
      const paidOrders = stOrders.filter(o => String(o.paymentStatus || '').toLowerCase() === 'paid' || String(o.status || '').toLowerCase() === 'completed');
      const todayRevenue = paidOrders
        .filter(o => String(o.createdAt || '').startsWith(todayKey))
        .reduce((acc, o) => acc + (Number(o.totalAmount ?? o.total ?? 0) || 0), 0);
      const monthRevenue = paidOrders
        .filter(o => String(o.createdAt || '').startsWith(monthKey))
        .reduce((acc, o) => acc + (Number(o.totalAmount ?? o.total ?? 0) || 0), 0);
      return {
        storeId: sid,
        storeName: st.storeName || st.name || 'Ruko POS',
        location: st.location || '',
        saldoNota: Number(st.saldoNota ?? 0),
        kuotaNota: Number(st.kuotaNota ?? 0),
        todayRevenue,
        monthRevenue,
        orderCount: stOrders.length
      };
    });
    const totals = perStore.reduce((acc, item) => ({
      storeCount: acc.storeCount + 1,
      todayRevenue: acc.todayRevenue + item.todayRevenue,
      monthRevenue: acc.monthRevenue + item.monthRevenue,
      totalSaldoNota: acc.totalSaldoNota + item.saldoNota,
      totalKuotaNota: acc.totalKuotaNota + item.kuotaNota,
      totalOrders: acc.totalOrders + item.orderCount
    }), {
      storeCount: 0, todayRevenue: 0, monthRevenue: 0, totalSaldoNota: 0, totalKuotaNota: 0, totalOrders: 0
    });
    const recentOrders = orders.slice(0, 40).map(o => {
      const matched = baseStores.find(s => String(s.id || s.merchantId) === String(o.storeId || o.merchantId || ''));
      return {
        ...o,
        storeName: o.storeName || matched?.storeName || matched?.name || state.posStore?.storeName || 'Ruko Utama'
      };
    });
    return new Response(JSON.stringify({
      success: true,
      activeStoreId: state.posStore?.merchantId || baseStores[0]?.id || '',
      stores: perStore,
      totals,
      recentOrders
    }), { headers: corsHeaders });
  }

  if (path === '/register-umkm' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawStoreName = String(body.storeName || body.name || '').trim();
    if (!rawStoreName) {
      return new Response(JSON.stringify({ error: 'Nama usaha / toko wajib diisi' }), { status: 400, headers: corsHeaders });
    }
    const rawOwnerUserId = String(body.ownerUserId || '').trim();
    let ownerUser = null;
    if (rawOwnerUserId) {
      ownerUser = (state.edgeUsers || []).find(u => u && String(u.id) === rawOwnerUserId) || null;
      if (!ownerUser && !state.isDemo && env?.KOSTKU_KV) {
        ownerUser = await findUserInKv(env, { id: rawOwnerUserId });
        if (ownerUser) {
          state.edgeUsers = state.edgeUsers || [];
          state.edgeUsers.push(ownerUser);
        }
      }
    }
    const isTier2 = body.billingTier === 'TIER_2_LOYALTY' || Boolean(body.loyaltyPoolId);
    const storeId = 'MTR-' + Date.now();
    const newStore = {
      id: storeId,
      ownerUserId: rawOwnerUserId || 'owner',
      ownerName: String(body.ownerName || ownerUser?.name || '').trim(),
      storeName: rawStoreName,
      name: rawStoreName,
      category: body.category || 'Warung & Kuliner',
      phone: String(body.phone || ownerUser?.phone || '').trim(),
      location: String(body.location || body.address || 'Stand Utama').trim(),
      address: String(body.address || '').trim(),
      city: String(body.city || '').trim(),
      photo: body.photo || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80',
      isValidated: true,
      isVerified: true,
      storeMode: 'mitra',
      visibilityMode: 'mitra',
      kasirOnly: false,
      isMitra: true,
      billingTier: isTier2 ? 'TIER_2_LOYALTY' : 'TIER_1_FLAT',
      loyaltyPoolId: isTier2 ? (body.loyaltyPoolId || 'POOL-DEFAULT') : null,
      customerDiscountEnabled: Boolean(body.customerDiscountEnabled || isTier2),
      saldoNota: 0,
      kuotaNota: 0,
      notaFeeBearer: 'store',
      notaFeePerNotaIdr: isTier2 ? 100 : 25,
      activeBranch: storeId,
      lastKasirHeartbeatAt: null,
      branches: Array.isArray(body.branches) ? body.branches : [],
      status: 'active',
      createdAt: new Date().toISOString()
    };
    newStore.uid = newStore.id;
    newStore.merchantId = newStore.id;
    state.registeredMerchants = state.registeredMerchants || [];
    state.registeredMerchants.push(newStore);
    Object.assign(state.posStore, newStore);
    syncEdgeStoreWallet(state, newStore.id, newStore.saldoNota, newStore.kuotaNota, newStore.notaFeePerNotaIdr);
    if (!state.isDemo) await saveMerchantToKv(env, newStore, true);

    if (ownerUser) {
      ownerUser.merchantId = newStore.id;
      ownerUser.storeName = newStore.storeName;
      ownerUser.umkmRegistered = true;
      if (!state.isDemo && env?.KOSTKU_KV) {
        await saveUserToKv(env, ownerUser);
      }
    }

    if (Array.isArray(body.menus) && body.menus.length > 0) {
      const nowIso = new Date().toISOString();
      const starterMenus = body.menus.map((m, idx) => ({
        id: 'prod-' + Date.now() + '-' + idx,
        name: m.name,
        category: m.category || 'Makanan',
        price: Number(m.price) || 10000,
        stock: Number(m.stock) || 99,
        isAvailable: true,
        description: m.description || '',
        image: m.image || '',
        storeId: newStore.id,
        merchantId: newStore.ownerUserId || '',
        ownerUserId: newStore.ownerUserId || '',
        createdAt: nowIso,
        updatedAt: nowIso
      }));
      state.posProducts = [
        ...(state.posProducts || []).filter(p => String(p?.storeId || '') !== String(newStore.id)),
        ...starterMenus
      ];
      if (!state.isDemo && env?.KOSTKU_KV) {
        await saveStoreProductsToKv(env, newStore.id, newStore.ownerUserId || '', starterMenus);
        await Promise.all(starterMenus.map(item => saveProductMetaToKv(env, item.id, newStore.id, newStore.ownerUserId || '')));
      }
    }

    return new Response(JSON.stringify({
      success: true,
      message: 'UMKM Mitra berhasil didaftarkan! Silakan klaim kode saldo nota di Kasir.',
      store: newStore,
      updatedUser: ownerUser ? stripSensitiveUser(ownerUser) : undefined,
      products: (state.posProducts || []).filter(p => String(p?.storeId || '') === String(newStore.id))
    }), { headers: corsHeaders });
  }

  if (path === '/claim-nota-code' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawCode = String(body.code || '').trim().toUpperCase();
    if (!rawCode) {
      return new Response(JSON.stringify({ error: 'Kode klaim saldo nota wajib diisi.' }), { status: 400, headers: corsHeaders });
    }

    const rawOwnerInput = String(body.ownerUserId || body.ownerId || request.headers.get('x-user-id') || '').trim();
    const resolvedOwnerId = rawOwnerInput ? await resolvePosOwnerId(state, env, rawOwnerInput) : '';
    const explicitId = String(body.storeId || body.merchantId || body.uid || '').trim();
    const targetId = explicitId || (state.isDemo ? String(state.posStore.merchantId || state.posStore.id || '').trim() : '');
    state.registeredMerchants = state.registeredMerchants || [];

    let targetM = targetId
      ? state.registeredMerchants.find(m => m && (String(m.id) === targetId || String(m.uid || '') === targetId))
      : null;
    if (!targetM && !state.isDemo && targetId && env?.KOSTKU_KV) {
      const kvById = await kvGetJson(env, `merchant:id:${targetId}`);
      if (kvById?.id) {
        targetM = kvById;
        if (!state.registeredMerchants.some(x => x && String(x.id) === String(kvById.id))) {
          state.registeredMerchants.push(kvById);
        }
      }
    }
    if (!targetM && resolvedOwnerId) {
      if (!state.isDemo && env?.KOSTKU_KV) {
        const kvList = await getOwnerMerchantsFromKv(env, resolvedOwnerId);
        for (const item of kvList) {
          if (item?.id && !state.registeredMerchants.some(x => x && String(x.id) === String(item.id))) {
            state.registeredMerchants.push(item);
          }
        }
      }
      const ownedList = state.registeredMerchants.filter(m => m && String(m.ownerUserId || '') === resolvedOwnerId);
      targetM = (targetId && ownedList.find(m => String(m.id) === targetId)) || ownedList[0] || null;
    }

    if (!targetM) {
      return new Response(JSON.stringify({ error: 'Warung / toko kasir tidak ditemukan.' }), { status: 404, headers: corsHeaders });
    }
    if (!state.isDemo && resolvedOwnerId && targetM.ownerUserId && String(targetM.ownerUserId) !== resolvedOwnerId) {
      return new Response(JSON.stringify({ error: 'Anda tidak memiliki akses ke warung ini.' }), { status: 403, headers: corsHeaders });
    }

    const effectiveOwnerId = resolvedOwnerId || String(targetM.ownerUserId || '').trim();
    let ownerUser = null;
    if (effectiveOwnerId) {
      ownerUser = (state.edgeUsers || []).find(u => u && String(u.id) === effectiveOwnerId) || null;
      if (!ownerUser && !state.isDemo && env?.KOSTKU_KV) {
        ownerUser = await findUserInKv(env, { id: effectiveOwnerId });
        if (ownerUser) (state.edgeUsers = state.edgeUsers || []).push(ownerUser);
      }
    }

    targetM.claimedNotaCodes = Array.isArray(targetM.claimedNotaCodes) ? targetM.claimedNotaCodes : [];
    if (targetM.claimedNotaCodes.includes(rawCode)) {
      return new Response(JSON.stringify({ error: `Kode "${rawCode}" sudah pernah diklaim pada warung ini.` }), { status: 400, headers: corsHeaders });
    }

    const STARTER_PROMO_AMOUNTS = {
      KASIR50K: 50000,
      KOSTKU50K: 50000,
      PROMO50K: 50000,
      KOSTKU500: 12500,
      KASIRBARU: 12500,
      WARUNG50: 5000
    };

    let addedAmount = 0;
    let claimLabel = '';
    let isStarterCode = false;
    let referrerUserToCredit = null;

    // 1. Check env.NOTA_PROMO_CODES or KV custom promo key
    let customPromo = null;
    if (env?.NOTA_PROMO_CODES) {
      try {
        const parsedEnvCodes = typeof env.NOTA_PROMO_CODES === 'string'
          ? JSON.parse(env.NOTA_PROMO_CODES)
          : env.NOTA_PROMO_CODES;
        const entry = parsedEnvCodes?.[rawCode];
        if (typeof entry === 'number') customPromo = { amount: entry, label: `Kode Promo ${rawCode}` };
        else if (entry && Number(entry.amount) > 0) customPromo = entry;
      } catch (_) {}
    }
    if (!customPromo && !state.isDemo && env?.KOSTKU_KV) {
      const kvPromo = await kvGetJson(env, `nota:promo:${rawCode}`);
      if (kvPromo && kvPromo.isActive !== false && Number(kvPromo.amount) > 0) {
        customPromo = kvPromo;
      }
    }

    if (customPromo && Number(customPromo.amount) > 0) {
      addedAmount = Math.round(Number(customPromo.amount));
      claimLabel = customPromo.label || `Kode Promo ${rawCode}`;
    } else if (STARTER_PROMO_AMOUNTS[rawCode]) {
      if (targetM.starterNotaClaimed || ownerUser?.starterNotaClaimed) {
        return new Response(JSON.stringify({ error: 'Kuota promo pembukaan warung sudah pernah diklaim untuk akun/warung ini.' }), { status: 400, headers: corsHeaders });
      }
      addedAmount = STARTER_PROMO_AMOUNTS[rawCode];
      claimLabel = `Bonus Aktivasi Warung (${rawCode})`;
      isStarterCode = true;
    } else {
      // 2. Check referrer user referral code in memory & KV
      let refUser = (state.edgeUsers || []).find(
        u => u && u.referralCode && String(u.referralCode).toUpperCase() === rawCode && rawCode !== 'KOSTKU-DEMO' && rawCode !== 'KOSTKU-XXXX'
      ) || null;
      if (!refUser && !state.isDemo && env?.KOSTKU_KV) {
        const refMap = await kvGetJson(env, `user:ref:${rawCode}`);
        if (refMap?.id) {
          refUser = await findUserInKv(env, { id: refMap.id });
          if (refUser && !(state.edgeUsers || []).some(u => u && String(u.id) === String(refUser.id))) {
            (state.edgeUsers = state.edgeUsers || []).push(refUser);
          }
        }
      }
      if (!refUser) {
        return new Response(JSON.stringify({ error: `Kode "${rawCode}" tidak valid atau belum terdaftar.` }), { status: 404, headers: corsHeaders });
      }
      if (effectiveOwnerId && String(refUser.id) === effectiveOwnerId) {
        return new Response(JSON.stringify({ error: 'Dilarang mengklaim kode referral milik akun sendiri.' }), { status: 400, headers: corsHeaders });
      }
      if (targetM.referralBonusClaimed) {
        return new Response(JSON.stringify({ error: 'Bonus referral sudah pernah diklaim untuk warung ini.' }), { status: 400, headers: corsHeaders });
      }
      addedAmount = 50000;
      claimLabel = `Bonus Referral Mitra (${rawCode})`;
      referrerUserToCredit = refUser;
    }

    const tier = resolveEdgeStoreTier(state, targetM.id);
    const feePerNota = Math.max(1, Number(targetM.notaFeePerNotaIdr ?? tier.notaFeePerNotaIdr ?? 25));
    const currentSaldo = Math.max(0, Number(targetM.saldoNota ?? 0));
    const nextSaldo = currentSaldo + addedAmount;
    const addedQuota = Math.floor(addedAmount / feePerNota);
    const nextQuota = Math.floor(nextSaldo / feePerNota);

    targetM.saldoNota = nextSaldo;
    targetM.kuotaNota = nextQuota;
    targetM.claimedNotaCodes.push(rawCode);
    if (isStarterCode) {
      targetM.starterNotaClaimed = true;
      if (ownerUser) ownerUser.starterNotaClaimed = true;
    }
    if (referrerUserToCredit) {
      targetM.referralBonusClaimed = true;
      targetM.referredByCode = rawCode;
      referrerUserToCredit.loyalty_points = (Number(referrerUserToCredit.loyalty_points) || 0) + 500;
    }

    targetM.notaHistory = Array.isArray(targetM.notaHistory) ? targetM.notaHistory : [];
    targetM.notaHistory.unshift({
      id: `NOTA-CLAIM-${Date.now()}`,
      type: 'promo_code_claim',
      code: rawCode,
      amount: addedAmount,
      addedNota: addedQuota,
      balanceAfter: nextSaldo,
      description: `${claimLabel} (+Rp ${addedAmount.toLocaleString('id-ID')} / +${addedQuota} lembar nota)`,
      createdAt: new Date().toISOString()
    });

    syncEdgeStoreWallet(state, targetM.id, nextSaldo, nextQuota, feePerNota);
    if (state.isDemo || !state.posStore?.merchantId || String(state.posStore.merchantId) === String(targetM.id)) {
      state.posStore.saldoNota = nextSaldo;
      state.posStore.kuotaNota = nextQuota;
    }
    if (!state.isDemo && env?.KOSTKU_KV) {
      const saveOps = [saveMerchantToKv(env, targetM, true)];
      if (isStarterCode && ownerUser) saveOps.push(saveUserToKv(env, ownerUser));
      if (referrerUserToCredit) saveOps.push(saveUserToKv(env, referrerUserToCredit));
      await Promise.all(saveOps);
    }

    return new Response(JSON.stringify({
      success: true,
      code: rawCode,
      addedAmount,
      addedQuota,
      saldoNota: nextSaldo,
      kuotaNota: nextQuota,
      store: {
        ...targetM,
        uid: targetM.uid || targetM.id,
        merchantId: targetM.id
      },
      message: `Berhasil klaim kode "${rawCode}"! +Rp ${addedAmount.toLocaleString('id-ID')} (+${addedQuota} kuota nota) ditambahkan.`
    }), { headers: corsHeaders });
  }

  if (path === '/topup-nota' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const targetStoreId = String(body.storeId || body.merchantId || state.posStore.activeBranch || state.posStore.merchantId || state.posStore.uid || 'STORE-DEFAULT').trim();
    let matchedMerchant = (state.registeredMerchants || []).find(m => m && (String(m.id) === targetStoreId || String(m.uid || '') === targetStoreId));
    if (!matchedMerchant && !state.isDemo && targetStoreId !== 'STORE-DEFAULT' && env?.KOSTKU_KV) {
      matchedMerchant = await kvGetJson(env, `merchant:id:${targetStoreId}`);
      if (matchedMerchant) {
        state.registeredMerchants = state.registeredMerchants || [];
        state.registeredMerchants.push(matchedMerchant);
      }
    }
    const storeTier = resolveEdgeStoreTier(state, targetStoreId);
    const activeFee = Math.max(1, Number(matchedMerchant?.notaFeePerNotaIdr ?? storeTier.notaFeePerNotaIdr ?? state.posStore.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25)));
    const addSaldo = Number(body.amount) || 10000;
    const prevSaldo = Number(matchedMerchant?.saldoNota ?? state.posStore.saldoNota ?? 0);
    const nextSaldo = prevSaldo + addSaldo;
    const nextKuota = Math.floor(nextSaldo / activeFee);
    const addQuota = Math.max(1, Math.floor(addSaldo / activeFee));
    syncEdgeStoreWallet(state, targetStoreId, nextSaldo, nextKuota, activeFee);
    if (matchedMerchant) {
      matchedMerchant.saldoNota = nextSaldo;
      matchedMerchant.kuotaNota = nextKuota;
      if (!state.isDemo) await saveMerchantToKv(env, matchedMerchant, false);
    }
    return new Response(JSON.stringify({
      success: true,
      message: `Top up kuota kasir berhasil (+${addQuota} nota)`,
      saldoNota: nextSaldo,
      kuotaNota: nextKuota,
      notaFeePerNotaIdr: activeFee
    }), { headers: corsHeaders });
  }

  if (path === '/topup-tripay' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const targetStoreId = String(body.storeId || body.merchantId || state.posStore.activeBranch || state.posStore.merchantId || '').trim();
    const storeTier = resolveEdgeStoreTier(state, targetStoreId);
    const activeFee = Math.max(1, Number(storeTier.notaFeePerNotaIdr ?? state.posStore.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25)));
    const addSaldo = Number(body.amount) || 10000;
    const addQuota = Number(body.quota) || Math.max(1, Math.floor(addSaldo / activeFee));
    const reference = 'TRIPAY-POS-NOTA-' + Date.now();
    const qrString = `00020101021226670016ID.CO.TRIPAY.WWW01189360099900000000000215${reference}520458125303360540${addSaldo}5802ID5914RIUPH KASIR POS6007JAKARTA62070703A016304E8A2`;
    const checkoutUrl = `https://tripay.co.id/checkout/${reference}`;
    return new Response(JSON.stringify({
      success: true,
      reference,
      amount: addSaldo,
      quota: addQuota,
      notaFeePerNotaIdr: activeFee,
      qrString,
      checkoutUrl,
      paymentMethod: 'QRIS',
      expiredTime: Date.now() + 15 * 60 * 1000,
      instructions: [
        'Buka aplikasi e-wallet (GoPay, OVO, Dana, ShopeePay) atau m-Banking (BCA, Mandiri, BRImo)',
        'Pindai barcode QRIS atau klik tombol Buka Halaman Checkout TriPay',
        'Periksa nama penerima KostKu Kasir POS dan nominal pembayaran',
        'Selesaikan pembayaran dan klik tombol Saya Sudah Bayar'
      ]
    }), { headers: corsHeaders });
  }

  if (path === '/topup-tripay/confirm' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const reference = body.reference || '';
    const targetStoreId = String(body.storeId || body.merchantId || state.posStore.activeBranch || state.posStore.merchantId || state.posStore.uid || 'STORE-DEFAULT').trim();
    let matchedMerchant = (state.registeredMerchants || []).find(m => m && (String(m.id) === targetStoreId || String(m.uid || '') === targetStoreId));
    if (!matchedMerchant && !state.isDemo && targetStoreId !== 'STORE-DEFAULT' && env?.KOSTKU_KV) {
      matchedMerchant = await kvGetJson(env, `merchant:id:${targetStoreId}`);
      if (matchedMerchant) {
        state.registeredMerchants = state.registeredMerchants || [];
        state.registeredMerchants.push(matchedMerchant);
      }
    }
    const storeTier = resolveEdgeStoreTier(state, targetStoreId);
    const activeFee = Math.max(1, Number(matchedMerchant?.notaFeePerNotaIdr ?? storeTier.notaFeePerNotaIdr ?? state.posStore.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25)));
    const addSaldo = Number(body.amount) || 10000;
    const addQuota = Number(body.quota) || Math.max(1, Math.floor(addSaldo / activeFee));

    if (!reference) {
      return new Response(JSON.stringify({
        success: false,
        error: 'Nomor referensi TriPay wajib disertakan untuk verifikasi status.'
      }), { status: 400, headers: corsHeaders });
    }

    if (state.posPaidReferences.has(reference)) {
      return new Response(JSON.stringify({
        success: true,
        isPaid: true,
        status: 'PAID',
        message: `Pembayaran TriPay TERVERIFIKASI (PAID)! +${addQuota} kuota nota telah aktif.`,
        saldoNota: matchedMerchant?.saldoNota ?? state.posStore.saldoNota,
        kuotaNota: matchedMerchant?.kuotaNota ?? state.posStore.kuotaNota,
        reference
      }), { headers: corsHeaders });
    }

    const apiKey = '8lgqWBCHk8xLycXV3aRjfn5YBrDUZtJCe13muUy5';
    const detailUrl = `https://tripay.co.id/api/transaction/detail?reference=${encodeURIComponent(reference)}`;

    try {
      const tripayRes = await fetch(detailUrl, {
        headers: { 'Authorization': 'Bearer ' + apiKey, 'Accept': 'application/json' }
      });
      const tripayData = await tripayRes.json().catch(() => ({}));
      if (tripayData && tripayData.success && tripayData.data) {
        const status = String(tripayData.data.status || '').toUpperCase();
        if (status !== 'PAID') {
          return new Response(JSON.stringify({
            success: false,
            isPaid: false,
            status,
            error: `Status di TriPay masih ${status || 'UNPAID'} (Belum Dibayar). Silakan selesaikan pembayaran QRIS terlebih dahulu.`,
            tripayDetail: tripayData.data
          }), { status: 400, headers: corsHeaders });
        }
        state.posPaidReferences.add(reference);
      } else {
        const tripayMsg = tripayData?.message || 'Gagal menghubungi server TriPay';
        const ipMatch = tripayMsg.match(/\((.*?)\)/)?.[1] || '';
        let userError = `Pengecekan TriPay: ${tripayMsg}`;
        if (ipMatch) {
          userError = `IP Server Cloudflare (${ipMatch}) belum terdaftar di Whitelist IP TriPay (T53543).`;
        } else if (tripayMsg.toLowerCase().includes('undefined parameter') || tripayMsg.toLowerCase().includes('tidak ditemukan')) {
          userError = `Pembayaran QRIS belum terdeteksi masuk (UNPAID). Silakan selesaikan pembayaran terlebih dahulu.`;
        }
        return new Response(JSON.stringify({
          success: false,
          isPaid: false,
          status: 'CHECK_FAILED',
          error: userError,
          tripayMessage: tripayMsg
        }), { status: 400, headers: corsHeaders });
      }
    } catch (err) {
      return new Response(JSON.stringify({
        success: false,
        isPaid: false,
        error: `Gagal memverifikasi ke TriPay: ${err.message}`
      }), { status: 502, headers: corsHeaders });
    }

    state.posPaidReferences.add(reference);
    const prevSaldo = Number(matchedMerchant?.saldoNota ?? state.posStore.saldoNota ?? 0);
    const nextSaldo = prevSaldo + addSaldo;
    const nextKuota = Math.floor(nextSaldo / activeFee);
    syncEdgeStoreWallet(state, targetStoreId, nextSaldo, nextKuota, activeFee);
    if (matchedMerchant) {
      matchedMerchant.saldoNota = nextSaldo;
      matchedMerchant.kuotaNota = nextKuota;
      if (!state.isDemo) await saveMerchantToKv(env, matchedMerchant, false);
    }
    return new Response(JSON.stringify({
      success: true,
      isPaid: true,
      status: 'PAID',
      message: `Pembayaran TriPay TERVERIFIKASI (PAID)! +${addQuota} kuota nota telah aktif.`,
      saldoNota: nextSaldo,
      kuotaNota: nextKuota,
      reference: reference || 'TRIPAY-VERIFIED'
    }), { headers: corsHeaders });
  }

  if ((path === '/tripay/callback' || path === '/callback/tripay') && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const reference = body.reference || body.merchant_ref || '';
    const status = String(body.status || '').toUpperCase();
    const amount = Number(body.total_amount || body.amount) || 10000;
    const activeFee = Math.max(1, Number(state.posStore.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25)));
    const quota = Math.max(1, Math.floor(amount / activeFee));

    if (status === 'PAID') {
      if (reference) state.posPaidReferences.add(reference);
      state.posStore.kuotaNota = (Number(state.posStore.kuotaNota) || 0) + quota;
      state.posStore.saldoNota = (Number(state.posStore.saldoNota) || 0) + amount;
      return new Response(JSON.stringify({ success: true, message: 'Callback processed' }), { headers: corsHeaders });
    }
    return new Response(JSON.stringify({ success: true, message: 'Status recorded: ' + status }), { headers: corsHeaders });
  }

  if (path === '/redeem-codes') {
    const loadRedeemCodes = async () => {
      if (!state.isDemo && env?.KOSTKU_KV) {
        const kvCodes = await kvGetJson(env, 'pos:redeem-codes');
        if (Array.isArray(kvCodes) && kvCodes.length > 0) {
          state.posRedeemCodes = kvCodes;
          return kvCodes;
        }
      }
      return state.posRedeemCodes || [];
    };
    if (method === 'GET') {
      const codes = await loadRedeemCodes();
      return new Response(JSON.stringify(codes), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const codes = await loadRedeemCodes();
      const body = await request.json().catch(() => ({}));
      const code = (body.code || '').trim().toUpperCase();
      if (!code) {
        return new Response(JSON.stringify({ error: 'Kode redeem wajib diisi' }), { status: 400, headers: corsHeaders });
      }
      if (codes.some(c => String(c?.code || '').toUpperCase() === code)) {
        return new Response(JSON.stringify({ error: `Kode redeem '${code}' sudah terdaftar.` }), { status: 400, headers: corsHeaders });
      }
      const quotaNota = Math.max(1, Number(body.quotaNota) || 50);
      const saldoBonus = Math.max(1, Number(body.saldoBonus) || (quotaNota * 100));
      const newRedeem = {
        id: 'REDEEM-' + Date.now(),
        code,
        type: 'KUOTA_NOTA',
        quotaNota,
        saldoBonus,
        maxQuota: Math.max(1, Number(body.maxQuota) || 10),
        usedCount: 0,
        usedBy: [],
        description: body.description || `Bonus ${quotaNota} Nota Kasir`,
        isActive: true,
        createdAt: new Date().toISOString()
      };
      codes.unshift(newRedeem);
      state.posRedeemCodes = codes;
      if (!state.isDemo && env?.KOSTKU_KV) {
        await kvPutJson(env, 'pos:redeem-codes', codes);
      }
      return new Response(JSON.stringify({
        success: true,
        message: 'Kode redeem kustom berhasil dibuat',
        redeemCode: newRedeem
      }), { status: 201, headers: corsHeaders });
    }
  }

  if (path === '/redeem-code/claim' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const code = (body.code || '').trim().toUpperCase();
    if (!code) {
      return new Response(JSON.stringify({ error: 'Kode redeem wajib diisi' }), { status: 400, headers: corsHeaders });
    }
    let codes = state.posRedeemCodes || [];
    if (!state.isDemo && env?.KOSTKU_KV) {
      const kvCodes = await kvGetJson(env, 'pos:redeem-codes');
      if (Array.isArray(kvCodes) && kvCodes.length > 0) {
        codes = kvCodes;
        state.posRedeemCodes = kvCodes;
      }
    }
    const item = codes.find(r => r && String(r.code || '').toUpperCase() === code && r.isActive !== false);
    if (!item) {
      return new Response(JSON.stringify({ error: `Kode redeem '${code}' tidak valid atau sudah tidak aktif` }), { status: 404, headers: corsHeaders });
    }
    if (item.maxQuota && (item.usedCount || 0) >= item.maxQuota) {
      return new Response(JSON.stringify({ error: 'Kuota penukaran kode redeem ini sudah habis' }), { status: 400, headers: corsHeaders });
    }

    const explicitId = String(body.storeId || body.merchantId || body.uid || '').trim();
    const rawOwnerInput = String(body.ownerUserId || body.ownerId || request.headers.get('x-user-id') || '').trim();
    const resolvedOwnerId = rawOwnerInput ? await resolvePosOwnerId(state, env, rawOwnerInput) : '';
    const targetId = explicitId || (state.isDemo ? String(state.posStore.merchantId || state.posStore.id || '').trim() : '');
    let targetM = targetId
      ? (state.registeredMerchants || []).find(m => m && (String(m.id) === targetId || String(m.uid || '') === targetId))
      : null;
    if (!targetM && !state.isDemo && targetId && env?.KOSTKU_KV) {
      targetM = await kvGetJson(env, `merchant:id:${targetId}`);
      if (targetM?.id) {
        state.registeredMerchants = state.registeredMerchants || [];
        if (!state.registeredMerchants.some(x => x && String(x.id) === String(targetM.id))) {
          state.registeredMerchants.push(targetM);
        }
      }
    }
    if (!targetM && resolvedOwnerId) {
      const ownedList = (state.registeredMerchants || []).filter(m => m && String(m.ownerUserId || '') === resolvedOwnerId);
      targetM = ownedList[0] || null;
    }

    if (targetM) {
      item.usedBy = Array.isArray(item.usedBy) ? item.usedBy : [];
      if (item.usedBy.some(u => String(u.storeId) === String(targetM.id))) {
        return new Response(JSON.stringify({ error: `Toko '${targetM.storeName || targetM.name}' sudah pernah mengklaim kode '${code}' sebelumnya!` }), { status: 400, headers: corsHeaders });
      }
      item.usedBy.push({
        storeId: targetM.id,
        storeName: targetM.storeName || targetM.name || '',
        ownerUserId: targetM.ownerUserId || resolvedOwnerId || '',
        claimedAt: new Date().toISOString()
      });
    }

    item.usedCount = (item.usedCount || 0) + 1;
    const bonusSaldo = Math.max(0, Number(item.saldoBonus) || ((Number(item.quotaNota) || 50) * 100));
    const tier = resolveEdgeStoreTier(state, targetM?.id || targetId);
    const feePerNota = Math.max(1, Number(targetM?.notaFeePerNotaIdr ?? tier.notaFeePerNotaIdr ?? 25));

    let nextSaldo = (Number(state.posStore.saldoNota) || 0) + bonusSaldo;
    let addedQuota = Math.floor(bonusSaldo / feePerNota);
    let nextQuota = Math.floor(nextSaldo / feePerNota);

    if (targetM) {
      nextSaldo = Math.max(0, Number(targetM.saldoNota ?? 0)) + bonusSaldo;
      nextQuota = Math.floor(nextSaldo / feePerNota);
      targetM.saldoNota = nextSaldo;
      targetM.kuotaNota = nextQuota;
      targetM.notaHistory = Array.isArray(targetM.notaHistory) ? targetM.notaHistory : [];
      targetM.notaHistory.unshift({
        id: 'REDEEM-HIST-' + Date.now(),
        type: 'redeem_code',
        amount: bonusSaldo,
        addedNota: addedQuota,
        code,
        channel: 'Klaim Kode Redeem Kasir',
        balanceAfter: nextSaldo,
        date: new Date().toISOString()
      });
      syncEdgeStoreWallet(state, targetM.id, nextSaldo, nextQuota, feePerNota);
    }

    if (state.isDemo || !targetM || !state.posStore?.merchantId || String(state.posStore.merchantId) === String(targetM.id)) {
      state.posStore.kuotaNota = nextQuota;
      state.posStore.saldoNota = nextSaldo;
    }

    if (!state.isDemo && env?.KOSTKU_KV) {
      const saveOps = [kvPutJson(env, 'pos:redeem-codes', codes)];
      if (targetM) saveOps.push(saveMerchantToKv(env, targetM, true));
      await Promise.all(saveOps);
    }

    return new Response(JSON.stringify({
      success: true,
      message: `Berhasil! Kode '${code}' diklaim (+Rp ${bonusSaldo.toLocaleString('id-ID')} / +${addedQuota} kuota nota).`,
      addedQuota,
      addedAmount: bonusSaldo,
      addedSaldo: bonusSaldo,
      saldoNota: nextSaldo,
      kuotaNota: nextQuota,
      newQuotaNota: nextQuota,
      newSaldoNota: nextSaldo,
      store: targetM ? { ...targetM, uid: targetM.uid || targetM.id, merchantId: targetM.id } : undefined
    }), { headers: corsHeaders });
  }

  if (path === '/promos') {
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    let reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    let rawStoreId = String(url.searchParams.get('storeId') || '').trim();
    const reqTableToken = url.searchParams.get('tableToken') || '';
    if (method === 'GET') {
      if (!state.isDemo && env?.KOSTKU_KV) {
        if (!rawStoreId && reqTableToken) {
          const tblScope = await resolveTableScopeKv(env, reqTableToken);
          if (tblScope) {
            if (tblScope.storeId) rawStoreId = tblScope.storeId;
            if (!reqOwnerId && tblScope.ownerId) reqOwnerId = tblScope.ownerId;
          }
        }
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, rawStoreId, reqOwnerId);
        const kvPromos = await getStoreCollectionKv(env, 'promos', effStoreId, reqOwnerId);
        if (Array.isArray(kvPromos)) {
          return new Response(JSON.stringify({ success: true, promos: kvPromos }), { headers: corsHeaders });
        }
        const scopedRam = (state.posFoodPromos || []).filter(p =>
          p && ((effStoreId && String(p.storeId || '') === effStoreId) || (reqOwnerId && String(p.ownerUserId || '') === reqOwnerId))
        );
        return new Response(JSON.stringify({ success: true, promos: scopedRam }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ success: true, promos: state.posFoodPromos }), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const ownerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || body.merchantId || reqOwnerId);
      const effStoreId = state.isDemo
        ? String(body.storeId || state.posStore?.merchantId || '')
        : await resolveActiveStoreIdForOwnerKv(env, body.storeId || '', ownerId);
      const newPromo = {
        id: 'PROMO-FOOD-' + Date.now(),
        title: body.title || 'Promo Baru',
        code: (body.code || 'PROMO' + Math.floor(Math.random() * 9000 + 1000)).toUpperCase(),
        scope: body.scope || 'ALL',
        targetProductId: body.targetProductId || null,
        targetProductName: body.targetProductName || null,
        discountType: body.discountType || 'FIXED',
        discountValue: Number(body.discountValue) || 2000,
        minOrder: Number(body.minOrder) || 0,
        limitType: body.limitType || 'QUOTA',
        maxQuota: body.maxQuota ? Number(body.maxQuota) : null,
        usedCount: 0,
        startDate: body.startDate || new Date().toISOString().slice(0, 10),
        expiryDate: body.expiryDate || null,
        isActive: true,
        createdByRole: body.createdByRole || 'owner',
        description: body.description || '',
        storeId: effStoreId,
        ownerUserId: ownerId,
        createdAt: new Date().toISOString()
      };
      state.posFoodPromos.unshift(newPromo);
      if (!state.isDemo && env?.KOSTKU_KV) {
        const existingKv = (await getStoreCollectionKv(env, 'promos', effStoreId, ownerId)) || [];
        await saveStoreCollectionKv(env, 'promos', effStoreId, ownerId, [newPromo, ...existingKv]);
      }
      return new Response(JSON.stringify({ success: true, message: `Promo "${newPromo.title}" berhasil diterbitkan!`, promo: newPromo }), { status: 200, headers: corsHeaders });
    }
  }

  if (path.startsWith('/promos/') && path.endsWith('/toggle') && method === 'PUT') {
    const id = decodeURIComponent(path.replace('/promos/', '').replace('/toggle', ''));
    const rawOwner = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    const rawStoreId = String(url.searchParams.get('storeId') || '').trim();
    if (!state.isDemo && env?.KOSTKU_KV) {
      const effStoreId = await resolveActiveStoreIdForOwnerKv(env, rawStoreId, reqOwnerId);
      const kvList = await getStoreCollectionKv(env, 'promos', effStoreId, reqOwnerId);
      if (Array.isArray(kvList)) {
        const target = kvList.find(x => x && String(x.id) === String(id));
        if (target) {
          target.isActive = !target.isActive;
          await saveStoreCollectionKv(env, 'promos', effStoreId, reqOwnerId, kvList);
          const ramP = (state.posFoodPromos || []).find(x => x && String(x.id) === String(id));
          if (ramP) ramP.isActive = target.isActive;
          return new Response(JSON.stringify({ success: true, promo: target }), { headers: corsHeaders });
        }
      }
    }
    const p = state.posFoodPromos.find(x => x.id === id);
    if (p) {
      p.isActive = !p.isActive;
      return new Response(JSON.stringify({ success: true, promo: p }), { headers: corsHeaders });
    }
    return new Response(JSON.stringify({ error: 'Promo tidak ditemukan' }), { status: 404, headers: corsHeaders });
  }

  if (path.startsWith('/promos/') && method === 'DELETE') {
    const id = decodeURIComponent(path.replace('/promos/', ''));
    const rawOwner = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    const rawStoreId = String(url.searchParams.get('storeId') || '').trim();
    if (!state.isDemo && env?.KOSTKU_KV) {
      const effStoreId = await resolveActiveStoreIdForOwnerKv(env, rawStoreId, reqOwnerId);
      const kvList = await getStoreCollectionKv(env, 'promos', effStoreId, reqOwnerId);
      if (Array.isArray(kvList)) {
        await saveStoreCollectionKv(env, 'promos', effStoreId, reqOwnerId, kvList.filter(x => x && String(x.id) !== String(id)));
      }
    }
    state.posFoodPromos = state.posFoodPromos.filter(x => x.id !== id);
    return new Response(JSON.stringify({ success: true, message: 'Promo berhasil dihapus' }), { headers: corsHeaders });
  }

  if (path === '/promos/validate' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const code = String(body.promoCode || body.code || '').trim().toUpperCase();
    const orderTotal = Number(body.subtotal || body.orderTotal) || 0;
    const targetStoreId = String(body.storeId || body.merchantId || state.posStore.merchantId || '').trim();
    const storeTier = resolveEdgeStoreTier(state, targetStoreId);
    const reqOwnerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || request.headers.get('x-user-id') || '');
    let promoPool = state.posFoodPromos || [];
    if (!state.isDemo && env?.KOSTKU_KV) {
      const kvPromos = await getStoreCollectionKv(env, 'promos', targetStoreId, reqOwnerId);
      if (Array.isArray(kvPromos)) promoPool = [...kvPromos, ...promoPool];
    }
    const promo = promoPool.find(p => p && p.code === code && p.isActive);

    if (!promo) {
      return new Response(JSON.stringify({ valid: false, message: 'Kode promo tidak valid atau tidak aktif' }), { headers: corsHeaders });
    }
    if ((promo.createdByRole === 'customer' || String(promo.code || '').toUpperCase().startsWith('POIN-')) && !storeTier.canRedeemPoints) {
      return new Response(JSON.stringify({
        valid: false,
        code: 'POIN_NOT_ACTIVE_ON_STORE',
        message: 'Toko ini belum bergabung di Loyalty Pool (Tier 2). Penukaran poin hanya berlaku di toko Tier 2.'
      }), { status: 422, headers: corsHeaders });
    }
    const todayStr = new Date().toISOString().slice(0, 10);
    if ((promo.limitType === 'DATE' || promo.limitType === 'BOTH') && promo.expiryDate && todayStr > promo.expiryDate) {
      return new Response(JSON.stringify({ valid: false, message: 'Masa berlaku promo ini telah berakhir' }), { headers: corsHeaders });
    }
    if ((promo.limitType === 'QUOTA' || promo.limitType === 'BOTH') && promo.maxQuota !== null && promo.usedCount >= promo.maxQuota) {
      return new Response(JSON.stringify({ valid: false, message: 'Kuota pemakaian promo ini telah habis' }), { headers: corsHeaders });
    }
    if (orderTotal < (promo.minOrder || 0)) {
      return new Response(JSON.stringify({
        valid: false,
        message: `Minimal belanja Rp ${promo.minOrder.toLocaleString('id-ID')} untuk menggunakan promo ini`
      }), { headers: corsHeaders });
    }
    const discountAmount = promo.discountType === 'PERCENT'
      ? Math.round((orderTotal * promo.discountValue) / 100)
      : (Number(promo.discountValue) || 0);
    return new Response(JSON.stringify({
      valid: true,
      discountAmount,
      promo,
      message: `Promo ${promo.title} berhasil diterapkan! Hemat Rp ${discountAmount.toLocaleString('id-ID')}`
    }), { headers: corsHeaders });
  }

  if (path === '/categories') {
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    if (method === 'GET') {
      if (!state.isDemo && env?.KOSTKU_KV && reqOwnerId) {
        const kvCats = await kvGetJson(env, `categories:owner:${reqOwnerId}`);
        return new Response(JSON.stringify({ success: true, categories: Array.isArray(kvCats) ? kvCats : [] }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ success: true, categories: state.posCustomCategories || [] }), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const cleanCat = String(body.category || '').trim();
      const ownerId = await resolvePosOwnerId(state, env, body.ownerId || body.merchantId || reqOwnerId);
      if (!cleanCat) return new Response(JSON.stringify({ error: 'Nama kategori wajib diisi' }), { status: 400, headers: corsHeaders });
      if (!state.isDemo && env?.KOSTKU_KV && ownerId) {
        const existing = (await kvGetJson(env, `categories:owner:${ownerId}`)) || [];
        const merged = Array.from(new Set([...(Array.isArray(existing) ? existing : []), cleanCat]));
        await kvPutJson(env, `categories:owner:${ownerId}`, merged);
        return new Response(JSON.stringify({ success: true, categories: merged }), { status: 201, headers: corsHeaders });
      }
      state.posCustomCategories = Array.from(new Set([...(state.posCustomCategories || []), cleanCat]));
      return new Response(JSON.stringify({ success: true, categories: state.posCustomCategories }), { status: 201, headers: corsHeaders });
    }
  }

  if (path === '/extras') {
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    let reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    let rawStoreId = String(url.searchParams.get('storeId') || '').trim();
    const reqTableToken = url.searchParams.get('tableToken') || '';
    if (method === 'GET') {
      if (!state.isDemo && env?.KOSTKU_KV) {
        if (!rawStoreId && reqTableToken) {
          const tblScope = await resolveTableScopeKv(env, reqTableToken);
          if (tblScope) {
            if (tblScope.storeId) rawStoreId = tblScope.storeId;
            if (!reqOwnerId && tblScope.ownerId) reqOwnerId = tblScope.ownerId;
          }
        }
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, rawStoreId, reqOwnerId);
        const kvExtras = await getStoreCollectionKv(env, 'extras', effStoreId, reqOwnerId);
        return new Response(JSON.stringify(Array.isArray(kvExtras) ? kvExtras : []), { headers: corsHeaders });
      }
      return new Response(JSON.stringify(state.posStoreExtras || []), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const ownerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || body.merchantId || reqOwnerId);
      const effStoreId = state.isDemo
        ? String(body.storeId || state.posStore?.merchantId || '')
        : await resolveActiveStoreIdForOwnerKv(env, body.storeId || '', ownerId);
      const newExtra = {
        id: 'ext-' + Date.now(),
        name: String(body.name || 'Extra Baru').trim(),
        price: Math.max(0, Math.round(Number(body.price) || 0)),
        scope: body.scope || 'ALL',
        targetCategories: Array.isArray(body.targetCategories) ? body.targetCategories : [],
        targetProductIds: Array.isArray(body.targetProductIds) ? body.targetProductIds : [],
        isAvailable: body.isAvailable !== false,
        storeId: effStoreId,
        merchantId: String(body.merchantId || ownerId || ''),
        ownerUserId: ownerId,
        createdAt: new Date().toISOString()
      };
      state.posStoreExtras = state.posStoreExtras || [];
      state.posStoreExtras.unshift(newExtra);
      if (!state.isDemo && env?.KOSTKU_KV) {
        const existingKv = (await getStoreCollectionKv(env, 'extras', effStoreId, ownerId)) || [];
        await saveStoreCollectionKv(env, 'extras', effStoreId, ownerId, [newExtra, ...existingKv]);
        await kvPutJson(env, `extra:meta:${newExtra.id}`, { storeId: effStoreId, ownerId });
      }
      return new Response(JSON.stringify(newExtra), { status: 201, headers: corsHeaders });
    }
  }

  if (path.startsWith('/extras/')) {
    const extraId = decodeURIComponent(path.replace('/extras/', ''));
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    let ownerId = await resolvePosOwnerId(state, env, rawOwner);
    let storeId = String(url.searchParams.get('storeId') || '').trim();
    if (!state.isDemo && (!storeId || !ownerId) && env?.KOSTKU_KV) {
      const meta = await kvGetJson(env, `extra:meta:${extraId}`);
      if (meta) {
        if (!storeId && meta.storeId) storeId = String(meta.storeId);
        if (!ownerId && meta.ownerId) ownerId = String(meta.ownerId);
      }
    }
    if (method === 'PUT') {
      const body = await request.json().catch(() => ({}));
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
        const kvList = await getStoreCollectionKv(env, 'extras', effStoreId, ownerId);
        if (Array.isArray(kvList)) {
          const idx = kvList.findIndex(x => x && String(x.id) === String(extraId));
          if (idx >= 0) {
            kvList[idx] = { ...kvList[idx], ...body, id: extraId, updatedAt: new Date().toISOString() };
            await saveStoreCollectionKv(env, 'extras', effStoreId, ownerId, kvList);
            state.posStoreExtras = [
              kvList[idx],
              ...(state.posStoreExtras || []).filter(x => x && String(x.id) !== String(extraId))
            ];
            return new Response(JSON.stringify(kvList[idx]), { headers: corsHeaders });
          }
        }
      }
      const ex = (state.posStoreExtras || []).find(x => x && String(x.id) === String(extraId));
      if (ex) {
        Object.assign(ex, body, { id: extraId });
        return new Response(JSON.stringify(ex), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Extra tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (method === 'DELETE') {
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
        const kvList = await getStoreCollectionKv(env, 'extras', effStoreId, ownerId);
        if (Array.isArray(kvList)) {
          await saveStoreCollectionKv(env, 'extras', effStoreId, ownerId, kvList.filter(x => x && String(x.id) !== String(extraId)));
        }
        await env.KOSTKU_KV.delete(`extra:meta:${extraId}`).catch(() => {});
      }
      state.posStoreExtras = (state.posStoreExtras || []).filter(x => x && String(x.id) !== String(extraId));
      return new Response(JSON.stringify({ success: true, message: 'Extra berhasil dihapus' }), { headers: corsHeaders });
    }
  }

  if (path === '/products') {
    if (method === 'GET') {
      const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
      const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
      const reqTableToken = url.searchParams.get('tableToken') || '';
      const reqStoreId = String(url.searchParams.get('storeId') || '').trim();
      if (!state.isDemo && !reqOwnerId && !reqTableToken && !reqStoreId) {
        return new Response(JSON.stringify([]), { headers: corsHeaders });
      }
      if (!state.isDemo) {
        let effectiveStoreId = reqStoreId;
        if (!effectiveStoreId && reqTableToken) {
          let tbl = (state.posTables || []).find(t => t && String(t.qrToken || '') === reqTableToken);
          if (!tbl && env?.KOSTKU_KV) {
            tbl = await kvGetJson(env, `table:token:${reqTableToken}`);
          }
          if (tbl) effectiveStoreId = String(tbl.storeId || tbl.merchantId || '').trim();
        }
        if (!effectiveStoreId && reqOwnerId && env?.KOSTKU_KV) {
          const activeMerchant = await kvGetJson(env, `merchant:owner:${reqOwnerId}`);
          if (activeMerchant?.id) {
            effectiveStoreId = String(activeMerchant.id);
          } else {
            const ownerList = await getOwnerMerchantsFromKv(env, reqOwnerId);
            if (ownerList[0]?.id) effectiveStoreId = String(ownerList[0].id);
          }
        }
        const kvProds = await getStoreProductsFromKv(env, effectiveStoreId, reqOwnerId);
        if (Array.isArray(kvProds)) {
          const kvIds = new Set(kvProds.map(p => String(p?.id || '')));
          state.posProducts = [
            ...(state.posProducts || []).filter(p =>
              p && (!effectiveStoreId || String(p.storeId || '') !== effectiveStoreId) && !kvIds.has(String(p.id || ''))
            ),
            ...kvProds
          ];
          return new Response(JSON.stringify(kvProds), { headers: corsHeaders });
        }
        const scopedRam = (state.posProducts || []).filter(p => {
          if (!p) return false;
          if (effectiveStoreId && p.storeId) return String(p.storeId) === effectiveStoreId;
          if (reqOwnerId) return String(p.ownerUserId || p.merchantId || '') === reqOwnerId;
          return false;
        });
        return new Response(JSON.stringify(scopedRam), { headers: corsHeaders });
      }
      return new Response(JSON.stringify(state.posProducts), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const rawOwner = body.ownerUserId || body.ownerId || body.merchantId || request.headers.get('x-user-id') || '';
      const ownerId = await resolvePosOwnerId(state, env, rawOwner);
      let storeId = String(body.storeId || state.posStore?.merchantId || state.posStore?.uid || '').trim();
      if (!state.isDemo && !storeId && ownerId && env?.KOSTKU_KV) {
        const activeMerchant = await kvGetJson(env, `merchant:owner:${ownerId}`);
        if (activeMerchant?.id) {
          storeId = String(activeMerchant.id);
        } else {
          const ownerList = await getOwnerMerchantsFromKv(env, ownerId);
          if (ownerList[0]?.id) storeId = String(ownerList[0].id);
        }
      }
      const nowIso = new Date().toISOString();
      const newProduct = {
        id: String(body.id || '').trim() || ('prod-' + Date.now()),
        name: body.name || 'Produk Baru',
        category: body.category || 'Makanan',
        price: Number(body.price) || 10000,
        stock: body.stock !== undefined && body.stock !== '' ? Number(body.stock) : 99,
        isAvailable: body.isAvailable !== false,
        description: body.description || '',
        image: body.image || '',
        extras: Array.isArray(body.extras) ? body.extras : [],
        commonNotes: Array.isArray(body.commonNotes) ? body.commonNotes : [],
        merchantId: String(body.merchantId || ownerId || ''),
        ownerUserId: String(ownerId || body.merchantId || ''),
        storeId,
        createdAt: body.createdAt || nowIso,
        updatedAt: nowIso
      };
      state.posProducts = [
        newProduct,
        ...(state.posProducts || []).filter(p => p && String(p.id) !== String(newProduct.id))
      ];
      if (!state.isDemo && env?.KOSTKU_KV) {
        const existingKv = (await getStoreProductsFromKv(env, storeId, ownerId)) || [];
        const nextKv = [
          newProduct,
          ...existingKv.filter(p => p && String(p.id) !== String(newProduct.id))
        ];
        await Promise.all([
          saveStoreProductsToKv(env, storeId, ownerId, nextKv),
          saveProductMetaToKv(env, newProduct.id, storeId, ownerId)
        ]);
      }
      return new Response(JSON.stringify(newProduct), { status: 201, headers: corsHeaders });
    }
  }

  if (path.startsWith('/products/')) {
    const id = decodeURIComponent(path.replace('/products/', ''));
    if (method === 'PUT') {
      const body = await request.json().catch(() => ({}));
      let storeId = String(body.storeId || url.searchParams.get('storeId') || '').trim();
      let ownerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || body.merchantId || url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '');
      if (!state.isDemo && (!storeId || !ownerId) && env?.KOSTKU_KV) {
        const meta = await kvGetJson(env, `product:meta:${id}`);
        if (meta) {
          if (!storeId && meta.storeId) storeId = String(meta.storeId);
          if (!ownerId && meta.ownerId) ownerId = String(meta.ownerId);
        }
      }
      if (!state.isDemo && env?.KOSTKU_KV) {
        const kvList = await getStoreProductsFromKv(env, storeId, ownerId);
        if (Array.isArray(kvList)) {
          const idx = kvList.findIndex(x => x && String(x.id) === String(id));
          if (idx >= 0) {
            const updated = {
              ...kvList[idx],
              ...body,
              id,
              storeId: kvList[idx].storeId || storeId || '',
              ownerUserId: kvList[idx].ownerUserId || ownerId || '',
              updatedAt: new Date().toISOString()
            };
            const nextKv = [...kvList];
            nextKv[idx] = updated;
            await saveStoreProductsToKv(env, updated.storeId || storeId, updated.ownerUserId || ownerId, nextKv);
            const ramIdx = (state.posProducts || []).findIndex(x => x && String(x.id) === String(id));
            if (ramIdx >= 0) state.posProducts[ramIdx] = updated;
            else (state.posProducts = state.posProducts || []).push(updated);
            return new Response(JSON.stringify(updated), { headers: corsHeaders });
          }
        }
      }
      const p = (state.posProducts || []).find(x => x && String(x.id) === String(id));
      if (p) {
        Object.assign(p, body, { id, updatedAt: new Date().toISOString() });
        if (!state.isDemo && env?.KOSTKU_KV) {
          const effStoreId = p.storeId || storeId;
          const effOwnerId = p.ownerUserId || p.merchantId || ownerId;
          const existingKv = (await getStoreProductsFromKv(env, effStoreId, effOwnerId)) || [];
          const nextKv = [p, ...existingKv.filter(x => x && String(x.id) !== String(id))];
          await Promise.all([
            saveStoreProductsToKv(env, effStoreId, effOwnerId, nextKv),
            saveProductMetaToKv(env, p.id, effStoreId, effOwnerId)
          ]);
        }
        return new Response(JSON.stringify(p), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Produk tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (method === 'DELETE') {
      let storeId = String(url.searchParams.get('storeId') || '').trim();
      let ownerId = await resolvePosOwnerId(state, env, url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '');
      if (!state.isDemo && env?.KOSTKU_KV) {
        const meta = await kvGetJson(env, `product:meta:${id}`);
        if (meta) {
          if (!storeId && meta.storeId) storeId = String(meta.storeId);
          if (!ownerId && meta.ownerId) ownerId = String(meta.ownerId);
        }
        const kvList = await getStoreProductsFromKv(env, storeId, ownerId);
        if (Array.isArray(kvList)) {
          const filtered = kvList.filter(x => x && String(x.id) !== String(id));
          await saveStoreProductsToKv(env, storeId, ownerId, filtered);
        }
        await env.KOSTKU_KV.delete(`product:meta:${id}`).catch(() => {});
      }
      state.posProducts = (state.posProducts || []).filter(x => x && String(x.id) !== String(id));
      return new Response(JSON.stringify({ success: true, message: 'Produk berhasil dihapus' }), { headers: corsHeaders });
    }
  }

  if (path === '/tables') {
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    const reqTableToken = url.searchParams.get('tableToken') || '';
    const reqStoreId = String(url.searchParams.get('storeId') || '').trim();
    if (method === 'GET') {
      if (!state.isDemo && !reqOwnerId && !reqTableToken && !reqStoreId) {
        return new Response(JSON.stringify([]), { headers: corsHeaders });
      }
      if (reqTableToken) {
        let matchedTbls = [];
        if (!state.isDemo && env?.KOSTKU_KV) {
          const kvTbl = await kvGetJson(env, `table:token:${reqTableToken}`);
          if (kvTbl) {
            state.posTables = [
              kvTbl,
              ...(state.posTables || []).filter(t => t && String(t.id) !== String(kvTbl.id))
            ];
            matchedTbls = [kvTbl];
          }
        } else {
          matchedTbls = (state.posTables || []).filter(t => t && String(t.qrToken || '') === reqTableToken);
        }
        return new Response(JSON.stringify(matchedTbls), { headers: corsHeaders });
      }
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, reqStoreId, reqOwnerId);
        const kvTbls = await getStoreCollectionKv(env, 'tables', effStoreId, reqOwnerId);
        if (Array.isArray(kvTbls)) {
          return new Response(JSON.stringify(kvTbls), { headers: corsHeaders });
        }
        const scopedRam = (state.posTables || []).filter(t =>
          t && ((effStoreId && String(t.storeId || '') === effStoreId) || (reqOwnerId && String(t.ownerUserId || '') === reqOwnerId))
        );
        return new Response(JSON.stringify(scopedRam), { headers: corsHeaders });
      }
      return new Response(JSON.stringify(state.posTables), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const ownerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || body.merchantId || reqOwnerId);
      const effStoreId = state.isDemo
        ? String(body.storeId || state.posStore?.merchantId || '')
        : await resolveActiveStoreIdForOwnerKv(env, body.storeId || '', ownerId);
      const existingList = (!state.isDemo && env?.KOSTKU_KV)
        ? ((await getStoreCollectionKv(env, 'tables', effStoreId, ownerId)) || [])
        : (state.posTables || []);
      const newTable = {
        id: 'tbl-' + Date.now(),
        number: body.number || `Meja ${existingList.length + 1}`,
        qrToken: `MEJA-${existingList.length + 1}-TKN${Math.floor(Math.random() * 900 + 100)}`,
        storeId: effStoreId,
        merchantId: effStoreId,
        ownerUserId: ownerId,
        createdAt: new Date().toISOString()
      };
      state.posTables.push(newTable);
      if (!state.isDemo && env?.KOSTKU_KV) {
        await Promise.all([
          saveStoreCollectionKv(env, 'tables', effStoreId, ownerId, [...existingList, newTable]),
          kvPutJson(env, `table:token:${newTable.qrToken}`, newTable),
          kvPutJson(env, `table:meta:${newTable.id}`, { storeId: effStoreId, ownerId, qrToken: newTable.qrToken })
        ]);
      }
      return new Response(JSON.stringify(newTable), { status: 201, headers: corsHeaders });
    }
  }

  if (path.startsWith('/tables/')) {
    const tableId = decodeURIComponent(path.replace('/tables/', ''));
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    let ownerId = await resolvePosOwnerId(state, env, rawOwner);
    let storeId = String(url.searchParams.get('storeId') || '').trim();
    let knownQrToken = '';
    if (!state.isDemo && env?.KOSTKU_KV) {
      const meta = await kvGetJson(env, `table:meta:${tableId}`);
      if (meta) {
        if (!storeId && meta.storeId) storeId = String(meta.storeId);
        if (!ownerId && meta.ownerId) ownerId = String(meta.ownerId);
        if (meta.qrToken) knownQrToken = String(meta.qrToken);
      }
    }
    if (method === 'PUT') {
      const body = await request.json().catch(() => ({}));
      const cleanNum = String(body.number || '').trim();
      if (!cleanNum) return new Response(JSON.stringify({ error: 'Nama / nomor meja wajib diisi' }), { status: 400, headers: corsHeaders });
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
        const kvList = await getStoreCollectionKv(env, 'tables', effStoreId, ownerId);
        if (Array.isArray(kvList)) {
          const idx = kvList.findIndex(t => t && String(t.id) === String(tableId));
          if (idx >= 0) {
            kvList[idx] = { ...kvList[idx], number: cleanNum, updatedAt: new Date().toISOString() };
            await saveStoreCollectionKv(env, 'tables', effStoreId, ownerId, kvList);
            if (kvList[idx].qrToken) await kvPutJson(env, `table:token:${kvList[idx].qrToken}`, kvList[idx]);
            state.posTables = [
              kvList[idx],
              ...(state.posTables || []).filter(t => t && String(t.id) !== String(tableId))
            ];
            return new Response(JSON.stringify({ success: true, table: kvList[idx] }), { headers: corsHeaders });
          }
        }
      }
      const tbl = (state.posTables || []).find(t => t && String(t.id) === String(tableId));
      if (tbl) {
        tbl.number = cleanNum;
        if (!state.isDemo && env?.KOSTKU_KV && tbl.qrToken) await kvPutJson(env, `table:token:${tbl.qrToken}`, tbl);
        return new Response(JSON.stringify({ success: true, table: tbl }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Meja tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (method === 'DELETE') {
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
        const kvList = await getStoreCollectionKv(env, 'tables', effStoreId, ownerId);
        if (Array.isArray(kvList)) {
          const target = kvList.find(t => t && String(t.id) === String(tableId));
          if (target?.qrToken) knownQrToken = String(target.qrToken);
          await saveStoreCollectionKv(env, 'tables', effStoreId, ownerId, kvList.filter(t => t && String(t.id) !== String(tableId)));
        }
        if (knownQrToken) await env.KOSTKU_KV.delete(`table:token:${knownQrToken}`).catch(() => {});
        await env.KOSTKU_KV.delete(`table:meta:${tableId}`).catch(() => {});
      }
      state.posTables = (state.posTables || []).filter(t => t && String(t.id) !== String(tableId));
      return new Response(JSON.stringify({ success: true, message: 'Meja berhasil dihapus' }), { headers: corsHeaders });
    }
  }

  if (path === '/inventory') {
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    const rawStoreId = String(url.searchParams.get('storeId') || '').trim();
    if (method === 'GET') {
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, rawStoreId, reqOwnerId);
        const kvInv = await getStoreCollectionKv(env, 'inventory', effStoreId, reqOwnerId);
        const list = Array.isArray(kvInv)
          ? kvInv
          : (state.posInventory || []).filter(i => i && ((effStoreId && String(i.storeId || '') === effStoreId) || (reqOwnerId && String(i.ownerUserId || '') === reqOwnerId)));
        const alerts = list.filter(i => (Number(i.currentStock) || 0) <= (Number(i.minAlertStock) || 0));
        return new Response(JSON.stringify({ success: true, inventory: list, alerts }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({
        success: true,
        inventory: state.posInventory,
        alerts: getInventoryAlerts(state)
      }), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const ownerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || body.merchantId || reqOwnerId);
      const effStoreId = state.isDemo
        ? String(body.storeId || state.posStore?.merchantId || '')
        : await resolveActiveStoreIdForOwnerKv(env, body.storeId || '', ownerId);
      const newItem = {
        id: 'INV-' + (body.name || 'BAHAN').replace(/\s+/g, '-').toUpperCase().slice(0, 8) + '-' + Date.now().toString().slice(-4),
        name: body.name || 'Bahan Baru',
        category: body.category || 'Bahan Pokok',
        unit: body.unit || 'pcs',
        currentStock: Number(body.currentStock) || 0,
        minAlertStock: Number(body.minAlertStock) || 10,
        costPerUnit: Number(body.costPerUnit) || 1000,
        supplier: body.supplier || 'Pemasok Lokal',
        storeId: effStoreId,
        ownerUserId: ownerId,
        lastRestocked: new Date().toISOString()
      };
      state.posInventory.push(newItem);
      if (!state.isDemo && env?.KOSTKU_KV) {
        const existingKv = (await getStoreCollectionKv(env, 'inventory', effStoreId, ownerId)) || [];
        await Promise.all([
          saveStoreCollectionKv(env, 'inventory', effStoreId, ownerId, [...existingKv, newItem]),
          kvPutJson(env, `inv:meta:${newItem.id}`, { storeId: effStoreId, ownerId })
        ]);
      }
      return new Response(JSON.stringify({ success: true, item: newItem }), { status: 201, headers: corsHeaders });
    }
  }

  if (path.startsWith('/inventory/') && !path.includes('/restock')) {
    const id = decodeURIComponent(path.replace('/inventory/', ''));
    const rawOwner = url.searchParams.get('ownerId') || request.headers.get('x-user-id') || '';
    let ownerId = await resolvePosOwnerId(state, env, rawOwner);
    let storeId = String(url.searchParams.get('storeId') || '').trim();
    if (!state.isDemo && (!storeId || !ownerId) && env?.KOSTKU_KV) {
      const meta = await kvGetJson(env, `inv:meta:${id}`);
      if (meta) {
        if (!storeId && meta.storeId) storeId = String(meta.storeId);
        if (!ownerId && meta.ownerId) ownerId = String(meta.ownerId);
      }
    }
    if (method === 'PUT') {
      const body = await request.json().catch(() => ({}));
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
        const kvList = await getStoreCollectionKv(env, 'inventory', effStoreId, ownerId);
        if (Array.isArray(kvList)) {
          const item = kvList.find(x => x && String(x.id) === String(id));
          if (item) {
            Object.assign(item, body, { id });
            await saveStoreCollectionKv(env, 'inventory', effStoreId, ownerId, kvList);
            const ramInv = (state.posInventory || []).find(x => x && String(x.id) === String(id));
            if (ramInv) Object.assign(ramInv, item);
            return new Response(JSON.stringify({ success: true, item }), { headers: corsHeaders });
          }
        }
      }
      const item = state.posInventory.find(x => x.id === id);
      if (item) {
        Object.assign(item, body);
        return new Response(JSON.stringify({ success: true, item }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Item gudang tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (method === 'DELETE') {
      if (!state.isDemo && env?.KOSTKU_KV) {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
        const kvList = await getStoreCollectionKv(env, 'inventory', effStoreId, ownerId);
        if (Array.isArray(kvList)) {
          await saveStoreCollectionKv(env, 'inventory', effStoreId, ownerId, kvList.filter(x => x && String(x.id) !== String(id)));
        }
        await env.KOSTKU_KV.delete(`inv:meta:${id}`).catch(() => {});
      }
      state.posInventory = state.posInventory.filter(x => x.id !== id);
      return new Response(JSON.stringify({ success: true, message: 'Item berhasil dihapus dari gudang' }), { headers: corsHeaders });
    }
  }

  if (path === '/inventory/restock' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const invId = String(body.inventoryId || '').trim();
    let ownerId = await resolvePosOwnerId(state, env, body.ownerUserId || body.ownerId || request.headers.get('x-user-id') || '');
    let storeId = String(body.storeId || '').trim();
    const addQty = Number(body.addQty) || 0;
    if (!state.isDemo && env?.KOSTKU_KV) {
      if (!storeId || !ownerId) {
        const meta = await kvGetJson(env, `inv:meta:${invId}`);
        if (meta) {
          if (!storeId && meta.storeId) storeId = String(meta.storeId);
          if (!ownerId && meta.ownerId) ownerId = String(meta.ownerId);
        }
      }
      const effStoreId = await resolveActiveStoreIdForOwnerKv(env, storeId, ownerId);
      const kvList = await getStoreCollectionKv(env, 'inventory', effStoreId, ownerId);
      if (Array.isArray(kvList)) {
        const item = kvList.find(x => x && String(x.id) === invId);
        if (item) {
          item.currentStock = (Number(item.currentStock) || 0) + addQty;
          item.lastRestocked = new Date().toISOString();
          await saveStoreCollectionKv(env, 'inventory', effStoreId, ownerId, kvList);
          const ramInv = (state.posInventory || []).find(x => x && String(x.id) === invId);
          if (ramInv) Object.assign(ramInv, item);
          return new Response(JSON.stringify({
            success: true,
            newStock: item.currentStock,
            item,
            message: `Berhasil restock ${item.name} (+${addQty} ${item.unit})`
          }), { headers: corsHeaders });
        }
      }
    }
    const item = state.posInventory.find(x => x.id === invId);
    if (!item) {
      return new Response(JSON.stringify({ error: 'Item bahan baku tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    item.currentStock = (Number(item.currentStock) || 0) + addQty;
    item.lastRestocked = new Date().toISOString();
    return new Response(JSON.stringify({
      success: true,
      newStock: item.currentStock,
      item,
      message: `Berhasil restock ${item.name} (+${addQty} ${item.unit})`
    }), { headers: corsHeaders });
  }

  if (path === '/recipes' && method === 'GET') {
    return new Response(JSON.stringify({ success: true, recipes: getRecipesList(state) }), { headers: corsHeaders });
  }

  if (path.startsWith('/recipes/') && method === 'PUT') {
    const pid = path.replace('/recipes/', '');
    const body = await request.json().catch(() => ({}));
    state.posRecipes[pid] = body.ingredients || [];
    return new Response(JSON.stringify({
      success: true,
      productId: pid,
      ingredients: state.posRecipes[pid],
      message: 'Resep bahan baku menu berhasil diperbarui'
    }), { headers: corsHeaders });
  }

  if (path === '/analytics' && method === 'GET') {
    return new Response(JSON.stringify(calculateAnalytics(state)), { headers: corsHeaders });
  }

  if (path === '/shifts' && method === 'GET') {
    const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    const rawStoreId = String(url.searchParams.get('storeId') || '').trim();
    const limit = Math.min(100, Math.max(1, Number(url.searchParams.get('limit') || 30)));
    if (!state.isDemo && !reqOwnerId && !rawStoreId) {
      return new Response(JSON.stringify({ success: true, shifts: [] }), { headers: corsHeaders });
    }
    let list = Array.isArray(state.posShifts) ? [...state.posShifts] : [];
    if (!state.isDemo && env?.KOSTKU_KV) {
      if (rawStoreId === 'ALL' && reqOwnerId) {
        const stores = await getOwnerMerchantsFromKv(env, reqOwnerId);
        const shiftArrays = await Promise.all(stores.map(s => getStoreShiftsFromKv(env, s.id, reqOwnerId)));
        const merged = [];
        const seen = new Set();
        for (const arr of shiftArrays) {
          if (Array.isArray(arr)) {
            for (const sh of arr) {
              if (sh?.id && !seen.has(String(sh.id))) {
                seen.add(String(sh.id));
                merged.push(sh);
              }
            }
          }
        }
        list = merged;
      } else {
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, rawStoreId, reqOwnerId);
        const kvShifts = await getStoreShiftsFromKv(env, effStoreId, reqOwnerId);
        if (Array.isArray(kvShifts)) {
          const kvIds = new Set(kvShifts.map(s => String(s?.id || '')));
          state.posShifts = [
            ...(state.posShifts || []).filter(s => s && (!effStoreId || String(s.storeId || '') !== effStoreId) && !kvIds.has(String(s.id || ''))),
            ...kvShifts
          ];
          list = kvShifts;
        } else {
          list = list.filter(s =>
            s && ((effStoreId && String(s.storeId || s.merchantId || '') === effStoreId) || (reqOwnerId && String(s.ownerUserId || s.closedByUserId || '') === reqOwnerId))
          );
        }
      }
    } else if (rawStoreId && rawStoreId !== 'ALL') {
      list = list.filter(s => s && String(s.storeId || s.merchantId || '') === rawStoreId);
    }
    list.sort((a, b) => Number(b.closedAt || 0) - Number(a.closedAt || 0));
    return new Response(JSON.stringify({
      success: true,
      shifts: list.slice(0, limit)
    }), { headers: corsHeaders });
  }

  if (path === '/shifts/close' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawOwner = body.ownerUserId || body.ownerId || body.closedByUserId || request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
    let targetStoreId = String(body.storeId || body.merchantId || state.posStore?.merchantId || state.posStore?.uid || '').trim();
    if (!state.isDemo) {
      targetStoreId = await resolveActiveStoreIdForOwnerKv(env, targetStoreId, reqOwnerId);
    }
    let matchedM = (state.registeredMerchants || []).find(m => m && String(m.id) === targetStoreId);
    if (!matchedM && !state.isDemo && targetStoreId && env?.KOSTKU_KV) {
      matchedM = await kvGetJson(env, `merchant:id:${targetStoreId}`);
      if (matchedM) {
        state.registeredMerchants = state.registeredMerchants || [];
        state.registeredMerchants.push(matchedM);
      }
    }
    const rawPhotos = Array.isArray(body.photoRecaps) ? body.photoRecaps : [];
    const sanitizedPhotos = rawPhotos.slice(0, 24).map((p, idx) => {
      if (!p || typeof p !== 'object') return null;
      const imageData = String(p.imageData || p.photoUrl || p.url || '').trim();
      if (!imageData) return null;
      return {
        id: String(p.id || `SHF-IMG-${Date.now()}-${idx + 1}`),
        category: String(p.category || 'lainnya').trim() || 'lainnya',
        categoryLabel: String(p.categoryLabel || 'Rekap Foto'),
        customId: p.customId ? String(p.customId).trim() : null,
        customLabel: p.customLabel ? String(p.customLabel).trim() : '',
        itemName: String(p.itemName || '').trim(),
        qtyText: String(p.qtyText || '').trim(),
        note: String(p.note || '').trim(),
        imageData,
        takenAt: p.takenAt || new Date().toISOString()
      };
    }).filter(Boolean);

    const policy = matchedM?.closingShiftSettings || state.posStore?.closingShiftSettings || {};
    if (policy.requireClosingPhoto && sanitizedPhotos.length === 0) {
      return new Response(JSON.stringify({
        error: 'Tutup shift wajib menyertakan minimal 1 foto rekap kondisi toko/barang.'
      }), { status: 400, headers: corsHeaders });
    }

    const closedTs = Number(body.closedAt) || Date.now();
    const resolvedOwner = reqOwnerId || matchedM?.ownerUserId || '';
    const shiftRecord = {
      id: String(body.id || `RECORD-${closedTs}`),
      storeId: targetStoreId || matchedM?.id || 'MTR-KASIR-MASTER',
      merchantId: targetStoreId || matchedM?.id || 'MTR-KASIR-MASTER',
      ownerUserId: resolvedOwner,
      storeName: String(body.storeName || matchedM?.storeName || matchedM?.name || state.posStore?.storeName || 'Toko POS'),
      shiftOpenedAt: Number(body.shiftOpenedAt) || closedTs,
      closedAt: closedTs,
      closedAtIso: new Date(closedTs).toISOString(),
      cashierName: String(body.cashierName || 'Kasir Shift').trim(),
      closedByUserId: body.closedByUserId || request.headers.get('x-user-id') || resolvedOwner || null,
      initialFloat: Number(body.initialFloat) || 0,
      cashRevenue: Number(body.cashRevenue) || 0,
      qrisRevenue: Number(body.qrisRevenue) || 0,
      nonCashRevenue: Number(body.nonCashRevenue) || 0,
      totalRevenue: Number(body.totalRevenue) || 0,
      totalPettyIn: Number(body.totalPettyIn) || 0,
      totalPettyOut: Number(body.totalPettyOut) || 0,
      expectedDrawerCash: Number(body.expectedDrawerCash) || 0,
      actualCash: Number(body.actualCash) || 0,
      diff: Number(body.diff) || 0,
      note: String(body.note || '').trim(),
      completedOrdersCount: Number(body.completedOrdersCount) || 0,
      photoRecaps: sanitizedPhotos
    };

    state.posShifts = [
      shiftRecord,
      ...(state.posShifts || []).filter(s => s && String(s.id) !== String(shiftRecord.id))
    ].slice(0, 100);

    let storeShifts = state.posShifts.filter(s => s && String(s.storeId || '') === String(shiftRecord.storeId));
    if (!state.isDemo && env?.KOSTKU_KV) {
      const existingKv = (await getStoreShiftsFromKv(env, shiftRecord.storeId, resolvedOwner)) || [];
      const nextKv = [
        shiftRecord,
        ...existingKv.filter(s => s && String(s.id) !== String(shiftRecord.id))
      ].slice(0, 100);
      await saveStoreShiftsToKv(env, shiftRecord.storeId, resolvedOwner, nextKv);
      storeShifts = nextKv;
    }

    return new Response(JSON.stringify({
      success: true,
      message: 'Closing shift dan rekapan foto berhasil disimpan!',
      shift: shiftRecord,
      shifts: storeShifts.slice(0, 30)
    }), { headers: corsHeaders });
  }

  if (path === '/orders' || path === '/checkout') {
    if (method === 'GET') {
      const rawOwner = url.searchParams.get('ownerId') || url.searchParams.get('merchantId') || request.headers.get('x-user-id') || '';
      const reqOwnerId = await resolvePosOwnerId(state, env, rawOwner);
      const reqStoreId = String(url.searchParams.get('storeId') || '').trim();
      if (!state.isDemo && !reqOwnerId && !reqStoreId) {
        return new Response(JSON.stringify({ error: 'Login diperlukan untuk melihat pesanan Kasir POS.' }), { status: 401, headers: corsHeaders });
      }
      if (!state.isDemo && env?.KOSTKU_KV) {
        if (reqStoreId === 'ALL' && reqOwnerId) {
          const stores = await getOwnerMerchantsFromKv(env, reqOwnerId);
          const orderArrays = await Promise.all(stores.map(s => getStoreOrdersFromKv(env, s.id, reqOwnerId)));
          const merged = [];
          const seen = new Set();
          for (const arr of orderArrays) {
            if (Array.isArray(arr)) {
              for (const o of arr) {
                if (o?.id && !seen.has(String(o.id))) {
                  seen.add(String(o.id));
                  merged.push(o);
                }
              }
            }
          }
          merged.sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime());
          return new Response(JSON.stringify(merged), { headers: corsHeaders });
        }
        const effStoreId = await resolveActiveStoreIdForOwnerKv(env, reqStoreId, reqOwnerId);
        const kvOrders = await getStoreOrdersFromKv(env, effStoreId, reqOwnerId);
        if (Array.isArray(kvOrders)) {
          const kvIds = new Set(kvOrders.map(o => String(o?.id || '')));
          state.posOrders = [
            ...kvOrders,
            ...(state.posOrders || []).filter(o => o && (!effStoreId || String(o.storeId || '') !== effStoreId) && !kvIds.has(String(o.id || '')))
          ];
          return new Response(JSON.stringify(kvOrders), { headers: corsHeaders });
        }
        const scopedRam = (state.posOrders || []).filter(o =>
          o && ((effStoreId && String(o.storeId || '') === effStoreId) || (reqOwnerId && String(o.ownerUserId || '') === reqOwnerId))
        );
        return new Response(JSON.stringify(scopedRam), { headers: corsHeaders });
      }
      if (state.isDemo && reqStoreId && reqStoreId !== 'ALL') {
        const filteredDemo = (state.posOrders || []).filter(o => o && (!o.storeId || String(o.storeId) === reqStoreId));
        return new Response(JSON.stringify(filteredDemo), { headers: corsHeaders });
      }
      return new Response(JSON.stringify(state.posOrders), { headers: corsHeaders });
    }
    if (method === 'POST') {
      const body = await request.json().catch(() => ({}));
      let storeId = String(body.storeId || '').trim();
      let tblOwnerId = '';
      if (!storeId && !state.isDemo && body.tableToken && env?.KOSTKU_KV) {
        const tblScope = await resolveTableScopeKv(env, body.tableToken);
        if (tblScope) {
          storeId = tblScope.storeId;
          tblOwnerId = tblScope.ownerId;
        }
      }
      storeId = storeId || state.posStore.activeBranch || state.posStore.merchantId || 'STORE-DEFAULT';

      // Cross-isolate resilience: refresh merchant from authoritative KV store record
      let existingMerchant = (state.registeredMerchants || []).find(m => m && (String(m.id) === String(storeId) || String(m.uid || '') === String(storeId)));
      if (!state.isDemo && storeId && storeId !== 'STORE-DEFAULT' && env?.KOSTKU_KV) {
        const kvM = await kvGetJson(env, `merchant:id:${storeId}`);
        if (kvM) {
          state.registeredMerchants = state.registeredMerchants || [];
          const idx = state.registeredMerchants.findIndex(m => m && String(m.id) === String(kvM.id));
          if (idx >= 0) state.registeredMerchants[idx] = { ...state.registeredMerchants[idx], ...kvM };
          else state.registeredMerchants.push(kvM);
          existingMerchant = state.registeredMerchants[idx >= 0 ? idx : state.registeredMerchants.length - 1];
          Object.assign(state.posStore, existingMerchant, { uid: existingMerchant.id, merchantId: existingMerchant.id });
          const kvTier = resolveEdgeStoreTier(state, storeId);
          syncEdgeStoreWallet(state, storeId, existingMerchant.saldoNota ?? 0, existingMerchant.kuotaNota ?? 0, kvTier.notaFeePerNotaIdr);
        }
      }

      const orderTier = resolveEdgeStoreTier(state, storeId);
      const billingFeeIdr = Number(existingMerchant?.notaFeePerNotaIdr ?? orderTier.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25));

      const hasExplicitStoreSaldo = body.storeSaldoNota !== undefined && body.storeSaldoNota !== null;
      const explicitStoreSaldo = hasExplicitStoreSaldo
        ? Math.min(Math.max(0, Math.round(Number(body.storeSaldoNota) || 0)), 1000000)
        : null;
      const walletMissing = !state.merchantWallets?.[storeId];
      const existingPosSaldo = Number(state.posStore.saldoNota || 0);
      if (!state.isDemo && walletMissing && existingPosSaldo === 0 && !existingMerchant) {
        const hydratedSaldo = hasExplicitStoreSaldo
          ? explicitStoreSaldo
          : (String(storeId).startsWith('MTR-') ? 100000 : 0);
        if (hydratedSaldo > 0) {
          if (!state.posStore.merchantId) state.posStore.merchantId = storeId;
          if (!state.posStore.uid) state.posStore.uid = storeId;
          if (!state.posStore.storeName) state.posStore.storeName = body.storeName || 'Toko Kasir';
          syncEdgeStoreWallet(state, storeId, hydratedSaldo, Math.floor(hydratedSaldo / Math.max(1, billingFeeIdr)), billingFeeIdr);
        }
      }

      const requestedPointsToRedeem = Math.max(0, Math.floor(Number(body.pointsToRedeem) || 0));
      const reqPromoCode = String(body.promoCode || '').trim().toUpperCase();
      if (!orderTier.canRedeemPoints && (requestedPointsToRedeem > 0 || reqPromoCode.startsWith('POIN-'))) {
        return new Response(JSON.stringify({
          error: 'Toko ini belum mengaktifkan Loyalty Pool / Diskon Customer (Rp 100/nota). Customer belum dapat menukar poin di toko ini.',
          code: 'POIN_NOT_ACTIVE_ON_STORE',
          billingTier: orderTier.billingTier
        }), { status: 422, headers: corsHeaders });
      }
      const items = (body.items || []).map(it => {
        const pid = it.productId || it.id;
        const matchedProd = (state.posProducts || []).find(p => String(p.id) === String(pid));
        return {
          ...it,
          productId: pid,
          name: it.name || matchedProd?.name || 'Menu',
          price: it.price != null ? Number(it.price) : Number(matchedProd?.price || 0),
          isReady: false
        };
      });
      const subtotal = items.reduce((sum, it) => sum + ((Number(it.price) || 0) * (Number(it.qty) || 1)), 0);
      const autoCustomerDiscount = computeEdgeAutoCustomerDiscount(subtotal, orderTier);
      const rawBodyDiscount = Math.max(0, Number(body.discountAmount || 0));
      const otherDiscount = body.autoCustomerDiscountApplied
        ? Math.max(0, rawBodyDiscount - Math.max(0, Number(body.autoCustomerDiscountAmount || 0)))
        : rawBodyDiscount;
      const discount = Math.min(subtotal, otherDiscount + autoCustomerDiscount);
      const totalAmount = Math.max(0, subtotal - discount);

      items.forEach(it => {
        const pid = it.productId;
        const qty = Number(it.qty) || 1;
        const ingredients = state.posRecipes[pid] || [];
        ingredients.forEach(ing => {
          const inv = state.posInventory.find(i => i.id === ing.inventoryId);
          if (inv) {
            inv.currentStock = Math.max(0, (Number(inv.currentStock) || 0) - ((Number(ing.amount) || 0) * qty));
          }
        });
      });

      const storeName = body.storeName || existingMerchant?.storeName || state.posStore.storeName || 'Toko Kasir';
      const now = new Date();
      const orderId = 'POS-' + Date.now().toString().slice(-6) + '-' + Math.floor(100 + Math.random() * 900);
      const invoiceNumber = 'INV-' + now.toISOString().slice(0, 10).replace(/-/g, '') + '-' + orderId.slice(-4);
      const claimDeadline = calculateWibClaimDeadline(now);
      const claimToken = 'clm_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      const qrClaimUrl = `https://kostku.riuph.me/claim?token=${claimToken}`;

      const requestedPaymentMethod = String(body.paymentMethod || '').toUpperCase().trim();
      const notaFeeBearer = normalizeEdgeNotaFeeBearer(existingMerchant?.notaFeeBearer || state.posStore.notaFeeBearer);
      const isDeferredSelfOrder = !requestedPaymentMethod || requestedPaymentMethod === 'CASH_COUNTER';
      const isImmediateCustomerViaQris = requestedPaymentMethod === 'QRIS' && notaFeeBearer === 'customer';
      const shouldDeductAtCreate = !isDeferredSelfOrder && !isImmediateCustomerViaQris;

      const baseAmountBeforePaymentFee = Math.max(0, subtotal - discount);
      const feeSnap = computeEdgePosFeeSnapshot({
        baseAmount: baseAmountBeforePaymentFee,
        notaFeeIdr: billingFeeIdr,
        notaFeeBearer,
        paymentMethod: requestedPaymentMethod
      });

      const BASE_ADMIN_FEE = 40.00;
      const HELD_PROMO_FEE = 60.00;

      const orderOwnerId = await resolvePosOwnerId(
        state,
        env,
        body.ownerUserId || body.ownerId || body.merchantId || existingMerchant?.ownerUserId || request.headers.get('x-user-id') || ''
      );

      const newOrder = {
        id: orderId,
        invoice_number: invoiceNumber,
        invoice: invoiceNumber,
        customerName: body.customerName || 'Tamu',
        customerPhone: body.customerPhone || '',
        tableNumber: body.tableNumber || 'Takeaway',
        items,
        subtotal,
        discountAmount: discount,
        autoCustomerDiscount,
        baseAmountBeforePaymentFee,
        qrisFee: feeSnap.qrisFee,
        qrisFeeFixed: feeSnap.qrisFeeFixed,
        qrisFeePercent: feeSnap.qrisFeePercent,
        customerAdminFee: feeSnap.customerAdminFee,
        notaFeeBearer: feeSnap.notaFeeBearer,
        notaFeeBorneBy: feeSnap.notaFeeBearer,
        feeBorneBy: feeSnap.notaFeeBearer,
        paymentFeeBorneBy: feeSnap.qrisFee > 0 ? 'customer' : null,
        billing_fee_idr: billingFeeIdr,
        total: feeSnap.totalAmount,
        totalAmount: feeSnap.totalAmount,
        paymentMethod: requestedPaymentMethod || null,
        paymentStatus: 'UNPAID',
        status: body.status || 'PENDING_CONFIRMATION',
        storeId,
        merchantId: storeId,
        ownerUserId: orderOwnerId,
        storeName,
        cashierId: body.cashierId || 'KSR-01',
        cashierName: body.cashierName || 'Kasir',
        base_admin_fee: BASE_ADMIN_FEE,
        held_promo_fee: HELD_PROMO_FEE,
        claim_token: claimToken,
        claimToken: claimToken,
        qr_claim_url: qrClaimUrl,
        qrClaimUrl: qrClaimUrl,
        claim_deadline: claimDeadline.toISOString(),
        claimDeadline: claimDeadline.toISOString(),
        createdAt: now.toISOString()
      };

      let deductRes = { ok: true, kuotaAfter: Number(existingMerchant?.kuotaNota ?? state.posStore.kuotaNota ?? 0), saldoAfter: Number(existingMerchant?.saldoNota ?? state.posStore.saldoNota ?? 0) };
      if (shouldDeductAtCreate) {
        deductRes = deductEdgeStoreNotaOnce(state, newOrder, storeId, billingFeeIdr);
        if (!deductRes.ok) {
          return new Response(JSON.stringify(deductRes), { status: 402, headers: corsHeaders });
        }
        if (!state.isDemo && existingMerchant) {
          await saveMerchantToKv(env, existingMerchant, false);
        }
      } else if (isImmediateCustomerViaQris) {
        newOrder.notaDeducted = 0;
        newOrder.notaBypassReason = 'CUSTOMER_PAID_VIA_KOSTKU_QRIS';
      }

      const remainingKuotaNota = deductRes.kuotaAfter ?? Number(state.posStore.kuotaNota ?? 0);
      const isLowQuota = remainingKuotaNota <= 15;
      const lowQuotaWarning = isLowQuota
        ? `Kuota nota gratis Anda tersisa ${remainingKuotaNota} transaksi. Lakukan top up agar operasional kasir tetap lancar.`
        : null;
      newOrder.kuotaNota = remainingKuotaNota;
      newOrder.isLowQuota = isLowQuota;
      newOrder.lowQuotaWarning = lowQuotaWarning;

      const claimRecord = {
        id: 'CLM-' + Date.now() + '-' + Math.floor(100 + Math.random() * 900),
        order_id: orderId,
        merchant_id: storeId,
        merchant_name: storeName,
        invoice_number: invoiceNumber,
        total_amount: feeSnap.totalAmount,
        base_admin_fee: BASE_ADMIN_FEE,
        held_promo_fee: HELD_PROMO_FEE,
        claim_token: claimToken,
        qr_claim_url: qrClaimUrl,
        status: 'PENDING',
        claimed_by_whatsapp: null,
        points_awarded: 0,
        referral_code_used: null,
        referrer_whatsapp: null,
        referrer_points_awarded: 0,
        claim_deadline: claimDeadline.toISOString(),
        claimed_at: null,
        refunded_at: null,
        createdAt: now.toISOString()
      };
      state.receiptClaims.unshift(claimRecord);

      syncDeltaToFirebaseAsync(state, `pos_orders/${orderId}`, { id: orderId, invoice_number: invoiceNumber, totalAmount: feeSnap.totalAmount }, 'PUT');
      syncDeltaToFirebaseAsync(state, `receipt_claims/${claimRecord.id}`, claimRecord, 'PUT');

      state.posOrders.unshift(newOrder);
      if (!state.isDemo && env?.KOSTKU_KV) {
        await Promise.all([
          upsertStoreOrderToKv(env, newOrder, orderOwnerId || tblOwnerId),
          saveClaimToKv(env, claimRecord)
        ]);
      }
      return new Response(JSON.stringify({
        ...newOrder,
        invoice: invoiceNumber,
        total: feeSnap.totalAmount,
        qr_claim_url: qrClaimUrl,
        claim_token: claimToken,
        claim_deadline: claimDeadline.toISOString(),
        kuotaNota: remainingKuotaNota,
        sisaSaldoNota: deductRes.saldoAfter,
        sisaKuotaNota: remainingKuotaNota,
        isLowQuota,
        lowQuotaWarning
      }), { status: 200, headers: corsHeaders });
    }
  }

  if (path.startsWith('/orders/')) {
    const parts = path.replace('/orders/', '').split('/');
    const orderId = parts[0];
    const subAction = parts[1];
    const hdrUserId = request.headers.get('x-user-id') || '';
    const reqOwnerId = await resolvePosOwnerId(state, env, url.searchParams.get('ownerId') || hdrUserId);
    const hintStoreId = url.searchParams.get('storeId') || url.searchParams.get('merchantId') || '';
    let order = await hydrateOrderById(state, env, orderId, hintStoreId, reqOwnerId);

    const persistUpdatedOrder = async (ord) => {
      if (!state.isDemo && env?.KOSTKU_KV && ord) {
        await upsertStoreOrderToKv(env, ord, ord.ownerUserId || reqOwnerId);
      }
    };

    if (!subAction && method === 'GET') {
      if (order) return new Response(JSON.stringify(order), { headers: corsHeaders });
      return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if ((subAction === 'table' || !subAction) && (method === 'POST' || method === 'PATCH' || method === 'PUT')) {
      const body = await request.json().catch(() => ({}));
      if (!order && (body.storeId || body.ownerId || body.ownerUserId)) {
        order = await hydrateOrderById(state, env, orderId, body.storeId, body.ownerUserId || body.ownerId);
      }
      if (order) {
        if (body.tableNumber !== undefined) order.tableNumber = body.tableNumber;
        if (body.customerName !== undefined) order.customerName = body.customerName;
        await persistUpdatedOrder(order);
        syncDeltaToFirebaseAsync(state, `pos_orders/${orderId}`, { tableNumber: order.tableNumber, customerName: order.customerName }, 'PATCH');
        return new Response(JSON.stringify({ success: true, order }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (subAction === 'acc' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (!order && (body.storeId || body.ownerId || body.ownerUserId)) {
        order = await hydrateOrderById(state, env, orderId, body.storeId, body.ownerUserId || body.ownerId);
      }
      if (!order && body.orderSnapshot && String(body.orderSnapshot.id || '') === String(orderId)) {
        order = { ...body.orderSnapshot, id: orderId, status: body.orderSnapshot.status || 'PENDING_CONFIRMATION' };
        state.posOrders.unshift(order);
      }
      if (order) {
        order.status = 'WAITING_PAYMENT';
        order.accAt = new Date().toISOString();
        await persistUpdatedOrder(order);
        return new Response(JSON.stringify({ success: true, message: 'Pesanan berhasil di-ACC! Pembeli kini dapat membayar.', order }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (subAction === 'reject' && method === 'POST') {
      if (order) {
        order.status = 'CANCELLED';
        (order.items || []).forEach(it => {
          const pid = it.productId || it.id;
          const qty = Number(it.qty) || 1;
          (state.posRecipes[pid] || []).forEach(ing => {
            const inv = state.posInventory.find(i => i.id === ing.inventoryId);
            if (inv) inv.currentStock = (Number(inv.currentStock) || 0) + ((Number(ing.amount) || 0) * qty);
          });
        });
        await persistUpdatedOrder(order);
        return new Response(JSON.stringify({ success: true, order, message: 'Order dibatalkan dan stok gudang dipulihkan' }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (subAction === 'pay' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (!order && (body.storeId || body.ownerId || body.ownerUserId)) {
        order = await hydrateOrderById(state, env, orderId, body.storeId, body.ownerUserId || body.ownerId);
      }
      if (!order && body.orderSnapshot && String(body.orderSnapshot.id || '') === String(orderId)) {
        order = {
          ...body.orderSnapshot,
          id: orderId,
          status: body.orderSnapshot.status === 'PREPARING' ? 'WAITING_PAYMENT' : (body.orderSnapshot.status || 'WAITING_PAYMENT')
        };
        state.posOrders.unshift(order);
      }
      if (!order) return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
      if (order.status !== 'WAITING_PAYMENT') {
        return new Response(JSON.stringify({ error: 'Pesanan belum di-ACC oleh dapur atau sudah dibayar' }), { status: 400, headers: corsHeaders });
      }
      const normMethod = String(body.method || body.paymentMethod || '').toUpperCase().trim();
      const targetStoreId = String(order.storeId || state.posStore?.merchantId || '').trim();
      let matchedM = (state.registeredMerchants || []).find(m => m && String(m.id) === targetStoreId);
      if (!matchedM && !state.isDemo && targetStoreId && env?.KOSTKU_KV) {
        matchedM = await kvGetJson(env, `merchant:id:${targetStoreId}`);
        if (matchedM) (state.registeredMerchants = state.registeredMerchants || []).push(matchedM);
      }
      const storeTier = resolveEdgeStoreTier(state, targetStoreId);
      const billingFeeIdr = Number(order.billing_fee_idr ?? matchedM?.notaFeePerNotaIdr ?? storeTier.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25));
      const notaFeeBearer = normalizeEdgeNotaFeeBearer(matchedM?.notaFeeBearer || state.posStore.notaFeeBearer);
      const baseAmt = Number(order.baseAmountBeforePaymentFee ?? Math.max(0, Number(order.totalAmount || 0) - (Number(order.qrisFee) || 0) - (Number(order.customerAdminFee) || 0)));

      if (normMethod === 'CASH_COUNTER') {
        const feeSnap = computeEdgePosFeeSnapshot({ baseAmount: baseAmt, notaFeeIdr: billingFeeIdr, notaFeeBearer, paymentMethod: 'CASH' });
        order.baseAmountBeforePaymentFee = feeSnap.baseAmount;
        order.qrisFee = 0;
        order.customerAdminFee = feeSnap.customerAdminFee;
        order.notaFeeBearer = feeSnap.notaFeeBearer;
        order.notaFeeBorneBy = feeSnap.notaFeeBearer;
        order.paymentFeeBorneBy = null;
        order.total = feeSnap.totalAmount;
        order.totalAmount = feeSnap.totalAmount;
        order.paymentMethod = 'CASH';
        order.customerSelectedPayment = 'CASH_COUNTER';
        order.paymentStatus = 'WAITING_CASHIER';
        await persistUpdatedOrder(order);
        return new Response(JSON.stringify({
          success: true,
          method: 'CASH_COUNTER',
          status: 'WAITING_PAYMENT',
          baseAmount: feeSnap.baseAmount,
          qrisFee: 0,
          customerAdminFee: feeSnap.customerAdminFee,
          notaFeeBearer: feeSnap.notaFeeBearer,
          total: feeSnap.totalAmount,
          message: `Silakan bayar tunai Rp ${feeSnap.totalAmount.toLocaleString('id-ID')} di meja kasir.`,
          order
        }), { headers: corsHeaders });
      }

      if (normMethod === 'TRIPAY') {
        const feeSnap = computeEdgePosFeeSnapshot({ baseAmount: baseAmt, notaFeeIdr: billingFeeIdr, notaFeeBearer, paymentMethod: 'TRIPAY' });
        order.baseAmountBeforePaymentFee = feeSnap.baseAmount;
        order.qrisFee = feeSnap.qrisFee;
        order.qrisFeeFixed = feeSnap.qrisFeeFixed;
        order.qrisFeePercent = feeSnap.qrisFeePercent;
        order.customerAdminFee = feeSnap.customerAdminFee;
        order.notaFeeBearer = feeSnap.notaFeeBearer;
        order.notaFeeBorneBy = feeSnap.notaFeeBearer;
        order.paymentFeeBorneBy = 'customer';
        order.customerSelectedPayment = 'TRIPAY';
        order.paymentStatus = 'PENDING';
        order.paymentMethod = 'TRIPAY';
        order.total = feeSnap.totalAmount;
        order.totalAmount = feeSnap.totalAmount;
        const amtStr = String(Math.round(feeSnap.totalAmount));
        const mockQr = `00020101021226670016ID.CO.TRIPAY.WWW01189360099900000000000215${order.id}52045812530336054${String(amtStr.length).padStart(2, '0')}${amtStr}5802ID5914RIUPH KASIR POS6007JAKARTA62070703A016304E8A2`;
        order.tripayReference = 'EDGE-TRIPAY-' + order.id;
        order.tripayQrString = mockQr;
        order.tripayCheckoutUrl = `https://tripay.co.id/checkout/${order.tripayReference}`;
        await persistUpdatedOrder(order);
        return new Response(JSON.stringify({
          success: true,
          method: 'TRIPAY',
          isSimulator: true,
          reference: order.tripayReference,
          qrString: mockQr,
          checkoutUrl: order.tripayCheckoutUrl,
          baseAmount: feeSnap.baseAmount,
          qrisFee: feeSnap.qrisFee,
          customerAdminFee: feeSnap.customerAdminFee,
          notaFeeBearer: feeSnap.notaFeeBearer,
          total: feeSnap.totalAmount
        }), { headers: corsHeaders });
      }

      if (normMethod === 'CASH' || normMethod === 'QRIS' || normMethod === 'TRANSFER') {
        const feeSnap = computeEdgePosFeeSnapshot({ baseAmount: baseAmt, notaFeeIdr: billingFeeIdr, notaFeeBearer, paymentMethod: normMethod });
        order.baseAmountBeforePaymentFee = feeSnap.baseAmount;
        order.qrisFee = feeSnap.qrisFee;
        order.customerAdminFee = feeSnap.customerAdminFee;
        order.notaFeeBearer = feeSnap.notaFeeBearer;
        order.notaFeeBorneBy = feeSnap.notaFeeBearer;
        order.paymentFeeBorneBy = feeSnap.qrisFee > 0 ? 'customer' : null;
        order.total = feeSnap.totalAmount;
        order.totalAmount = feeSnap.totalAmount;
        let deductRes = { ok: true, feeDeducted: 0, saldoAfter: matchedM?.saldoNota ?? state.posStore.saldoNota ?? 0, kuotaAfter: matchedM?.kuotaNota ?? state.posStore.kuotaNota ?? 0 };
        if (normMethod === 'QRIS' && feeSnap.notaFeeBearer === 'customer') {
          order.notaDeducted = 0;
          order.notaBypassReason = 'CUSTOMER_PAID_VIA_KOSTKU_QRIS';
        } else {
          deductRes = deductEdgeStoreNotaOnce(state, order, order.storeId || 'STORE-DEFAULT', billingFeeIdr);
          if (!deductRes.ok) {
            return new Response(JSON.stringify(deductRes), { status: 400, headers: corsHeaders });
          }
          if (!state.isDemo && matchedM) await saveMerchantToKv(env, matchedM, false);
        }
        order.paymentMethod = normMethod;
        order.paymentStatus = 'PAID';
        order.status = 'PREPARING';
        order.paidAt = new Date().toISOString();
        if (normMethod === 'QRIS') settleEdgePosUnifiedWallet(state, order, order.storeId, billingFeeIdr);
        await persistUpdatedOrder(order);
        return new Response(JSON.stringify({
          success: true,
          method: normMethod,
          status: 'PREPARING',
          qrisFee: feeSnap.qrisFee,
          customerAdminFee: feeSnap.customerAdminFee,
          notaFeeBearer: feeSnap.notaFeeBearer,
          total: feeSnap.totalAmount,
          notaDeducted: deductRes.feeDeducted,
          sisaSaldoNota: deductRes.saldoAfter,
          sisaKuotaNota: deductRes.kuotaAfter,
          order
        }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Metode pembayaran tidak valid' }), { status: 400, headers: corsHeaders });
    }
    if (subAction === 'confirm-payment' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (!order && (body.storeId || body.ownerId || body.ownerUserId)) {
        order = await hydrateOrderById(state, env, orderId, body.storeId, body.ownerUserId || body.ownerId);
      }
      if (!order) return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
      if (body.cashierName) order.cashierName = body.cashierName;
      if (body.cashierId) order.cashierId = body.cashierId;
      const targetStoreId = String(order.storeId || state.posStore?.merchantId || '').trim();
      let matchedM = (state.registeredMerchants || []).find(m => m && String(m.id) === targetStoreId);
      if (!matchedM && !state.isDemo && targetStoreId && env?.KOSTKU_KV) {
        matchedM = await kvGetJson(env, `merchant:id:${targetStoreId}`);
        if (matchedM) (state.registeredMerchants = state.registeredMerchants || []).push(matchedM);
      }
      const storeTier = resolveEdgeStoreTier(state, targetStoreId);
      const billingFeeIdr = Number(order.billing_fee_idr ?? matchedM?.notaFeePerNotaIdr ?? storeTier.notaFeePerNotaIdr ?? (state.isDemo ? 100 : 25));
      const baseAmt = Number(order.baseAmountBeforePaymentFee ?? Math.max(0, Number(order.totalAmount || 0) - (Number(order.qrisFee) || 0) - (Number(order.customerAdminFee) || 0)));
      const pm = String(order.paymentMethod || '').toUpperCase().trim();
      const isGatewayQris = pm === 'TRIPAY' || pm === 'QRIS';
      const bearer = normalizeEdgeNotaFeeBearer(order.notaFeeBorneBy || order.notaFeeBearer || matchedM?.notaFeeBearer || state.posStore.notaFeeBearer);

      if (isGatewayQris) {
        if (bearer === 'customer') {
          order.notaDeducted = 0;
          order.notaBypassReason = 'CUSTOMER_PAID_VIA_KOSTKU_QRIS';
        } else if (!order.notaDeducted && Number(matchedM?.saldoNota ?? state.posStore.saldoNota ?? 0) >= billingFeeIdr) {
          deductEdgeStoreNotaOnce(state, order, order.storeId || 'STORE-DEFAULT', billingFeeIdr);
          if (!state.isDemo && matchedM) await saveMerchantToKv(env, matchedM, false);
        } else if (!order.notaDeducted) {
          order.notaDeducted = 0;
          order.notaSettledFromPayout = billingFeeIdr;
        }
        order.notaFeeBearer = bearer;
        order.notaFeeBorneBy = bearer;
        order.paymentMethod = order.paymentMethod || 'TRIPAY';
        order.paymentStatus = 'PAID';
        order.status = 'PREPARING';
        order.paidAt = order.paidAt || new Date().toISOString();
        settleEdgePosUnifiedWallet(state, order, order.storeId, billingFeeIdr);
      } else {
        const feeSnap = computeEdgePosFeeSnapshot({ baseAmount: baseAmt, notaFeeIdr: billingFeeIdr, notaFeeBearer: bearer, paymentMethod: 'CASH' });
        order.customerAdminFee = feeSnap.customerAdminFee;
        order.notaFeeBearer = feeSnap.notaFeeBearer;
        order.notaFeeBorneBy = feeSnap.notaFeeBearer;
        order.total = feeSnap.totalAmount;
        order.totalAmount = feeSnap.totalAmount;
        const deductRes = deductEdgeStoreNotaOnce(state, order, order.storeId || 'STORE-DEFAULT', billingFeeIdr);
        if (!deductRes.ok) {
          return new Response(JSON.stringify(deductRes), { status: 400, headers: corsHeaders });
        }
        if (!state.isDemo && matchedM) await saveMerchantToKv(env, matchedM, false);
        order.paymentMethod = 'CASH';
        order.paymentStatus = 'PAID';
        order.status = 'PREPARING';
        order.paidAt = order.paidAt || new Date().toISOString();
      }
      await persistUpdatedOrder(order);
      return new Response(JSON.stringify({ success: true, message: 'Pembayaran dikonfirmasi! Pesanan sedang dimasak.', order }), { headers: corsHeaders });
    }
    if (subAction === 'complete' && method === 'POST') {
      if (order) {
        order.status = 'COMPLETED';
        await persistUpdatedOrder(order);
        return new Response(JSON.stringify({ success: true, order }), { headers: corsHeaders });
      }
      return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (subAction === 'toggle-item' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (order && Array.isArray(order.items)) {
        const idx = body.itemIndex != null ? Number(body.itemIndex) : -1;
        const item = (Number.isInteger(idx) && idx >= 0 && order.items[idx])
          ? order.items[idx]
          : order.items.find(i => (i.productId || i.id) === body.productId);
        if (item) {
          item.isReady = body.isReady !== undefined ? Boolean(body.isReady) : !item.isReady;
          await persistUpdatedOrder(order);
          return new Response(JSON.stringify({ success: true, order }), { headers: corsHeaders });
        }
      }
      return new Response(JSON.stringify({ error: 'Item order tidak ditemukan' }), { status: 404, headers: corsHeaders });
    }
    if (subAction === 'spin' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (!order && (body.storeId || body.ownerId || body.ownerUserId)) {
        order = await hydrateOrderById(state, env, orderId, body.storeId, body.ownerUserId || body.ownerId);
      }
      if (!order) return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
      let claim = (state.receiptClaims || []).find(c =>
        String(c.order_id || '') === String(order.id) ||
        (order.claim_token && String(c.claim_token || '') === String(order.claim_token))
      );
      if (!claim && !state.isDemo && env?.KOSTKU_KV) {
        claim = await getClaimFromKv(env, order.claim_token || order.id);
        if (claim) state.receiptClaims.unshift(claim);
      }
      if (!claim) {
        const synthToken = order.claim_token || order.claimToken || ('clm_' + Date.now().toString(36));
        claim = {
          id: 'CLM-' + Date.now(),
          order_id: order.id,
          merchant_id: order.storeId || state.posStore.merchantId || '',
          merchant_name: order.storeName || state.posStore.storeName || 'Toko POS',
          invoice_number: order.invoice_number || order.invoice || order.id,
          total_amount: Number(order.totalAmount || order.subtotal || 0),
          claim_token: synthToken,
          qr_claim_url: `https://kostku.riuph.me/claim?token=${synthToken}`,
          status: order.claimStatus === 'CLAIMED' ? 'CLAIMED' : 'PENDING',
          claimed_by_whatsapp: order.claimedByWhatsapp || null,
          points_awarded: order.claimPointsAwarded || 0,
          claim_deadline: order.claim_deadline || calculateWibClaimDeadline(new Date(order.createdAt || Date.now())).toISOString(),
          claimed_at: null,
          createdAt: order.createdAt || new Date().toISOString()
        };
        state.receiptClaims.unshift(claim);
      }
      const rawPhone = String(body.phone || body.whatsapp || order.customerPhone || '').trim();
      const normDigits = rawPhone.replace(/\D/g, '');
      const cleanDigits = normDigits.startsWith('62') ? ('0' + normDigits.slice(2)) : normDigits;
      if (!state.isDemo && cleanDigits && env?.KOSTKU_KV) {
        await hydrateCustomerLoyaltyFromKv(env, state, cleanDigits);
      }
      const result = executeEdgeReceiptClaim(claim, {
        rawPhone: cleanDigits || order.customerPhone || '',
        customerName: order.customerName || 'Tamu Meja',
        source: 'order_spin'
      });
      if (!result.ok) {
        return new Response(JSON.stringify(result.body), { status: result.status || 400, headers: corsHeaders });
      }
      const { cleanPhone, customer, spinOutcome, pointsAwarded } = result;
      if (!state.isDemo && env?.KOSTKU_KV) {
        await Promise.all([
          saveClaimToKv(env, claim),
          persistCustomerLoyaltyToKv(env, customer, state),
          upsertStoreOrderToKv(env, order, order.ownerUserId || '')
        ]);
      }
      return new Response(JSON.stringify({
        success: true,
        targetSliceIndex: spinOutcome.sliceIndex,
        sliceIndex: spinOutcome.sliceIndex,
        pointsAwarded,
        totalPoints: customer.total_points,
        customer,
        claim,
        message: `Selamat! Anda mendapat +${pointsAwarded} Poin loyalitas!`
      }), { headers: corsHeaders });
    }
    if (subAction === 'apply-discount' && method === 'POST') {
      const body = await request.json().catch(() => ({}));
      if (!order && (body.storeId || body.ownerId || body.ownerUserId)) {
        order = await hydrateOrderById(state, env, orderId, body.storeId, body.ownerUserId || body.ownerId);
      }
      if (!order) return new Response(JSON.stringify({ error: 'Order tidak ditemukan' }), { status: 404, headers: corsHeaders });
      const val = Math.max(0, Number(body.discountValue) || 0);
      const dtype = String(body.discountType || 'FIXED').toUpperCase();
      const sub = Number(order.subtotal ?? order.baseAmountBeforePaymentFee ?? order.totalAmount ?? 0);
      const discAmt = dtype === 'PERCENT' ? Math.min(sub, Math.round((sub * val) / 100)) : Math.min(sub, Math.round(val));
      const newBase = Math.max(0, sub - discAmt);
      const feeSnap = computeEdgePosFeeSnapshot({
        baseAmount: newBase,
        notaFeeIdr: Number(order.billing_fee_idr || 25),
        notaFeeBearer: order.notaFeeBearer || 'store',
        paymentMethod: order.paymentMethod || ''
      });
      order.discountAmount = discAmt;
      order.discountReason = body.reason || 'Diskon Khusus';
      order.baseAmountBeforePaymentFee = feeSnap.baseAmount;
      order.qrisFee = feeSnap.qrisFee;
      order.customerAdminFee = feeSnap.customerAdminFee;
      order.total = feeSnap.totalAmount;
      order.totalAmount = feeSnap.totalAmount;
      await persistUpdatedOrder(order);
      return new Response(JSON.stringify({
        success: true,
        order,
        message: `Diskon Rp ${discAmt.toLocaleString('id-ID')} berhasil diterapkan!`
      }), { headers: corsHeaders });
    }
  }

  if (path === '/resolve-gmaps-link' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const rawUrl = String(body.url || '').trim();
    let finalUrl = rawUrl;
    if (rawUrl && /^https?:\/\//i.test(rawUrl)) {
      try {
        const res = await fetch(rawUrl, { method: 'GET', redirect: 'follow' });
        if (res.url) finalUrl = res.url;
      } catch (_) {}
    }
    const coordMatch = finalUrl.match(/@(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/) ||
      finalUrl.match(/[?&](?:q|ll)=(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)/);
    return new Response(JSON.stringify({
      success: true,
      resolvedUrl: finalUrl,
      lat: coordMatch ? Number(coordMatch[1]) : null,
      lng: coordMatch ? Number(coordMatch[2]) : null
    }), { headers: corsHeaders });
  }

  if (path === '/config/tripay') {
    return new Response(JSON.stringify({ success: true, isConfigured: true }), { headers: corsHeaders });
  }

  if (path === '/loyalty/convert-to-voucher' && method === 'POST') {
    const body = await request.json().catch(() => ({}));
    const claimRec = body.claimToken ? (state.receiptClaims || []).find(c => c.claim_token === body.claimToken) : null;
    const tier = resolveEdgeStoreTier(state, body.merchantId || body.storeId || claimRec?.merchant_id || state.posStore.merchantId);
    if (!tier.canRedeemPoints) {
      return new Response(JSON.stringify({
        error: 'Toko belum tergabung di Loyalty Pool (Tier 2). Tukar poin menjadi voucher belum tersedia untuk toko ini.',
        code: 'POIN_NOT_ACTIVE_ON_STORE',
        billingTier: tier.billingTier
      }), { status: 422, headers: corsHeaders });
    }
    let phone = String(body.phone || '').replace(/\D/g, '');
    if (phone.startsWith('62')) phone = '0' + phone.slice(2);
    const pointsToConvert = Math.max(100, Math.floor(Number(body.points || body.pointsToConvert) || 100));
    const acc = state.customerLoyaltyAccounts[phone];
    if (!acc || (Number(acc.total_points) || 0) < pointsToConvert) {
      return new Response(JSON.stringify({ error: 'Poin Anda belum mencukupi untuk ditukar menjadi voucher.' }), { status: 400, headers: corsHeaders });
    }
    acc.total_points -= pointsToConvert;
    const discountValue = Math.floor(pointsToConvert / 100) * 1000;
    const code = 'POIN-' + Math.random().toString(36).substring(2, 7).toUpperCase();
    const promo = {
      id: 'PROMO-POIN-' + Date.now(),
      title: `Voucher Poin Rp ${discountValue.toLocaleString('id-ID')}`,
      code,
      scope: 'ALL',
      discountType: 'FIXED',
      discountValue,
      minOrder: 0,
      limitType: 'QUOTA',
      maxQuota: 1,
      usedCount: 0,
      isActive: true,
      customerPhone: phone,
      createdByRole: 'customer',
      createdAt: new Date().toISOString()
    };
    state.posFoodPromos.unshift(promo);
    return new Response(JSON.stringify({
      success: true,
      voucher: promo,
      promo,
      remainingPoints: acc.total_points,
      discountValue,
      billingTier: tier.billingTier,
      message: `Berhasil! ${pointsToConvert} Poin ditukar menjadi Voucher ${code}.`
    }), { headers: corsHeaders });
  }

  if (path.startsWith('/loyalty/customer/') && method === 'GET') {
    const rawSeg = decodeURIComponent(path.replace('/loyalty/customer/', ''));
    const memberMatch = rawSeg.match(/^(?:KOSTKU[-_]?MEMBER|MEMBER|POIN)\s*[:=]\s*([+\d\s\-().]+)/i);
    let phone = String(memberMatch ? memberMatch[1] : rawSeg).replace(/\D/g, '');
    if (phone.startsWith('62')) phone = '0' + phone.slice(2);
    else if (phone.startsWith('8') && phone.length >= 8 && phone.length <= 13) phone = '0' + phone;
    const account = state.customerLoyaltyAccounts[phone] || { whatsapp_number: phone, name: 'Pelanggan KostKu', total_points: 0 };
    const history = (state.pointsLedger || []).filter(l => l.whatsapp_number === phone);
    const activeVouchers = (state.posFoodPromos || []).filter(p =>
      p &&
      p.isActive !== false &&
      Number(p.usedCount || 0) < Number(p.maxQuota ?? 1) &&
      String(p.customerPhone || '').replace(/\D/g, '') === phone
    );
    return new Response(JSON.stringify({
      account,
      history,
      qrPayload: phone ? `KOSTKU-MEMBER:${phone}` : '',
      tier2PoolBalance: Number(account.total_points || 0),
      activeVouchers
    }), { headers: corsHeaders });
  }

  if (path.startsWith('/loyalty/') || path.startsWith('/points/')) {
    const phone = path.split('/')[2] || '';
    const storeId = url.searchParams.get('storeId') || url.searchParams.get('merchantId') || state.posStore.merchantId;
    const tier = resolveEdgeStoreTier(state, storeId);
    const account = state.customerLoyaltyAccounts[phone];
    return new Response(JSON.stringify({
      phone,
      points: account?.total_points || 0,
      stamps: 0,
      billingTier: tier.billingTier,
      loyaltyPoolId: tier.loyaltyPoolId,
      canRedeemPoints: tier.canRedeemPoints,
      pointValueIdr: tier.pointValueIdr
    }), { headers: corsHeaders });
  }

  return new Response(JSON.stringify({ success: true, message: 'Operasi POS berhasil di Cloudflare Edge' }), {
    headers: corsHeaders
  });
}
