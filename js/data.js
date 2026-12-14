/* WholesaleDesk demo data: the starting state of the app.
   store.js copies it into the browser's localStorage on first load; "Reset demo data" restores it. */
window.WD_SEED = {
 "version": 5,
 "today": "2026-12-13",
 "business": {
  "name": "Apex Wholesale Traders",
  "gst": "24AAKFA4321R1ZK",
  "address1": "Plot 18, Sardar Patel Industrial Estate",
  "address2": "Odhav, Ahmedabad – 382415, Gujarat",
  "phone": "+91 79 2289 4410",
  "email": "accounts@apexwholesale.in"
 },
 "user": {
  "name": "Rajesh Mehta",
  "business": "Apex Wholesale Traders",
  "email": "rajesh@apexwholesale.in",
  "phone": "+91 98250 11234",
  "gst": "24AAKFA4321R1ZK",
  "address": "Plot 18, Sardar Patel Industrial Estate, Odhav, Ahmedabad – 382415, Gujarat",
  "password": "demo1234"
 },
 "history": {
  "months": [
   "Jan",
   "Feb",
   "Mar",
   "Apr",
   "May",
   "Jun",
   "Jul",
   "Aug",
   "Sep",
   "Oct",
   "Nov",
   "Dec"
  ],
  "sales": [
   1124000,
   1038000,
   1286000,
   1192000,
   1341000,
   1208000,
   1376000,
   1462000,
   1318000,
   1694000,
   1537000
  ],
  "purchases": [
   null,
   null,
   null,
   null,
   null,
   null,
   1158000,
   1294000,
   1082000,
   1526000,
   1241000
  ]
 },
 "products": [
  {
   "id": 1001,
   "sku": "GRN-BSM-25",
   "name": "Premium Basmati Rice (25 kg)",
   "category": "Grains & Pulses",
   "unit": "Bag",
   "cost": 2150,
   "price": 2450,
   "mrp": 2750.0,
   "gst": 5,
   "stock": 84,
   "minStock": 30,
   "status": "ACTIVE",
   "description": "Aged extra-long grain basmati rice packed in 25 kg laminated PP bags."
  },
  {
   "id": 1002,
   "sku": "GRN-TDL-01",
   "name": "Toor Dal (1 kg)",
   "category": "Grains & Pulses",
   "unit": "Packet",
   "cost": 118,
   "price": 135,
   "mrp": 150.0,
   "gst": 5,
   "stock": 420,
   "minStock": 150,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1003,
   "sku": "OIL-SNF-15",
   "name": "Refined Sunflower Oil (15 L)",
   "category": "Edible Oils",
   "unit": "Tin",
   "cost": 1820,
   "price": 2050,
   "mrp": 2250.0,
   "gst": 5,
   "stock": 18,
   "minStock": 25,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1004,
   "sku": "OIL-MST-01",
   "name": "Kachi Ghani Mustard Oil (1 L)",
   "category": "Edible Oils",
   "unit": "Bottle",
   "cost": 158,
   "price": 182,
   "mrp": 200.0,
   "gst": 5,
   "stock": 0,
   "minStock": 100,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1005,
   "sku": "SUG-WHT-50",
   "name": "White Sugar (50 kg)",
   "category": "Sugar & Salt",
   "unit": "Bag",
   "cost": 1980,
   "price": 2200,
   "mrp": 2400.0,
   "gst": 5,
   "stock": 46,
   "minStock": 20,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1006,
   "sku": "SLT-IOD-01",
   "name": "Iodised Salt (1 kg)",
   "category": "Sugar & Salt",
   "unit": "Packet",
   "cost": 18,
   "price": 24,
   "mrp": 30.0,
   "gst": 0,
   "stock": 1250,
   "minStock": 300,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1007,
   "sku": "FLR-ATA-10",
   "name": "Chakki Fresh Atta (10 kg)",
   "category": "Flour & Rava",
   "unit": "Bag",
   "cost": 365,
   "price": 420,
   "mrp": 450.0,
   "gst": 5,
   "stock": 12,
   "minStock": 40,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1008,
   "sku": "BEV-TEA-500",
   "name": "Assam CTC Tea (500 g)",
   "category": "Beverages",
   "unit": "Packet",
   "cost": 210,
   "price": 245,
   "mrp": 270.0,
   "gst": 5,
   "stock": 160,
   "minStock": 60,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1009,
   "sku": "SPC-TRM-200",
   "name": "Turmeric Powder (200 g)",
   "category": "Spices",
   "unit": "Packet",
   "cost": 42,
   "price": 52,
   "mrp": 60.0,
   "gst": 5,
   "stock": 8,
   "minStock": 50,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1010,
   "sku": "HMC-DET-01",
   "name": "Detergent Powder (1 kg)",
   "category": "Home Care",
   "unit": "Packet",
   "cost": 88,
   "price": 105,
   "mrp": 135,
   "gst": 18,
   "stock": 0,
   "minStock": 80,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1011,
   "sku": "SNK-GLB-48",
   "name": "Glucose Biscuits (Carton of 48)",
   "category": "Biscuits & Snacks",
   "unit": "Carton",
   "cost": 420,
   "price": 480,
   "mrp": 600,
   "gst": 18,
   "stock": 64,
   "minStock": 20,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1012,
   "sku": "PRC-SDL-04",
   "name": "Sandal Bath Soap (Pack of 4)",
   "category": "Personal Care",
   "unit": "Pack",
   "cost": 128,
   "price": 150,
   "mrp": 195,
   "gst": 18,
   "stock": 230,
   "minStock": 60,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1013,
   "sku": "GRN-MNG-01",
   "name": "Moong Dal (1 kg)",
   "category": "Grains & Pulses",
   "unit": "Packet",
   "cost": 112,
   "price": 130,
   "mrp": 145.0,
   "gst": 5,
   "stock": 310,
   "minStock": 100,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1014,
   "sku": "GRN-CHD-01",
   "name": "Chana Dal (1 kg)",
   "category": "Grains & Pulses",
   "unit": "Packet",
   "cost": 96,
   "price": 112,
   "mrp": 125.0,
   "gst": 5,
   "stock": 275,
   "minStock": 100,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1015,
   "sku": "SNK-CRM-24",
   "name": "Cream Biscuits (Carton of 24)",
   "category": "Biscuits & Snacks",
   "unit": "Carton",
   "cost": 380,
   "price": 430,
   "mrp": 550,
   "gst": 18,
   "stock": 0,
   "minStock": 20,
   "status": "INACTIVE",
   "description": ""
  },
  {
   "id": 1016,
   "sku": "OIL-GNT-05",
   "name": "Groundnut Oil (5 L)",
   "category": "Edible Oils",
   "unit": "Can",
   "cost": 890,
   "price": 1010,
   "mrp": 1110,
   "gst": 5,
   "stock": 22,
   "minStock": 25,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1017,
   "sku": "SPC-RCP-200",
   "name": "Red Chilli Powder (200 g)",
   "category": "Spices",
   "unit": "Packet",
   "cost": 58,
   "price": 70,
   "mrp": 75,
   "gst": 5,
   "stock": 362,
   "minStock": 80,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1018,
   "sku": "SPC-CUM-100",
   "name": "Cumin Seeds (100 g)",
   "category": "Spices",
   "unit": "Packet",
   "cost": 62,
   "price": 75,
   "mrp": 80,
   "gst": 5,
   "stock": 200,
   "minStock": 60,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1019,
   "sku": "SPC-COR-200",
   "name": "Coriander Powder (200 g)",
   "category": "Spices",
   "unit": "Packet",
   "cost": 46,
   "price": 56,
   "mrp": 60,
   "gst": 5,
   "stock": 268,
   "minStock": 80,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1020,
   "sku": "SPC-GRM-100",
   "name": "Garam Masala (100 g)",
   "category": "Spices",
   "unit": "Packet",
   "cost": 65,
   "price": 78,
   "mrp": 85,
   "gst": 5,
   "stock": 150,
   "minStock": 40,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1021,
   "sku": "SPC-BLP-100",
   "name": "Black Pepper (100 g)",
   "category": "Spices",
   "unit": "Packet",
   "cost": 88,
   "price": 104,
   "mrp": 115,
   "gst": 5,
   "stock": 150,
   "minStock": 40,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1022,
   "sku": "GRN-PHA-01",
   "name": "Poha Thick (1 kg)",
   "category": "Grains & Pulses",
   "unit": "Packet",
   "cost": 58,
   "price": 68,
   "mrp": 75,
   "gst": 5,
   "stock": 86,
   "minStock": 40,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1023,
   "sku": "GRN-RJM-01",
   "name": "Rajma Chitra (1 kg)",
   "category": "Grains & Pulses",
   "unit": "Packet",
   "cost": 128,
   "price": 148,
   "mrp": 165,
   "gst": 5,
   "stock": 64,
   "minStock": 40,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1024,
   "sku": "SNK-MRB-48",
   "name": "Marie Biscuits (Carton of 48)",
   "category": "Biscuits & Snacks",
   "unit": "Carton",
   "cost": 360,
   "price": 410,
   "mrp": 530,
   "gst": 18,
   "stock": 58,
   "minStock": 20,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1025,
   "sku": "HMC-DWB-200",
   "name": "Dishwash Bar (200 g)",
   "category": "Home Care",
   "unit": "Piece",
   "cost": 32,
   "price": 38,
   "mrp": 50,
   "gst": 18,
   "stock": 96,
   "minStock": 60,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1026,
   "sku": "HMC-FLC-01",
   "name": "Floor Cleaner (1 L)",
   "category": "Home Care",
   "unit": "Bottle",
   "cost": 145,
   "price": 170,
   "mrp": 220,
   "gst": 18,
   "stock": 30,
   "minStock": 20,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1027,
   "sku": "BEV-GRT-100",
   "name": "Green Tea (100 g)",
   "category": "Beverages",
   "unit": "Packet",
   "cost": 135,
   "price": 160,
   "mrp": 175,
   "gst": 5,
   "stock": 14,
   "minStock": 30,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1028,
   "sku": "FLR-SUJ-01",
   "name": "Suji / Rava (1 kg)",
   "category": "Flour & Rava",
   "unit": "Packet",
   "cost": 38,
   "price": 46,
   "mrp": 50,
   "gst": 5,
   "stock": 140,
   "minStock": 60,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1029,
   "sku": "OIL-SOY-15",
   "name": "Soybean Oil (15 L)",
   "category": "Edible Oils",
   "unit": "Tin",
   "cost": 1640,
   "price": 1850,
   "mrp": 2035,
   "gst": 5,
   "stock": 26,
   "minStock": 15,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1030,
   "sku": "OIL-RBN-01",
   "name": "Rice Bran Oil (1 L)",
   "category": "Edible Oils",
   "unit": "Pouch",
   "cost": 142,
   "price": 165,
   "mrp": 180,
   "gst": 5,
   "stock": 34,
   "minStock": 60,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1031,
   "sku": "OIL-SNF-01",
   "name": "Sunflower Oil (1 L Pouch)",
   "category": "Edible Oils",
   "unit": "Pouch",
   "cost": 128,
   "price": 148,
   "mrp": 165,
   "gst": 5,
   "stock": 210,
   "minStock": 100,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1032,
   "sku": "PRC-TPT-150",
   "name": "Herbal Toothpaste (150 g)",
   "category": "Personal Care",
   "unit": "Tube",
   "cost": 82,
   "price": 96,
   "mrp": 125,
   "gst": 18,
   "stock": 120,
   "minStock": 40,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1033,
   "sku": "PRC-SHM-180",
   "name": "Anti-Dandruff Shampoo (180 ml)",
   "category": "Personal Care",
   "unit": "Bottle",
   "cost": 95,
   "price": 115,
   "mrp": 150,
   "gst": 18,
   "stock": 0,
   "minStock": 30,
   "status": "ACTIVE",
   "description": ""
  },
  {
   "id": 1034,
   "sku": "OIL-CTN-15",
   "name": "Cottonseed Oil (15 L)",
   "category": "Edible Oils",
   "unit": "Tin",
   "cost": 1690,
   "price": 1900,
   "mrp": 2090,
   "gst": 5,
   "stock": 40,
   "minStock": 15,
   "status": "ACTIVE",
   "description": ""
  }
 ],
 "categories": [
  {
   "name": "Grains & Pulses",
   "gst": 5
  },
  {
   "name": "Edible Oils",
   "gst": 5
  },
  {
   "name": "Sugar & Salt",
   "gst": 5
  },
  {
   "name": "Flour & Rava",
   "gst": 5
  },
  {
   "name": "Beverages",
   "gst": 5
  },
  {
   "name": "Spices",
   "gst": 5
  },
  {
   "name": "Biscuits & Snacks",
   "gst": 18
  },
  {
   "name": "Home Care",
   "gst": 18
  },
  {
   "name": "Personal Care",
   "gst": 18
  }
 ],
 "vendors": [
  {
   "id": "V-201",
   "name": "Shree Ganesh Agro Foods",
   "contact": "Mahesh Patel",
   "phone": "+91 98250 41123",
   "email": "sales@ganeshagro.in",
   "gst": "24AAHFS5512K1Z9",
   "address": "Survey No. 112, APMC Market Yard, Unjha – 384170, Gujarat"
  },
  {
   "id": "V-202",
   "name": "Kaveri Edible Oils Pvt. Ltd.",
   "contact": "Suresh Iyer",
   "phone": "+91 98450 22871",
   "email": "orders@kaveriedibleoils.in",
   "gst": "24AABCK7781M1Z3",
   "address": "Plot 22, GIDC Metoda, Kalawad Road, Rajkot – 360021, Gujarat"
  },
  {
   "id": "V-203",
   "name": "Bharat Sugar & Salt Traders",
   "contact": "Anil Agarwal",
   "phone": "+91 99090 33412",
   "email": "info@bharatsugarsalt.in",
   "gst": "24AAJFB2290L1Z4",
   "address": "Plot 7, Sector 9, Gandhidham – 370201, Gujarat"
  },
  {
   "id": "V-204",
   "name": "Annapurna Grains & Flour Mills",
   "contact": "Ramesh Choudhary",
   "phone": "+91 98795 21064",
   "email": "dispatch@annapurnamills.in",
   "gst": "24AAKCA6631P1Z6",
   "address": "Plot 41, GIDC Estate, Mehsana – 384002, Gujarat"
  },
  {
   "id": "V-205",
   "name": "Brahmaputra Tea Estates",
   "contact": "Debashish Bora",
   "phone": "+91 94350 18820",
   "email": "trade@brahmaputratea.in",
   "gst": "18AADFB4410Q1Z2",
   "address": "Tea Board Lane, Jorhat – 785001, Assam"
  },
  {
   "id": "V-206",
   "name": "Rasoi Spices & Masala Co.",
   "contact": "Farhan Shaikh",
   "phone": "+91 98240 66915",
   "email": "sales@rasoispices.in",
   "gst": "24AAPFR8823D1Z1",
   "address": "B-14, Narol Industrial Estate, Ahmedabad – 382405, Gujarat"
  },
  {
   "id": "V-207",
   "name": "CleanHome Products LLP",
   "contact": "Neha Kulkarni",
   "phone": "+91 98220 47390",
   "email": "b2b@cleanhomeproducts.in",
   "gst": "27AAKFC1207H1Z5",
   "address": "Gat No. 220, Chakan MIDC, Pune – 410501, Maharashtra"
  },
  {
   "id": "V-208",
   "name": "Sunrise Biscuits & Snacks",
   "contact": "Vikram Singh",
   "phone": "+91 98290 55174",
   "email": "orders@sunrisebiscuits.in",
   "gst": "08AAMFS4471B1Z7",
   "address": "E-58, VKI Area, Jaipur – 302013, Rajasthan"
  },
  {
   "id": "V-209",
   "name": "Gujarat Personal Care Distributors",
   "contact": "Hetal Shah",
   "phone": "+91 99250 30486",
   "email": "hetal@gpcdistributors.in",
   "gst": "24AAGFG9054C1Z3",
   "address": "12, Makarpura GIDC, Vadodara – 390010, Gujarat"
  }
 ],
 "vendorProducts": [
  {
   "vendor": "V-201",
   "product": 1001,
   "price": 2150
  },
  {
   "vendor": "V-201",
   "product": 1002,
   "price": 118
  },
  {
   "vendor": "V-202",
   "product": 1003,
   "price": 1820
  },
  {
   "vendor": "V-202",
   "product": 1004,
   "price": 158
  },
  {
   "vendor": "V-203",
   "product": 1005,
   "price": 1980
  },
  {
   "vendor": "V-203",
   "product": 1006,
   "price": 18
  },
  {
   "vendor": "V-204",
   "product": 1007,
   "price": 365
  },
  {
   "vendor": "V-205",
   "product": 1008,
   "price": 210
  },
  {
   "vendor": "V-206",
   "product": 1009,
   "price": 42
  },
  {
   "vendor": "V-207",
   "product": 1010,
   "price": 88
  },
  {
   "vendor": "V-208",
   "product": 1011,
   "price": 420
  },
  {
   "vendor": "V-209",
   "product": 1012,
   "price": 128
  },
  {
   "vendor": "V-201",
   "product": 1013,
   "price": 112
  },
  {
   "vendor": "V-201",
   "product": 1014,
   "price": 96
  },
  {
   "vendor": "V-208",
   "product": 1015,
   "price": 380
  },
  {
   "vendor": "V-202",
   "product": 1016,
   "price": 890
  },
  {
   "vendor": "V-206",
   "product": 1017,
   "price": 58
  },
  {
   "vendor": "V-206",
   "product": 1018,
   "price": 62
  },
  {
   "vendor": "V-206",
   "product": 1019,
   "price": 46
  },
  {
   "vendor": "V-206",
   "product": 1020,
   "price": 65
  },
  {
   "vendor": "V-206",
   "product": 1021,
   "price": 88
  },
  {
   "vendor": "V-201",
   "product": 1022,
   "price": 58
  },
  {
   "vendor": "V-201",
   "product": 1023,
   "price": 128
  },
  {
   "vendor": "V-208",
   "product": 1024,
   "price": 360
  },
  {
   "vendor": "V-207",
   "product": 1025,
   "price": 32
  },
  {
   "vendor": "V-207",
   "product": 1026,
   "price": 145
  },
  {
   "vendor": "V-205",
   "product": 1027,
   "price": 135
  },
  {
   "vendor": "V-204",
   "product": 1028,
   "price": 38
  },
  {
   "vendor": "V-202",
   "product": 1029,
   "price": 1640
  },
  {
   "vendor": "V-202",
   "product": 1030,
   "price": 142
  },
  {
   "vendor": "V-202",
   "product": 1031,
   "price": 128
  },
  {
   "vendor": "V-209",
   "product": 1032,
   "price": 82
  },
  {
   "vendor": "V-209",
   "product": 1033,
   "price": 95
  }
 ],
 "stores": [
  {
   "id": "ST-301",
   "name": "Sharma Kirana Store",
   "owner": "Rakesh Sharma",
   "phone": "+91 98765 43210",
   "email": "orders@sharmakirana.in",
   "gst": "24ADMPS3307K1Z2",
   "billing": "Shop 12, Swastik Society, Navrangpura, Ahmedabad – 380009, Gujarat",
   "delivery": "Shop 12, Swastik Society, Navrangpura, Ahmedabad – 380009, Gujarat"
  },
  {
   "id": "ST-302",
   "name": "Patel Provision Mart",
   "owner": "Jignesh Patel",
   "phone": "+91 98250 77341",
   "email": "jignesh@patelprovision.in",
   "gst": "24AAJPP6619N1Z4",
   "billing": "Shop 3, Jawahar Chowk, Maninagar, Ahmedabad – 380008, Gujarat",
   "delivery": "Shop 3, Jawahar Chowk, Maninagar, Ahmedabad – 380008, Gujarat"
  },
  {
   "id": "ST-303",
   "name": "Krishna General Stores",
   "owner": "Gopal Krishnan",
   "phone": "+91 98240 56781",
   "email": "gopal@krishnastores.in",
   "gst": "24AKQPK4521M1Z8",
   "billing": "Shop 7, Shyamal Cross Road, Satellite, Ahmedabad – 380015, Gujarat",
   "delivery": "Godown 3, Behind Shyamal Row House, Satellite, Ahmedabad – 380015, Gujarat"
  },
  {
   "id": "ST-304",
   "name": "Fresh Basket Supermarket",
   "owner": "Ankit Jain",
   "phone": "+91 99251 33908",
   "email": "purchase@freshbasket.co.in",
   "gst": "24AACCF2290Q1Z7",
   "billing": "Ground Floor, Sindhu Bhavan Road, Bodakdev, Ahmedabad – 380054, Gujarat",
   "delivery": "Ground Floor, Sindhu Bhavan Road, Bodakdev, Ahmedabad – 380054, Gujarat"
  },
  {
   "id": "ST-305",
   "name": "Om Sai Traders",
   "owner": "Sachin Pawar",
   "phone": "+91 97277 14562",
   "email": "sachin@omsaitraders.in",
   "gst": "",
   "billing": "Shop 21, Vastrapur Lake Road, Vastrapur, Ahmedabad – 380015, Gujarat",
   "delivery": "Shop 21, Vastrapur Lake Road, Vastrapur, Ahmedabad – 380015, Gujarat"
  },
  {
   "id": "ST-306",
   "name": "City Mart Grocers",
   "owner": "Imran Qureshi",
   "phone": "+91 98980 22417",
   "email": "imran@citymartgrocers.in",
   "gst": "24AAQPQ7712R1Z1",
   "billing": "Shop 5, Paldi Char Rasta, Paldi, Ahmedabad – 380007, Gujarat",
   "delivery": "Shop 5, Paldi Char Rasta, Paldi, Ahmedabad – 380007, Gujarat"
  },
  {
   "id": "ST-307",
   "name": "Laxmi Super Bazaar",
   "owner": "Bhavesh Thakkar",
   "phone": "+91 99099 81236",
   "email": "accounts@laxmisuperbazaar.in",
   "gst": "24AAHPT3390K1Z6",
   "billing": "Plot 9, IOC Road, Chandkheda, Ahmedabad – 382424, Gujarat",
   "delivery": "Plot 9, IOC Road, Chandkheda, Ahmedabad – 382424, Gujarat"
  },
  {
   "id": "ST-308",
   "name": "Daily Needs Mart",
   "owner": "Priya Desai",
   "phone": "+91 90999 45120",
   "email": "priya@dailyneedsmart.in",
   "gst": "",
   "billing": "Shop 14, Thaltej Cross Road, Thaltej, Ahmedabad – 380059, Gujarat",
   "delivery": "Shop 14, Thaltej Cross Road, Thaltej, Ahmedabad – 380059, Gujarat"
  },
  {
   "id": "ST-309",
   "name": "Balaji Departmental Store",
   "owner": "Venkatesh Rao",
   "phone": "+91 98795 60321",
   "email": "purchase@balajistores.in",
   "gst": "24AAEPR5580L1Z2",
   "billing": "Shop 2, Vande Mataram Road, Gota, Ahmedabad – 382481, Gujarat",
   "delivery": "Shop 2, Vande Mataram Road, Gota, Ahmedabad – 382481, Gujarat"
  },
  {
   "id": "ST-310",
   "name": "Apna Bazaar",
   "owner": "Harpreet Gill",
   "phone": "+91 97140 88215",
   "email": "harpreet@apnabazaarahd.in",
   "gst": "",
   "billing": "Shop 8, Naranpura Char Rasta, Naranpura, Ahmedabad – 380013, Gujarat",
   "delivery": "Shop 8, Naranpura Char Rasta, Naranpura, Ahmedabad – 380013, Gujarat"
  }
 ],
 "purchaseOrders": [
  {
   "no": "PO-2026-0091",
   "vendor": "V-205",
   "date": "2026-12-12",
   "expected": "2026-12-19",
   "status": "PENDING",
   "lines": [
    {
     "product": 1008,
     "qty": 200,
     "received": 0,
     "cancelled": 0,
     "price": 210
    },
    {
     "product": 1027,
     "qty": 100,
     "received": 0,
     "cancelled": 0,
     "price": 135
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0090",
   "vendor": "V-201",
   "date": "2026-12-11",
   "expected": "2026-12-18",
   "status": "PENDING",
   "lines": [
    {
     "product": 1001,
     "qty": 80,
     "received": 0,
     "cancelled": 0,
     "price": 2150
    },
    {
     "product": 1002,
     "qty": 500,
     "received": 0,
     "cancelled": 0,
     "price": 118
    },
    {
     "product": 1013,
     "qty": 200,
     "received": 0,
     "cancelled": 0,
     "price": 112
    },
    {
     "product": 1023,
     "qty": 120,
     "received": 0,
     "cancelled": 0,
     "price": 128
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": [
    "SO-2026-0139"
   ]
  },
  {
   "no": "PO-2026-0089",
   "vendor": "V-204",
   "date": "2026-12-10",
   "expected": "2026-12-17",
   "status": "PENDING",
   "lines": [
    {
     "product": 1007,
     "qty": 300,
     "received": 0,
     "cancelled": 0,
     "price": 365
    },
    {
     "product": 1028,
     "qty": 100,
     "received": 0,
     "cancelled": 0,
     "price": 38
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": [
    "SO-2026-0139"
   ]
  },
  {
   "no": "PO-2026-0088",
   "vendor": "V-206",
   "date": "2026-12-08",
   "expected": "2026-12-15",
   "status": "RECEIVED",
   "lines": [
    {
     "product": 1017,
     "qty": 400,
     "received": 400,
     "cancelled": 0,
     "price": 58
    },
    {
     "product": 1019,
     "qty": 300,
     "received": 300,
     "cancelled": 0,
     "price": 46
    },
    {
     "product": 1018,
     "qty": 200,
     "received": 200,
     "cancelled": 0,
     "price": 62
    },
    {
     "product": 1020,
     "qty": 150,
     "received": 150,
     "cancelled": 0,
     "price": 65
    },
    {
     "product": 1021,
     "qty": 150,
     "received": 150,
     "cancelled": 0,
     "price": 88
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0087",
   "vendor": "V-202",
   "date": "2026-12-02",
   "expected": "2026-12-09",
   "status": "PARTIALLY_RECEIVED",
   "lines": [
    {
     "product": 1003,
     "qty": 60,
     "received": 40,
     "cancelled": 0,
     "price": 1820
    },
    {
     "product": 1004,
     "qty": 240,
     "received": 0,
     "cancelled": 0,
     "price": 158
    },
    {
     "product": 1016,
     "qty": 50,
     "received": 50,
     "cancelled": 0,
     "price": 890
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0086",
   "vendor": "V-207",
   "date": "2026-12-01",
   "expected": "2026-12-08",
   "status": "PARTIALLY_CLOSED",
   "lines": [
    {
     "product": 1010,
     "qty": 300,
     "received": 120,
     "cancelled": 180,
     "price": 88
    },
    {
     "product": 1025,
     "qty": 150,
     "received": 100,
     "cancelled": 50,
     "price": 32
    },
    {
     "product": 1026,
     "qty": 50,
     "received": 30,
     "cancelled": 20,
     "price": 145
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0085",
   "vendor": "V-208",
   "date": "2026-11-28",
   "expected": "2026-12-05",
   "status": "RECEIVED",
   "lines": [
    {
     "product": 1011,
     "qty": 120,
     "received": 120,
     "cancelled": 0,
     "price": 420
    },
    {
     "product": 1024,
     "qty": 80,
     "received": 80,
     "cancelled": 0,
     "price": 360
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0084",
   "vendor": "V-203",
   "date": "2026-11-26",
   "expected": "2026-12-03",
   "status": "RECEIVED",
   "lines": [
    {
     "product": 1005,
     "qty": 100,
     "received": 100,
     "cancelled": 0,
     "price": 1980
    },
    {
     "product": 1006,
     "qty": 1000,
     "received": 1000,
     "cancelled": 0,
     "price": 18
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0083",
   "vendor": "V-209",
   "date": "2026-11-24",
   "expected": "2026-12-01",
   "status": "CANCELLED",
   "lines": [
    {
     "product": 1012,
     "qty": 200,
     "received": 0,
     "cancelled": 200,
     "price": 128
    },
    {
     "product": 1032,
     "qty": 100,
     "received": 0,
     "cancelled": 100,
     "price": 82
    },
    {
     "product": 1033,
     "qty": 100,
     "received": 0,
     "cancelled": 100,
     "price": 95
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  },
  {
   "no": "PO-2026-0082",
   "vendor": "V-201",
   "date": "2026-11-20",
   "expected": "2026-11-27",
   "status": "RECEIVED",
   "lines": [
    {
     "product": 1001,
     "qty": 100,
     "received": 100,
     "cancelled": 0,
     "price": 2150
    },
    {
     "product": 1002,
     "qty": 600,
     "received": 600,
     "cancelled": 0,
     "price": 118
    },
    {
     "product": 1013,
     "qty": 400,
     "received": 400,
     "cancelled": 0,
     "price": 112
    },
    {
     "product": 1014,
     "qty": 300,
     "received": 300,
     "cancelled": 0,
     "price": 96
    },
    {
     "product": 1022,
     "qty": 100,
     "received": 100,
     "cancelled": 0,
     "price": 58
    }
   ],
   "discount": 0,
   "notes": "",
   "storeOrders": []
  }
 ],
 "purchaseInvoices": [
  {
   "no": "PINV-2026-0061",
   "date": "2026-12-12",
   "po": "PO-2026-0088",
   "vendor": "V-206",
   "lines": [
    {
     "product": 1017,
     "qty": 400,
     "price": 58,
     "gst": 5
    },
    {
     "product": 1019,
     "qty": 300,
     "price": 46,
     "gst": 5
    },
    {
     "product": 1018,
     "qty": 200,
     "price": 62,
     "gst": 5
    },
    {
     "product": 1020,
     "qty": 150,
     "price": 65,
     "gst": 5
    },
    {
     "product": 1021,
     "qty": 150,
     "price": 88,
     "gst": 5
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "PINV-2026-0060",
   "date": "2026-12-07",
   "po": "PO-2026-0082",
   "vendor": "V-201",
   "lines": [
    {
     "product": 1001,
     "qty": 100,
     "price": 2150,
     "gst": 5
    },
    {
     "product": 1002,
     "qty": 600,
     "price": 118,
     "gst": 5
    },
    {
     "product": 1013,
     "qty": 400,
     "price": 112,
     "gst": 5
    },
    {
     "product": 1014,
     "qty": 300,
     "price": 96,
     "gst": 5
    },
    {
     "product": 1022,
     "qty": 100,
     "price": 58,
     "gst": 5
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "PINV-2026-0059",
   "date": "2026-12-06",
   "po": "PO-2026-0087",
   "vendor": "V-202",
   "lines": [
    {
     "product": 1003,
     "qty": 40,
     "price": 1820,
     "gst": 5
    },
    {
     "product": 1016,
     "qty": 50,
     "price": 890,
     "gst": 5
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "PINV-2026-0058",
   "date": "2026-12-04",
   "po": "PO-2026-0086",
   "vendor": "V-207",
   "lines": [
    {
     "product": 1010,
     "qty": 120,
     "price": 88,
     "gst": 18
    },
    {
     "product": 1025,
     "qty": 100,
     "price": 32,
     "gst": 18
    },
    {
     "product": 1026,
     "qty": 30,
     "price": 145,
     "gst": 18
    }
   ],
   "discount": 0.0,
   "taxType": "IGST"
  },
  {
   "no": "PINV-2026-0057",
   "date": "2026-12-02",
   "po": "PO-2026-0085",
   "vendor": "V-208",
   "lines": [
    {
     "product": 1011,
     "qty": 120,
     "price": 420,
     "gst": 18
    },
    {
     "product": 1024,
     "qty": 80,
     "price": 360,
     "gst": 18
    }
   ],
   "discount": 0.0,
   "taxType": "IGST"
  },
  {
   "no": "PINV-2026-0056",
   "date": "2026-12-01",
   "po": "PO-2026-0084",
   "vendor": "V-203",
   "lines": [
    {
     "product": 1005,
     "qty": 100,
     "price": 1980,
     "gst": 5
    },
    {
     "product": 1006,
     "qty": 1000,
     "price": 18,
     "gst": 0
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  }
 ],
 "storeOrders": [
  {
   "no": "SO-2026-0151",
   "store": "ST-308",
   "date": "2026-12-13",
   "status": "PENDING",
   "lines": [
    {
     "product": 1006,
     "qty": 50,
     "delivered": 0,
     "cancelled": 0,
     "price": 24,
     "disc": 0
    },
    {
     "product": 1012,
     "qty": 30,
     "delivered": 0,
     "cancelled": 0,
     "price": 150,
     "disc": 5
    },
    {
     "product": 1013,
     "qty": 20,
     "delivered": 0,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    },
    {
     "product": 1008,
     "qty": 20,
     "delivered": 0,
     "cancelled": 0,
     "price": 245,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": null
  },
  {
   "no": "SO-2026-0150",
   "store": "ST-302",
   "date": "2026-12-13",
   "status": "PENDING",
   "lines": [
    {
     "product": 1006,
     "qty": 50,
     "delivered": 0,
     "cancelled": 0,
     "price": 24,
     "disc": 0
    },
    {
     "product": 1012,
     "qty": 20,
     "delivered": 0,
     "cancelled": 0,
     "price": 150,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 15,
     "delivered": 0,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    }
   ],
   "discount": 123.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": null
  },
  {
   "no": "SO-2026-0149",
   "store": "ST-306",
   "date": "2026-12-12",
   "status": "PENDING",
   "lines": [
    {
     "product": 1004,
     "qty": 120,
     "delivered": 0,
     "cancelled": 0,
     "price": 182,
     "disc": 0
    },
    {
     "product": 1010,
     "qty": 80,
     "delivered": 0,
     "cancelled": 0,
     "price": 105,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": null
  },
  {
   "no": "SO-2026-0148",
   "store": "ST-303",
   "date": "2026-12-12",
   "status": "PENDING",
   "lines": [
    {
     "product": 1001,
     "qty": 10,
     "delivered": 0,
     "cancelled": 0,
     "price": 2450,
     "disc": 0
    },
    {
     "product": 1003,
     "qty": 25,
     "delivered": 0,
     "cancelled": 0,
     "price": 2050,
     "disc": 0
    },
    {
     "product": 1004,
     "qty": 60,
     "delivered": 0,
     "cancelled": 0,
     "price": 182,
     "disc": 0
    },
    {
     "product": 1009,
     "qty": 20,
     "delivered": 0,
     "cancelled": 0,
     "price": 52,
     "disc": 0
    },
    {
     "product": 1006,
     "qty": 100,
     "delivered": 0,
     "cancelled": 0,
     "price": 24,
     "disc": 0
    }
   ],
   "discount": 1802.2,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": null
  },
  {
   "no": "SO-2026-0147",
   "store": "ST-305",
   "date": "2026-12-12",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1024,
     "qty": 29,
     "delivered": 29,
     "cancelled": 0,
     "price": 410,
     "disc": 0
    },
    {
     "product": 1029,
     "qty": 5,
     "delivered": 5,
     "cancelled": 0,
     "price": 1850,
     "disc": 0
    },
    {
     "product": 1034,
     "qty": 3,
     "delivered": 3,
     "cancelled": 0,
     "price": 1900,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-13"
  },
  {
   "no": "SO-2026-0146",
   "store": "ST-304",
   "date": "2026-12-09",
   "status": "PARTIALLY_DELIVERED",
   "lines": [
    {
     "product": 1002,
     "qty": 122,
     "delivered": 122,
     "cancelled": 0,
     "price": 135,
     "disc": 0
    },
    {
     "product": 1012,
     "qty": 69,
     "delivered": 69,
     "cancelled": 0,
     "price": 150,
     "disc": 0
    },
    {
     "product": 1018,
     "qty": 110,
     "delivered": 110,
     "cancelled": 0,
     "price": 75,
     "disc": 0
    },
    {
     "product": 1023,
     "qty": 42,
     "delivered": 42,
     "cancelled": 0,
     "price": 148,
     "disc": 0
    },
    {
     "product": 1017,
     "qty": 40,
     "delivered": 0,
     "cancelled": 0,
     "price": 70,
     "disc": 0
    }
   ],
   "discount": 881.72,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-10"
  },
  {
   "no": "SO-2026-0145",
   "store": "ST-310",
   "date": "2026-12-09",
   "status": "CANCELLED",
   "lines": [
    {
     "product": 1005,
     "qty": 10,
     "delivered": 0,
     "cancelled": 10,
     "price": 2200,
     "disc": 0
    },
    {
     "product": 1028,
     "qty": 40,
     "delivered": 0,
     "cancelled": 40,
     "price": 46,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": null
  },
  {
   "no": "SO-2026-0144",
   "store": "ST-309",
   "date": "2026-12-11",
   "status": "PARTIALLY_CLOSED",
   "lines": [
    {
     "product": 1012,
     "qty": 90,
     "delivered": 90,
     "cancelled": 0,
     "price": 150,
     "disc": 0
    },
    {
     "product": 1018,
     "qty": 140,
     "delivered": 140,
     "cancelled": 0,
     "price": 75,
     "disc": 0
    },
    {
     "product": 1023,
     "qty": 40,
     "delivered": 40,
     "cancelled": 0,
     "price": 148,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 25,
     "delivered": 0,
     "cancelled": 25,
     "price": 130,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-12"
  },
  {
   "no": "SO-2026-0143",
   "store": "ST-302",
   "date": "2026-12-07",
   "status": "PARTIALLY_DELIVERED",
   "lines": [
    {
     "product": 1013,
     "qty": 58,
     "delivered": 58,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    },
    {
     "product": 1019,
     "qty": 90,
     "delivered": 90,
     "cancelled": 0,
     "price": 56,
     "disc": 0
    },
    {
     "product": 1018,
     "qty": 20,
     "delivered": 0,
     "cancelled": 0,
     "price": 75,
     "disc": 0
    }
   ],
   "discount": 281.6,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-08"
  },
  {
   "no": "SO-2026-0142",
   "store": "ST-307",
   "date": "2026-12-07",
   "status": "CANCELLED",
   "lines": [
    {
     "product": 1004,
     "qty": 90,
     "delivered": 0,
     "cancelled": 90,
     "price": 182,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": null
  },
  {
   "no": "SO-2026-0141",
   "store": "ST-307",
   "date": "2026-12-09",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1019,
     "qty": 342,
     "delivered": 342,
     "cancelled": 0,
     "price": 56,
     "disc": 0
    },
    {
     "product": 1024,
     "qty": 39,
     "delivered": 39,
     "cancelled": 0,
     "price": 410,
     "disc": 0
    },
    {
     "product": 1029,
     "qty": 7,
     "delivered": 7,
     "cancelled": 0,
     "price": 1850,
     "disc": 0
    },
    {
     "product": 1034,
     "qty": 5,
     "delivered": 5,
     "cancelled": 0,
     "price": 1900,
     "disc": 0
    },
    {
     "product": 1008,
     "qty": 26,
     "delivered": 26,
     "cancelled": 0,
     "price": 245,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-10"
  },
  {
   "no": "SO-2026-0140",
   "store": "ST-304",
   "date": "2026-12-07",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1031,
     "qty": 179,
     "delivered": 179,
     "cancelled": 0,
     "price": 148,
     "disc": 0
    },
    {
     "product": 1002,
     "qty": 163,
     "delivered": 163,
     "cancelled": 0,
     "price": 135,
     "disc": 0
    },
    {
     "product": 1012,
     "qty": 118,
     "delivered": 118,
     "cancelled": 0,
     "price": 150,
     "disc": 0
    },
    {
     "product": 1018,
     "qty": 176,
     "delivered": 176,
     "cancelled": 0,
     "price": 75,
     "disc": 0
    },
    {
     "product": 1023,
     "qty": 60,
     "delivered": 60,
     "cancelled": 0,
     "price": 148,
     "disc": 0
    }
   ],
   "discount": 1765.54,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-08"
  },
  {
   "no": "SO-2026-0139",
   "store": "ST-303",
   "date": "2026-12-04",
   "status": "PARTIALLY_DELIVERED",
   "lines": [
    {
     "product": 1001,
     "qty": 8,
     "delivered": 8,
     "cancelled": 0,
     "price": 2450,
     "disc": 0
    },
    {
     "product": 1002,
     "qty": 150,
     "delivered": 100,
     "cancelled": 0,
     "price": 135,
     "disc": 0
    },
    {
     "product": 1007,
     "qty": 40,
     "delivered": 10,
     "cancelled": 0,
     "price": 420,
     "disc": 0
    },
    {
     "product": 1008,
     "qty": 24,
     "delivered": 24,
     "cancelled": 0,
     "price": 245,
     "disc": 0
    },
    {
     "product": 1011,
     "qty": 10,
     "delivered": 10,
     "cancelled": 0,
     "price": 480,
     "disc": 0
    }
   ],
   "discount": 1346.6,
   "address": "",
   "notes": "",
   "purchaseOrders": [
    "PO-2026-0090",
    "PO-2026-0089"
   ],
   "deliveredOn": "2026-12-05"
  },
  {
   "no": "SO-2026-0137",
   "store": "ST-305",
   "date": "2026-12-05",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1005,
     "qty": 8,
     "delivered": 8,
     "cancelled": 0,
     "price": 2200,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 86,
     "delivered": 86,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    },
    {
     "product": 1019,
     "qty": 161,
     "delivered": 161,
     "cancelled": 0,
     "price": 56,
     "disc": 0
    },
    {
     "product": 1024,
     "qty": 16,
     "delivered": 16,
     "cancelled": 0,
     "price": 410,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-06"
  },
  {
   "no": "SO-2026-0136",
   "store": "ST-306",
   "date": "2026-12-08",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1025,
     "qty": 80,
     "delivered": 80,
     "cancelled": 0,
     "price": 38,
     "disc": 0
    },
    {
     "product": 1030,
     "qty": 12,
     "delivered": 12,
     "cancelled": 0,
     "price": 165,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-09"
  },
  {
   "no": "SO-2026-0135",
   "store": "ST-309",
   "date": "2026-12-03",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1032,
     "qty": 238,
     "delivered": 238,
     "cancelled": 0,
     "price": 96,
     "disc": 0
    },
    {
     "product": 1005,
     "qty": 7,
     "delivered": 7,
     "cancelled": 0,
     "price": 2200,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 88,
     "delivered": 88,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    },
    {
     "product": 1019,
     "qty": 153,
     "delivered": 153,
     "cancelled": 0,
     "price": 56,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-04"
  },
  {
   "no": "SO-2026-0134",
   "store": "ST-308",
   "date": "2026-12-02",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1021,
     "qty": 149,
     "delivered": 149,
     "cancelled": 0,
     "price": 104,
     "disc": 0
    },
    {
     "product": 1026,
     "qty": 57,
     "delivered": 57,
     "cancelled": 0,
     "price": 170,
     "disc": 0
    },
    {
     "product": 1031,
     "qty": 52,
     "delivered": 52,
     "cancelled": 0,
     "price": 148,
     "disc": 0
    },
    {
     "product": 1002,
     "qty": 43,
     "delivered": 43,
     "cancelled": 0,
     "price": 135,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-03"
  },
  {
   "no": "SO-2026-0132",
   "store": "ST-302",
   "date": "2026-12-01",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1027,
     "qty": 115,
     "delivered": 115,
     "cancelled": 0,
     "price": 160,
     "disc": 0
    },
    {
     "product": 1032,
     "qty": 160,
     "delivered": 160,
     "cancelled": 0,
     "price": 96,
     "disc": 0
    },
    {
     "product": 1005,
     "qty": 6,
     "delivered": 6,
     "cancelled": 0,
     "price": 2200,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 71,
     "delivered": 71,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    },
    {
     "product": 1019,
     "qty": 110,
     "delivered": 110,
     "cancelled": 0,
     "price": 56,
     "disc": 0
    }
   ],
   "discount": 1247.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-02"
  },
  {
   "no": "SO-2026-0129",
   "store": "ST-304",
   "date": "2026-11-30",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1033,
     "qty": 252,
     "delivered": 252,
     "cancelled": 0,
     "price": 115,
     "disc": 0
    },
    {
     "product": 1006,
     "qty": 1005,
     "delivered": 1005,
     "cancelled": 0,
     "price": 24,
     "disc": 0
    },
    {
     "product": 1014,
     "qty": 172,
     "delivered": 172,
     "cancelled": 0,
     "price": 112,
     "disc": 0
    },
    {
     "product": 1020,
     "qty": 185,
     "delivered": 185,
     "cancelled": 0,
     "price": 78,
     "disc": 0
    },
    {
     "product": 1025,
     "qty": 254,
     "delivered": 254,
     "cancelled": 0,
     "price": 38,
     "disc": 0
    }
   ],
   "discount": 1928.92,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-01"
  },
  {
   "no": "SO-2026-0128",
   "store": "ST-301",
   "date": "2026-11-30",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1022,
     "qty": 311,
     "delivered": 311,
     "cancelled": 0,
     "price": 68,
     "disc": 0
    },
    {
     "product": 1027,
     "qty": 83,
     "delivered": 83,
     "cancelled": 0,
     "price": 160,
     "disc": 0
    },
    {
     "product": 1032,
     "qty": 110,
     "delivered": 110,
     "cancelled": 0,
     "price": 96,
     "disc": 0
    },
    {
     "product": 1005,
     "qty": 4,
     "delivered": 4,
     "cancelled": 0,
     "price": 2200,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-01"
  },
  {
   "no": "SO-2026-0127",
   "store": "ST-303",
   "date": "2026-11-22",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1001,
     "qty": 7,
     "delivered": 7,
     "cancelled": 0,
     "price": 2450,
     "disc": 0
    },
    {
     "product": 1011,
     "qty": 32,
     "delivered": 32,
     "cancelled": 0,
     "price": 480,
     "disc": 0
    },
    {
     "product": 1017,
     "qty": 174,
     "delivered": 174,
     "cancelled": 0,
     "price": 70,
     "disc": 0
    },
    {
     "product": 1022,
     "qty": 135,
     "delivered": 135,
     "cancelled": 0,
     "price": 68,
     "disc": 0
    },
    {
     "product": 1027,
     "qty": 38,
     "delivered": 38,
     "cancelled": 0,
     "price": 160,
     "disc": 0
    }
   ],
   "discount": 1199.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-11-24"
  },
  {
   "no": "SO-2026-0124",
   "store": "ST-307",
   "date": "2026-12-02",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1006,
     "qty": 205,
     "delivered": 205,
     "cancelled": 0,
     "price": 24,
     "disc": 0
    },
    {
     "product": 1014,
     "qty": 34,
     "delivered": 34,
     "cancelled": 0,
     "price": 112,
     "disc": 0
    },
    {
     "product": 1020,
     "qty": 28,
     "delivered": 28,
     "cancelled": 0,
     "price": 78,
     "disc": 0
    }
   ],
   "discount": 0.0,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-12-03"
  },
  {
   "no": "SO-2026-0112",
   "store": "ST-303",
   "date": "2026-11-07",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1027,
     "qty": 98,
     "delivered": 98,
     "cancelled": 0,
     "price": 160,
     "disc": 0
    },
    {
     "product": 1032,
     "qty": 102,
     "delivered": 102,
     "cancelled": 0,
     "price": 96,
     "disc": 0
    },
    {
     "product": 1005,
     "qty": 4,
     "delivered": 4,
     "cancelled": 0,
     "price": 2200,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 45,
     "delivered": 45,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    }
   ],
   "discount": 802.44,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-11-08"
  },
  {
   "no": "SO-2026-0098",
   "store": "ST-303",
   "date": "2026-10-21",
   "status": "PARTIALLY_CLOSED",
   "lines": [
    {
     "product": 1005,
     "qty": 6,
     "delivered": 6,
     "cancelled": 0,
     "price": 2200,
     "disc": 0
    },
    {
     "product": 1013,
     "qty": 83,
     "delivered": 83,
     "cancelled": 0,
     "price": 130,
     "disc": 0
    },
    {
     "product": 1019,
     "qty": 154,
     "delivered": 154,
     "cancelled": 0,
     "price": 56,
     "disc": 0
    },
    {
     "product": 1024,
     "qty": 16,
     "delivered": 16,
     "cancelled": 0,
     "price": 410,
     "disc": 0
    },
    {
     "product": 1029,
     "qty": 2,
     "delivered": 2,
     "cancelled": 0,
     "price": 1850,
     "disc": 0
    },
    {
     "product": 1009,
     "qty": 30,
     "delivered": 0,
     "cancelled": 30,
     "price": 52,
     "disc": 0
    }
   ],
   "discount": 888.68,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-10-23"
  },
  {
   "no": "SO-2026-0085",
   "store": "ST-303",
   "date": "2026-10-02",
   "status": "DELIVERED",
   "lines": [
    {
     "product": 1018,
     "qty": 174,
     "delivered": 174,
     "cancelled": 0,
     "price": 75,
     "disc": 0
    },
    {
     "product": 1023,
     "qty": 69,
     "delivered": 69,
     "cancelled": 0,
     "price": 148,
     "disc": 0
    },
    {
     "product": 1028,
     "qty": 126,
     "delivered": 126,
     "cancelled": 0,
     "price": 46,
     "disc": 0
    }
   ],
   "discount": 581.16,
   "address": "",
   "notes": "",
   "purchaseOrders": [],
   "deliveredOn": "2026-10-03"
  }
 ],
 "sales": [
  {
   "no": "SL-2026-0420",
   "invoice": "SINV-2026-0315",
   "date": "2026-12-13",
   "store": "ST-310",
   "type": "DIRECT",
   "ref": null,
   "lines": [
    {
     "product": 1001,
     "qty": 3,
     "price": 2450,
     "disc": 0,
     "gst": 5,
     "mrp": 2750.0
    },
    {
     "product": 1011,
     "qty": 12,
     "price": 480,
     "disc": 0,
     "gst": 18,
     "mrp": 600
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0419",
   "invoice": "SINV-2026-0314",
   "date": "2026-12-13",
   "store": "ST-305",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0147",
   "lines": [
    {
     "product": 1024,
     "qty": 29,
     "price": 410,
     "disc": 0,
     "gst": 18,
     "mrp": 530
    },
    {
     "product": 1029,
     "qty": 5,
     "price": 1850,
     "disc": 0,
     "gst": 5,
     "mrp": 2035
    },
    {
     "product": 1034,
     "qty": 3,
     "price": 1900,
     "disc": 0,
     "gst": 5,
     "mrp": 2090
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0418",
   "invoice": "SINV-2026-0313",
   "date": "2026-12-12",
   "store": "ST-309",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0144",
   "lines": [
    {
     "product": 1012,
     "qty": 90,
     "price": 150,
     "disc": 0,
     "gst": 18,
     "mrp": 195
    },
    {
     "product": 1018,
     "qty": 140,
     "price": 75,
     "disc": 0,
     "gst": 5,
     "mrp": 80
    },
    {
     "product": 1023,
     "qty": 40,
     "price": 148,
     "disc": 0,
     "gst": 5,
     "mrp": 165
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0417",
   "invoice": "SINV-2026-0312",
   "date": "2026-12-11",
   "store": "ST-308",
   "type": "DIRECT",
   "ref": null,
   "lines": [
    {
     "product": 1030,
     "qty": 46,
     "price": 165,
     "disc": 0,
     "gst": 5,
     "mrp": 180
    },
    {
     "product": 1001,
     "qty": 2,
     "price": 2450,
     "disc": 0,
     "gst": 5,
     "mrp": 2750.0
    },
    {
     "product": 1011,
     "qty": 7,
     "price": 480,
     "disc": 0,
     "gst": 18,
     "mrp": 600
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0416",
   "invoice": "SINV-2026-0311",
   "date": "2026-12-10",
   "store": "ST-307",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0141",
   "lines": [
    {
     "product": 1019,
     "qty": 342,
     "price": 56,
     "disc": 0,
     "gst": 5,
     "mrp": 60
    },
    {
     "product": 1024,
     "qty": 39,
     "price": 410,
     "disc": 0,
     "gst": 18,
     "mrp": 530
    },
    {
     "product": 1029,
     "qty": 7,
     "price": 1850,
     "disc": 0,
     "gst": 5,
     "mrp": 2035
    },
    {
     "product": 1034,
     "qty": 5,
     "price": 1900,
     "disc": 0,
     "gst": 5,
     "mrp": 2090
    },
    {
     "product": 1008,
     "qty": 26,
     "price": 245,
     "disc": 0,
     "gst": 5,
     "mrp": 270.0
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0415",
   "invoice": "SINV-2026-0310",
   "date": "2026-12-10",
   "store": "ST-304",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0146",
   "lines": [
    {
     "product": 1002,
     "qty": 122,
     "price": 135,
     "disc": 0,
     "gst": 5,
     "mrp": 150.0
    },
    {
     "product": 1012,
     "qty": 69,
     "price": 150,
     "disc": 0,
     "gst": 18,
     "mrp": 195
    },
    {
     "product": 1018,
     "qty": 110,
     "price": 75,
     "disc": 0,
     "gst": 5,
     "mrp": 80
    },
    {
     "product": 1023,
     "qty": 42,
     "price": 148,
     "disc": 0,
     "gst": 5,
     "mrp": 165
    }
   ],
   "discount": 825.72,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0414",
   "invoice": "SINV-2026-0309",
   "date": "2026-12-09",
   "store": "ST-306",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0136",
   "lines": [
    {
     "product": 1025,
     "qty": 80,
     "price": 38,
     "disc": 0,
     "gst": 18,
     "mrp": 50
    },
    {
     "product": 1030,
     "qty": 12,
     "price": 165,
     "disc": 0,
     "gst": 5,
     "mrp": 180
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0413",
   "invoice": "SINV-2026-0308",
   "date": "2026-12-08",
   "store": "ST-302",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0143",
   "lines": [
    {
     "product": 1013,
     "qty": 58,
     "price": 130,
     "disc": 0,
     "gst": 5,
     "mrp": 145.0
    },
    {
     "product": 1019,
     "qty": 90,
     "price": 56,
     "disc": 0,
     "gst": 5,
     "mrp": 60
    }
   ],
   "discount": 251.6,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0412",
   "invoice": "SINV-2026-0307",
   "date": "2026-12-08",
   "store": "ST-304",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0140",
   "lines": [
    {
     "product": 1031,
     "qty": 179,
     "price": 148,
     "disc": 0,
     "gst": 5,
     "mrp": 165
    },
    {
     "product": 1002,
     "qty": 163,
     "price": 135,
     "disc": 0,
     "gst": 5,
     "mrp": 150.0
    },
    {
     "product": 1012,
     "qty": 118,
     "price": 150,
     "disc": 0,
     "gst": 18,
     "mrp": 195
    },
    {
     "product": 1018,
     "qty": 176,
     "price": 75,
     "disc": 0,
     "gst": 5,
     "mrp": 80
    },
    {
     "product": 1023,
     "qty": 60,
     "price": 148,
     "disc": 0,
     "gst": 5,
     "mrp": 165
    }
   ],
   "discount": 1765.54,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0411",
   "invoice": "SINV-2026-0306",
   "date": "2026-12-07",
   "store": "ST-301",
   "type": "DIRECT",
   "ref": null,
   "lines": [
    {
     "product": 1020,
     "qty": 159,
     "price": 78,
     "disc": 0,
     "gst": 5,
     "mrp": 85
    },
    {
     "product": 1025,
     "qty": 253,
     "price": 38,
     "disc": 0,
     "gst": 18,
     "mrp": 50
    },
    {
     "product": 1030,
     "qty": 33,
     "price": 165,
     "disc": 0,
     "gst": 5,
     "mrp": 180
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0410",
   "invoice": "SINV-2026-0305",
   "date": "2026-12-06",
   "store": "ST-305",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0137",
   "lines": [
    {
     "product": 1005,
     "qty": 8,
     "price": 2200,
     "disc": 0,
     "gst": 5,
     "mrp": 2400.0
    },
    {
     "product": 1013,
     "qty": 86,
     "price": 130,
     "disc": 0,
     "gst": 5,
     "mrp": 145.0
    },
    {
     "product": 1019,
     "qty": 161,
     "price": 56,
     "disc": 0,
     "gst": 5,
     "mrp": 60
    },
    {
     "product": 1024,
     "qty": 16,
     "price": 410,
     "disc": 0,
     "gst": 18,
     "mrp": 530
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0409",
   "invoice": "SINV-2026-0304",
   "date": "2026-12-05",
   "store": "ST-303",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0139",
   "lines": [
    {
     "product": 1001,
     "qty": 8,
     "price": 2450,
     "disc": 0,
     "gst": 5,
     "mrp": 2750.0
    },
    {
     "product": 1002,
     "qty": 100,
     "price": 135,
     "disc": 0,
     "gst": 5,
     "mrp": 150.0
    },
    {
     "product": 1007,
     "qty": 10,
     "price": 420,
     "disc": 0,
     "gst": 5,
     "mrp": 450.0
    },
    {
     "product": 1008,
     "qty": 24,
     "price": 245,
     "disc": 0,
     "gst": 5,
     "mrp": 270.0
    },
    {
     "product": 1011,
     "qty": 10,
     "price": 480,
     "disc": 0,
     "gst": 18,
     "mrp": 600
    }
   ],
   "discount": 959.6,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0408",
   "invoice": "SINV-2026-0303",
   "date": "2026-12-04",
   "store": "ST-310",
   "type": "DIRECT",
   "ref": null,
   "lines": [
    {
     "product": 1014,
     "qty": 77,
     "price": 112,
     "disc": 0,
     "gst": 5,
     "mrp": 125.0
    },
    {
     "product": 1020,
     "qty": 74,
     "price": 78,
     "disc": 0,
     "gst": 5,
     "mrp": 85
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0407",
   "invoice": "SINV-2026-0302",
   "date": "2026-12-04",
   "store": "ST-309",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0135",
   "lines": [
    {
     "product": 1032,
     "qty": 238,
     "price": 96,
     "disc": 0,
     "gst": 18,
     "mrp": 125
    },
    {
     "product": 1005,
     "qty": 7,
     "price": 2200,
     "disc": 0,
     "gst": 5,
     "mrp": 2400.0
    },
    {
     "product": 1013,
     "qty": 88,
     "price": 130,
     "disc": 0,
     "gst": 5,
     "mrp": 145.0
    },
    {
     "product": 1019,
     "qty": 153,
     "price": 56,
     "disc": 0,
     "gst": 5,
     "mrp": 60
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0406",
   "invoice": "SINV-2026-0301",
   "date": "2026-12-03",
   "store": "ST-308",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0134",
   "lines": [
    {
     "product": 1021,
     "qty": 149,
     "price": 104,
     "disc": 0,
     "gst": 5,
     "mrp": 115
    },
    {
     "product": 1026,
     "qty": 57,
     "price": 170,
     "disc": 0,
     "gst": 18,
     "mrp": 220
    },
    {
     "product": 1031,
     "qty": 52,
     "price": 148,
     "disc": 0,
     "gst": 5,
     "mrp": 165
    },
    {
     "product": 1002,
     "qty": 43,
     "price": 135,
     "disc": 0,
     "gst": 5,
     "mrp": 150.0
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0405",
   "invoice": "SINV-2026-0300",
   "date": "2026-12-03",
   "store": "ST-307",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0124",
   "lines": [
    {
     "product": 1006,
     "qty": 205,
     "price": 24,
     "disc": 0,
     "gst": 0,
     "mrp": 30.0
    },
    {
     "product": 1014,
     "qty": 34,
     "price": 112,
     "disc": 0,
     "gst": 5,
     "mrp": 125.0
    },
    {
     "product": 1020,
     "qty": 28,
     "price": 78,
     "disc": 0,
     "gst": 5,
     "mrp": 85
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0404",
   "invoice": "SINV-2026-0299",
   "date": "2026-12-02",
   "store": "ST-302",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0132",
   "lines": [
    {
     "product": 1027,
     "qty": 115,
     "price": 160,
     "disc": 0,
     "gst": 5,
     "mrp": 175
    },
    {
     "product": 1032,
     "qty": 160,
     "price": 96,
     "disc": 0,
     "gst": 18,
     "mrp": 125
    },
    {
     "product": 1005,
     "qty": 6,
     "price": 2200,
     "disc": 0,
     "gst": 5,
     "mrp": 2400.0
    },
    {
     "product": 1013,
     "qty": 71,
     "price": 130,
     "disc": 0,
     "gst": 5,
     "mrp": 145.0
    },
    {
     "product": 1019,
     "qty": 110,
     "price": 56,
     "disc": 0,
     "gst": 5,
     "mrp": 60
    }
   ],
   "discount": 1247.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0403",
   "invoice": "SINV-2026-0298",
   "date": "2026-12-02",
   "store": "ST-306",
   "type": "DIRECT",
   "ref": null,
   "lines": [
    {
     "product": 1016,
     "qty": 8,
     "price": 1010,
     "disc": 0,
     "gst": 5,
     "mrp": 1110
    },
    {
     "product": 1021,
     "qty": 63,
     "price": 104,
     "disc": 0,
     "gst": 5,
     "mrp": 115
    },
    {
     "product": 1026,
     "qty": 22,
     "price": 170,
     "disc": 0,
     "gst": 18,
     "mrp": 220
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0402",
   "invoice": "SINV-2026-0297",
   "date": "2026-12-01",
   "store": "ST-304",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0129",
   "lines": [
    {
     "product": 1033,
     "qty": 252,
     "price": 115,
     "disc": 0,
     "gst": 18,
     "mrp": 150
    },
    {
     "product": 1006,
     "qty": 1005,
     "price": 24,
     "disc": 0,
     "gst": 0,
     "mrp": 30.0
    },
    {
     "product": 1014,
     "qty": 172,
     "price": 112,
     "disc": 0,
     "gst": 5,
     "mrp": 125.0
    },
    {
     "product": 1020,
     "qty": 185,
     "price": 78,
     "disc": 0,
     "gst": 5,
     "mrp": 85
    },
    {
     "product": 1025,
     "qty": 254,
     "price": 38,
     "disc": 0,
     "gst": 18,
     "mrp": 50
    }
   ],
   "discount": 1928.92,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0401",
   "invoice": "SINV-2026-0296",
   "date": "2026-12-01",
   "store": "ST-301",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0128",
   "lines": [
    {
     "product": 1022,
     "qty": 311,
     "price": 68,
     "disc": 0,
     "gst": 5,
     "mrp": 75
    },
    {
     "product": 1027,
     "qty": 83,
     "price": 160,
     "disc": 0,
     "gst": 5,
     "mrp": 175
    },
    {
     "product": 1032,
     "qty": 110,
     "price": 96,
     "disc": 0,
     "gst": 18,
     "mrp": 125
    },
    {
     "product": 1005,
     "qty": 4,
     "price": 2200,
     "disc": 0,
     "gst": 5,
     "mrp": 2400.0
    }
   ],
   "discount": 0.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0392",
   "invoice": "SINV-2026-0287",
   "date": "2026-11-24",
   "store": "ST-303",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0127",
   "lines": [
    {
     "product": 1001,
     "qty": 7,
     "price": 2450,
     "disc": 0,
     "gst": 5,
     "mrp": 2750.0
    },
    {
     "product": 1011,
     "qty": 32,
     "price": 480,
     "disc": 0,
     "gst": 18,
     "mrp": 600
    },
    {
     "product": 1017,
     "qty": 174,
     "price": 70,
     "disc": 0,
     "gst": 5,
     "mrp": 75
    },
    {
     "product": 1022,
     "qty": 135,
     "price": 68,
     "disc": 0,
     "gst": 5,
     "mrp": 75
    },
    {
     "product": 1027,
     "qty": 38,
     "price": 160,
     "disc": 0,
     "gst": 5,
     "mrp": 175
    }
   ],
   "discount": 1199.0,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0376",
   "invoice": "SINV-2026-0271",
   "date": "2026-11-08",
   "store": "ST-303",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0112",
   "lines": [
    {
     "product": 1027,
     "qty": 98,
     "price": 160,
     "disc": 0,
     "gst": 5,
     "mrp": 175
    },
    {
     "product": 1032,
     "qty": 102,
     "price": 96,
     "disc": 0,
     "gst": 18,
     "mrp": 125
    },
    {
     "product": 1005,
     "qty": 4,
     "price": 2200,
     "disc": 0,
     "gst": 5,
     "mrp": 2400.0
    },
    {
     "product": 1013,
     "qty": 45,
     "price": 130,
     "disc": 0,
     "gst": 5,
     "mrp": 145.0
    }
   ],
   "discount": 802.44,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0354",
   "invoice": "SINV-2026-0249",
   "date": "2026-10-23",
   "store": "ST-303",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0098",
   "lines": [
    {
     "product": 1005,
     "qty": 6,
     "price": 2200,
     "disc": 0,
     "gst": 5,
     "mrp": 2400.0
    },
    {
     "product": 1013,
     "qty": 83,
     "price": 130,
     "disc": 0,
     "gst": 5,
     "mrp": 145.0
    },
    {
     "product": 1019,
     "qty": 154,
     "price": 56,
     "disc": 0,
     "gst": 5,
     "mrp": 60
    },
    {
     "product": 1024,
     "qty": 16,
     "price": 410,
     "disc": 0,
     "gst": 18,
     "mrp": 530
    },
    {
     "product": 1029,
     "qty": 2,
     "price": 1850,
     "disc": 0,
     "gst": 5,
     "mrp": 2035
    }
   ],
   "discount": 857.48,
   "taxType": "CGST_SGST"
  },
  {
   "no": "SL-2026-0337",
   "invoice": "SINV-2026-0232",
   "date": "2026-10-03",
   "store": "ST-303",
   "type": "STORE_ORDER",
   "ref": "SO-2026-0085",
   "lines": [
    {
     "product": 1018,
     "qty": 174,
     "price": 75,
     "disc": 0,
     "gst": 5,
     "mrp": 80
    },
    {
     "product": 1023,
     "qty": 69,
     "price": 148,
     "disc": 0,
     "gst": 5,
     "mrp": 165
    },
    {
     "product": 1028,
     "qty": 126,
     "price": 46,
     "disc": 0,
     "gst": 5,
     "mrp": 50
    }
   ],
   "discount": 581.16,
   "taxType": "CGST_SGST"
  }
 ],
 "movements": [
  {
   "date": "2026-12-13",
   "product": 1001,
   "type": "OUT",
   "qty": 3,
   "ref": "SL-2026-0420",
   "balance": 84
  },
  {
   "date": "2026-12-13",
   "product": 1011,
   "type": "OUT",
   "qty": 12,
   "ref": "SL-2026-0420",
   "balance": 64
  },
  {
   "date": "2026-12-13",
   "product": 1024,
   "type": "OUT",
   "qty": 29,
   "ref": "SL-2026-0419",
   "balance": 58
  },
  {
   "date": "2026-12-13",
   "product": 1029,
   "type": "OUT",
   "qty": 5,
   "ref": "SL-2026-0419",
   "balance": 26
  },
  {
   "date": "2026-12-13",
   "product": 1034,
   "type": "OUT",
   "qty": 3,
   "ref": "SL-2026-0419",
   "balance": 40
  },
  {
   "date": "2026-12-12",
   "product": 1012,
   "type": "OUT",
   "qty": 90,
   "ref": "SL-2026-0418",
   "balance": 230
  },
  {
   "date": "2026-12-12",
   "product": 1018,
   "type": "OUT",
   "qty": 140,
   "ref": "SL-2026-0418",
   "balance": 200
  },
  {
   "date": "2026-12-12",
   "product": 1023,
   "type": "OUT",
   "qty": 40,
   "ref": "SL-2026-0418",
   "balance": 64
  },
  {
   "date": "2026-12-12",
   "product": 1018,
   "type": "IN",
   "qty": 200,
   "ref": "PINV-2026-0061",
   "balance": 340
  },
  {
   "date": "2026-12-12",
   "product": 1020,
   "type": "IN",
   "qty": 150,
   "ref": "PINV-2026-0061",
   "balance": 150
  },
  {
   "date": "2026-12-12",
   "product": 1021,
   "type": "IN",
   "qty": 150,
   "ref": "PINV-2026-0061",
   "balance": 150
  },
  {
   "date": "2026-12-11",
   "product": 1030,
   "type": "OUT",
   "qty": 46,
   "ref": "SL-2026-0417",
   "balance": 34
  },
  {
   "date": "2026-12-11",
   "product": 1001,
   "type": "OUT",
   "qty": 2,
   "ref": "SL-2026-0417",
   "balance": 87
  },
  {
   "date": "2026-12-11",
   "product": 1011,
   "type": "OUT",
   "qty": 7,
   "ref": "SL-2026-0417",
   "balance": 76
  },
  {
   "date": "2026-12-10",
   "product": 1019,
   "type": "OUT",
   "qty": 342,
   "ref": "SL-2026-0416",
   "balance": 268
  },
  {
   "date": "2026-12-10",
   "product": 1024,
   "type": "OUT",
   "qty": 39,
   "ref": "SL-2026-0416",
   "balance": 87
  },
  {
   "date": "2026-12-10",
   "product": 1029,
   "type": "OUT",
   "qty": 7,
   "ref": "SL-2026-0416",
   "balance": 31
  },
  {
   "date": "2026-12-10",
   "product": 1034,
   "type": "OUT",
   "qty": 5,
   "ref": "SL-2026-0416",
   "balance": 43
  },
  {
   "date": "2026-12-10",
   "product": 1008,
   "type": "OUT",
   "qty": 26,
   "ref": "SL-2026-0416",
   "balance": 160
  },
  {
   "date": "2026-12-10",
   "product": 1002,
   "type": "OUT",
   "qty": 122,
   "ref": "SL-2026-0415",
   "balance": 420
  },
  {
   "date": "2026-12-10",
   "product": 1012,
   "type": "OUT",
   "qty": 69,
   "ref": "SL-2026-0415",
   "balance": 320
  },
  {
   "date": "2026-12-10",
   "product": 1018,
   "type": "OUT",
   "qty": 110,
   "ref": "SL-2026-0415",
   "balance": 140
  },
  {
   "date": "2026-12-10",
   "product": 1023,
   "type": "OUT",
   "qty": 42,
   "ref": "SL-2026-0415",
   "balance": 104
  },
  {
   "date": "2026-12-09",
   "product": 1025,
   "type": "OUT",
   "qty": 80,
   "ref": "SL-2026-0414",
   "balance": 96
  },
  {
   "date": "2026-12-09",
   "product": 1030,
   "type": "OUT",
   "qty": 12,
   "ref": "SL-2026-0414",
   "balance": 80
  },
  {
   "date": "2026-12-08",
   "product": 1013,
   "type": "OUT",
   "qty": 58,
   "ref": "SL-2026-0413",
   "balance": 310
  },
  {
   "date": "2026-12-08",
   "product": 1019,
   "type": "OUT",
   "qty": 90,
   "ref": "SL-2026-0413",
   "balance": 610
  },
  {
   "date": "2026-12-08",
   "product": 1031,
   "type": "OUT",
   "qty": 179,
   "ref": "SL-2026-0412",
   "balance": 210
  },
  {
   "date": "2026-12-08",
   "product": 1002,
   "type": "OUT",
   "qty": 163,
   "ref": "SL-2026-0412",
   "balance": 542
  },
  {
   "date": "2026-12-08",
   "product": 1012,
   "type": "OUT",
   "qty": 118,
   "ref": "SL-2026-0412",
   "balance": 389
  },
  {
   "date": "2026-12-08",
   "product": 1018,
   "type": "OUT",
   "qty": 176,
   "ref": "SL-2026-0412",
   "balance": 250
  },
  {
   "date": "2026-12-08",
   "product": 1023,
   "type": "OUT",
   "qty": 60,
   "ref": "SL-2026-0412",
   "balance": 146
  },
  {
   "date": "2026-12-07",
   "product": 1020,
   "type": "OUT",
   "qty": 159,
   "ref": "SL-2026-0411",
   "balance": 0
  },
  {
   "date": "2026-12-07",
   "product": 1025,
   "type": "OUT",
   "qty": 253,
   "ref": "SL-2026-0411",
   "balance": 176
  },
  {
   "date": "2026-12-07",
   "product": 1030,
   "type": "OUT",
   "qty": 33,
   "ref": "SL-2026-0411",
   "balance": 92
  },
  {
   "date": "2026-12-07",
   "product": 1002,
   "type": "IN",
   "qty": 600,
   "ref": "PINV-2026-0060",
   "balance": 705
  },
  {
   "date": "2026-12-06",
   "product": 1005,
   "type": "OUT",
   "qty": 8,
   "ref": "SL-2026-0410",
   "balance": 46
  },
  {
   "date": "2026-12-06",
   "product": 1013,
   "type": "OUT",
   "qty": 86,
   "ref": "SL-2026-0410",
   "balance": 368
  },
  {
   "date": "2026-12-06",
   "product": 1019,
   "type": "OUT",
   "qty": 161,
   "ref": "SL-2026-0410",
   "balance": 700
  },
  {
   "date": "2026-12-06",
   "product": 1024,
   "type": "OUT",
   "qty": 16,
   "ref": "SL-2026-0410",
   "balance": 126
  },
  {
   "date": "2026-12-05",
   "product": 1001,
   "type": "OUT",
   "qty": 8,
   "ref": "SL-2026-0409",
   "balance": 89
  },
  {
   "date": "2026-12-05",
   "product": 1002,
   "type": "OUT",
   "qty": 100,
   "ref": "SL-2026-0409",
   "balance": 105
  },
  {
   "date": "2026-12-05",
   "product": 1007,
   "type": "OUT",
   "qty": 10,
   "ref": "SL-2026-0409",
   "balance": 12
  },
  {
   "date": "2026-12-05",
   "product": 1008,
   "type": "OUT",
   "qty": 24,
   "ref": "SL-2026-0409",
   "balance": 186
  },
  {
   "date": "2026-12-05",
   "product": 1011,
   "type": "OUT",
   "qty": 10,
   "ref": "SL-2026-0409",
   "balance": 83
  },
  {
   "date": "2026-12-04",
   "product": 1014,
   "type": "OUT",
   "qty": 77,
   "ref": "SL-2026-0408",
   "balance": 275
  },
  {
   "date": "2026-12-04",
   "product": 1020,
   "type": "OUT",
   "qty": 74,
   "ref": "SL-2026-0408",
   "balance": 159
  },
  {
   "date": "2026-12-04",
   "product": 1032,
   "type": "OUT",
   "qty": 238,
   "ref": "SL-2026-0407",
   "balance": 120
  },
  {
   "date": "2026-12-04",
   "product": 1005,
   "type": "OUT",
   "qty": 7,
   "ref": "SL-2026-0407",
   "balance": 54
  },
  {
   "date": "2026-12-04",
   "product": 1013,
   "type": "OUT",
   "qty": 88,
   "ref": "SL-2026-0407",
   "balance": 454
  },
  {
   "date": "2026-12-04",
   "product": 1019,
   "type": "OUT",
   "qty": 153,
   "ref": "SL-2026-0407",
   "balance": 861
  },
  {
   "date": "2026-12-04",
   "product": 1025,
   "type": "IN",
   "qty": 100,
   "ref": "PINV-2026-0058",
   "balance": 429
  },
  {
   "date": "2026-12-04",
   "product": 1026,
   "type": "IN",
   "qty": 30,
   "ref": "PINV-2026-0058",
   "balance": 30
  },
  {
   "date": "2026-12-03",
   "product": 1021,
   "type": "OUT",
   "qty": 149,
   "ref": "SL-2026-0406",
   "balance": 0
  },
  {
   "date": "2026-12-03",
   "product": 1026,
   "type": "OUT",
   "qty": 57,
   "ref": "SL-2026-0406",
   "balance": 0
  },
  {
   "date": "2026-12-03",
   "product": 1031,
   "type": "OUT",
   "qty": 52,
   "ref": "SL-2026-0406",
   "balance": 389
  },
  {
   "date": "2026-12-03",
   "product": 1002,
   "type": "OUT",
   "qty": 43,
   "ref": "SL-2026-0406",
   "balance": 205
  },
  {
   "date": "2026-12-03",
   "product": 1006,
   "type": "OUT",
   "qty": 205,
   "ref": "SL-2026-0405",
   "balance": 1250
  },
  {
   "date": "2026-12-03",
   "product": 1014,
   "type": "OUT",
   "qty": 34,
   "ref": "SL-2026-0405",
   "balance": 352
  },
  {
   "date": "2026-12-03",
   "product": 1020,
   "type": "OUT",
   "qty": 28,
   "ref": "SL-2026-0405",
   "balance": 233
  },
  {
   "date": "2026-12-02",
   "product": 1027,
   "type": "OUT",
   "qty": 115,
   "ref": "SL-2026-0404",
   "balance": 14
  },
  {
   "date": "2026-12-02",
   "product": 1032,
   "type": "OUT",
   "qty": 160,
   "ref": "SL-2026-0404",
   "balance": 358
  },
  {
   "date": "2026-12-02",
   "product": 1005,
   "type": "OUT",
   "qty": 6,
   "ref": "SL-2026-0404",
   "balance": 61
  },
  {
   "date": "2026-12-02",
   "product": 1013,
   "type": "OUT",
   "qty": 71,
   "ref": "SL-2026-0404",
   "balance": 542
  },
  {
   "date": "2026-12-02",
   "product": 1019,
   "type": "OUT",
   "qty": 110,
   "ref": "SL-2026-0404",
   "balance": 1014
  },
  {
   "date": "2026-12-02",
   "product": 1016,
   "type": "OUT",
   "qty": 8,
   "ref": "SL-2026-0403",
   "balance": 22
  },
  {
   "date": "2026-12-02",
   "product": 1021,
   "type": "OUT",
   "qty": 63,
   "ref": "SL-2026-0403",
   "balance": 149
  },
  {
   "date": "2026-12-02",
   "product": 1026,
   "type": "OUT",
   "qty": 22,
   "ref": "SL-2026-0403",
   "balance": 57
  },
  {
   "date": "2026-12-02",
   "product": 1024,
   "type": "IN",
   "qty": 80,
   "ref": "PINV-2026-0057",
   "balance": 142
  },
  {
   "date": "2026-12-01",
   "product": 1033,
   "type": "OUT",
   "qty": 252,
   "ref": "SL-2026-0402",
   "balance": 0
  },
  {
   "date": "2026-12-01",
   "product": 1006,
   "type": "OUT",
   "qty": 1005,
   "ref": "SL-2026-0402",
   "balance": 1455
  },
  {
   "date": "2026-12-01",
   "product": 1014,
   "type": "OUT",
   "qty": 172,
   "ref": "SL-2026-0402",
   "balance": 386
  },
  {
   "date": "2026-12-01",
   "product": 1020,
   "type": "OUT",
   "qty": 185,
   "ref": "SL-2026-0402",
   "balance": 261
  },
  {
   "date": "2026-12-01",
   "product": 1025,
   "type": "OUT",
   "qty": 254,
   "ref": "SL-2026-0402",
   "balance": 329
  },
  {
   "date": "2026-12-01",
   "product": 1022,
   "type": "OUT",
   "qty": 311,
   "ref": "SL-2026-0401",
   "balance": 86
  },
  {
   "date": "2026-12-01",
   "product": 1027,
   "type": "OUT",
   "qty": 83,
   "ref": "SL-2026-0401",
   "balance": 129
  },
  {
   "date": "2026-12-01",
   "product": 1032,
   "type": "OUT",
   "qty": 110,
   "ref": "SL-2026-0401",
   "balance": 518
  },
  {
   "date": "2026-12-01",
   "product": 1005,
   "type": "OUT",
   "qty": 4,
   "ref": "SL-2026-0401",
   "balance": 67
  },
  {
   "date": "2026-12-01",
   "product": 1006,
   "type": "IN",
   "qty": 1000,
   "ref": "PINV-2026-0056",
   "balance": 2460
  }
 ],
 "counters": {
  "po": 92,
  "so": 152,
  "sale": 421,
  "salesInvoice": 316,
  "purchaseInvoice": 62,
  "product": 1035,
  "vendor": 210,
  "store": 311
 }
};
