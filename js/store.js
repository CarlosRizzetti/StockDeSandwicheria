/**
 * store.js - Gestion de estado y persistencia en LocalStorage
 * Aplicacion de Control de Stock de Panes - Sandwicheria & Gastro
 */

const STORAGE_KEY = 'stock_panes_app_v4';

// Sectores disponibles para productos del catalogo
const SECTORS = ['catering', 'salida', 'ambos'];

// Base de datos de catalogo oficial del usuario
const INITIAL_DATA = {
  breadTypes: [
    { id: 'b_sesamo', name: 'Pan c/sesamo', stock: 0 },
    { id: 'b_alargado', name: 'Pan alargado', stock: 0 },
    { id: 'b_bimbo_alargado', name: 'PAN BIMBO ALARGADO', stock: 0 },
    { id: 'b_brioche', name: 'Pan brioche', stock: 0 },
    { id: 'b_papa', name: 'Pan de papa', stock: 0 },
    { id: 'b_croissant', name: 'Croissant', stock: 0 },
    { id: 'b_pebete', name: 'Pebete', stock: 0 },
    { id: 'b_bagel', name: 'Bagel', stock: 0 },
    { id: 'b_ciabatta', name: 'Ciabatta', stock: 0 },
    { id: 'b_miga', name: 'Miga', stock: 0 },
    { id: 'b_baguette', name: 'Baguette', stock: 0 },
    { id: 'b_arabe', name: 'Pan arabe', stock: 0 }
  ],
    productsCatering: [
    {
        "sector":  "catering",
        "id":  "p_001",
        "code":  "22653",
        "name":  "BAGEL JQ x 1 (TERMOSELLADO)",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_002",
        "code":  "22536",
        "name":  "CIABATTA COMPLETA X 1",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_003",
        "code":  "22532",
        "name":  "CIABATTA, CAJA Y PAPEL SULFITO PARA MILABOX Y SANDW GOURMET (GRANEL)",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_004",
        "code":  "22272",
        "name":  "Combo Sandw. 1/4 de Libra Food (2H, 2cheddar, Pep, Ceb desh, Ket Mayo +Papas rustic) (Pote…) (R-)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_005",
        "code":  "22271",
        "name":  "Combo Sandw. Big Max Food (2H, aderezo BM, 2cheddar, Pep, Lech, Ceb desh, +Papas rustic) (Pote…) (R-)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_006",
        "code":  "22340",
        "name":  "Combo Sandw. Mac Soja Veggie Food c/Zan rustico (1 Mila Soja, 2 cheddar, Dip Zan, Lech, Tom, Ceb, Ket Mayo +ZAN rustic) (pSdiv)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_007",
        "code":  "22273",
        "name":  "Combo Sandw. Max Deluxe Chicken Food (1 ¨Pech apanada, 2 cheddar, Lech, Tom, Ceb, Ket Mayo +Papas rustic) (pSdiv) (R-)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_008",
        "code":  "22274",
        "name":  "COMBO SANDW. MC POLLO FOOD (1MEDALLÓN, 1CHEDDAR, L PEP CEB DESH. KET MAYO, PAPAS RUST)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_009",
        "code":  "22280",
        "name":  "COMBO SANDW. MC TASTY FOOD (2H, ADEREZO TASTY, 2CHEDDAR, CEB CAR, LT, CEB, PAPAS RUST)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_010",
        "code":  "22275",
        "name":  "COMBO SANDW. MC VEGGIE FOOD (1 MILA SOJA, 2 CHEDDAR, DIP ZAN, L T CEB, KET MAYO, BAT RUST (PSDIV)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_011",
        "code":  "22643",
        "name":  "CROISSANT DE JAMON Y QUESO TERMOSELLADO",
        "recipe":  [
                       {
                           "breadId":  "b_croissant",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_012",
        "code":  "13034",
        "name":  "mila box",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_013",
        "code":  "22359",
        "name":  "MILA BOX - GRANEL (Sandw Mila + papas) (agregar 22293) (Tasty, hue rev, LT + Papas rustic +caja)",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_014",
        "code":  "22358",
        "name":  "MILA BOX - SAP (Sandw Mila+Papas) (agregar 22293) ( Tasty, hue rev, LT + Papas rustic +P Sdiv)",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_016",
        "code":  "22360",
        "name":  "PAN, CAJA Y PAPEL SULFITO PARA MILABOX Y SANDW GOURMET (GRANEL) - EVENTO",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_019",
        "code":  "18833",
        "name":  "PEBETE SIMPLE MORTADELA (PIRELLI)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_022",
        "code":  "20594",
        "name":  "SAND BIG FOOD (2H JQT PEP)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_023",
        "code":  "22572",
        "name":  "SAND COMBINADO DOBLE (MELI) TERMOSELLADO",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_024",
        "code":  "22645",
        "name":  "SAND DE HAMBURGUESA DE QUINOA Y BROCOLI LTQ (TERMOSELLADO)(MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_brioche",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_026",
        "code":  "22647",
        "name":  "SAND DE MILANESA DE SOJA LTQ (TERMOSELLADO)(MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_027",
        "code":  "20050",
        "name":  "SAND. BIG FOOD (2H JQLT P105 RECT)(LECH PROCESADA)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_028",
        "code":  "22546",
        "name":  "SAND. CIABATTA DE VEGETALES GRILLADOS",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_029",
        "code":  "20047",
        "name":  "SAND. CROISSANT (LECH PROCESADA)(COMPLETO) (P/U) CATERING EX 11494",
        "recipe":  [
                       {
                           "breadId":  "b_croissant",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_030",
        "code":  "22544",
        "name":  "SAND. MAC CHEESE CHICKEN (TERMOSELLADO)(MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_031",
        "code":  "22543",
        "name":  "SAND. MAC CHEESE DOBLE",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_034",
        "code":  "12087",
        "name":  "SAND. PBT SUPREMA (119 GR LIMPIO) ( FRITA)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_035",
        "code":  "12088",
        "name":  "SAND. PBT SUPREMA (119 GR LIMPIO) (HORNO)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_036",
        "code":  "12090",
        "name":  "SAND. PBT SUPREMA CON LECHUGA Y TOMATE - EVENTO",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_037",
        "code":  "22533",
        "name":  "SAND. PEBETE JAMON Y QUESO 1 UNO (TERMOSELLADO) (MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_038",
        "code":  "22541",
        "name":  "SAND. SUPREMA JQ PAN BIMBO ALARGADO (115 GR LIMPIO) (FRITA)(Termosellado)(MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_bimbo_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_039",
        "code":  "22542",
        "name":  "SAND. SUPREMA LECH-TOM PAN BIMBO ALARGADO(115 GR LIMPIO) (FRITA) (Termosellado)(MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_bimbo_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_040",
        "code":  "193",
        "name":  "SAND. TRIPLE MIGA EVENTO",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.018
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_041",
        "code":  "22571",
        "name":  "SANDW BAGEL MULTICEREAL DOBLE (TERMOSELLADO)",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  2                           
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_042",
        "code":  "20221",
        "name":  "SANDW BIG FOOD ( 2 H LQT) SIN ARMAR",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_043",
        "code":  "20548",
        "name":  "SANDW BIG FOOD (2H JQT)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_044",
        "code":  "21029",
        "name":  "SANDW BIG FOOD (2H LT)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_045",
        "code":  "20632",
        "name":  "SANDW BIG FOOD (2H LTH)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_046",
        "code":  "20969",
        "name":  "SANDW BIG FOOD (2H, Q, CEB REHOGADA)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_047",
        "code":  "20782",
        "name":  "SANDW BIG FOOD DE POLLO (2 MEDALLONES JQ)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_048",
        "code":  "20744",
        "name":  "SANDW BIG FOOD DE POLLO (2 MEDALLONES JQT)(105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_049",
        "code":  "32163",
        "name":  "SANDW BIGFOOD(H QT)X2 (105RECT)XL TTE X SALIDA",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_050",
        "code":  "22539",
        "name":  "sandw ciabatta de mila",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_051",
        "code":  "22570",
        "name":  "SANDW. MIGA (X 5) CINCO (Termosellado) (MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.09
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_052",
        "code":  "20292",
        "name":  "SANDW DE MILA (FRITA) CUADRADA",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_054",
        "code":  "12854",
        "name":  "SANDW HAMBURGUESA (2H CEB JQ) PECG30",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_055",
        "code":  "12775",
        "name":  "SANDW. MIGA x 2 (Termosellado) (MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.036
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_057",
        "code":  "22535",
        "name":  "SANDW MIGA X 3",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.053
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_058",
        "code":  "21817",
        "name":  "SANDW PAN SUPREMA(XL-145G LIMPIO)(FRITA)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_059",
        "code":  "20329",
        "name":  "SANDW PBT COMBINADO (JQ SAL-Q)(LTH)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_060",
        "code":  "11662",
        "name":  "SANDW PBT J-Q-L-T X2",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_061",
        "code":  "32162",
        "name":  "SANDW PBT LQ-LTH(X2U)XL Y LTH X SALIDA",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_062",
        "code":  "12868",
        "name":  "SANDW PBTJQ X2 VERDURA APARTE",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_063",
        "code":  "12789",
        "name":  "SANDW TRIPLE DE MIGA X 2 SNACK FINOCHIETTO",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_064",
        "code":  "12859",
        "name":  "SANDW. (2H JQ) PECG30",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_066",
        "code":  "21601",
        "name":  "SANDW. BAGEL JAM, QUE, TOM, LECH (2 UN)",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_067",
        "code":  "21602",
        "name":  "SANDW. BAGEL JAMON Y QUESO (2 UN)",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_068",
        "code":  "21603",
        "name":  "SANDW. BAGEL MULTICEREAL JAM, QUE, LECH, TOM (2 UN)",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_069",
        "code":  "21604",
        "name":  "SANDW. BAGEL MULTICEREAL JAMON Y QUESO (2 UN)",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_070",
        "code":  "11713",
        "name":  "SANDW. BAGUETIN JQTL",
        "recipe":  [
                       {
                           "breadId":  "b_baguette",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_072",
        "code":  "20061",
        "name":  "SANDW. BIG FOOD ( 2H JQ P 105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_073",
        "code":  "12870",
        "name":  "SANDW. BIG FOOD ( 2H JQ VERDURA APARTE P 105 REC)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_074",
        "code":  "11954",
        "name":  "SANDW. BIG FOOD (2H JQLT P105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_075",
        "code":  "20950",
        "name":  "SANDW. BIG FOOD (2H Q CEB CARAMELIZ - 105 RECT)",
        "recipe":  [
                       {
                           "breadId":  "b_sesamo",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_076",
        "code":  "22626",
        "name":  "SANDW. BURGER G.O.A.T. (AGREGAR GUARN) (2H, ADEREZO, CEB CPY, PANCETA, CHEDDAR)GRANEL - PAN Y PAPEL X SALIDA (22626)",
        "recipe":  [
                       {
                           "breadId":  "b_brioche",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_077",
        "code":  "22603",
        "name":  "SANDW. BURGER MC ALVAREZ (2 M.CARNE, BBK ESPECIADA, MERM CEB PANC, CHED, REP, TOM - PAN BRIOCHE",
        "recipe":  [
                       {
                           "breadId":  "b_brioche",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_078",
        "code":  "22474",
        "name":  "SANDW. BURGUER DIBU (AGREGAR GUARN) (2H, ADEREZO PALTA, QUESO, HUE REV) (22474)",
        "recipe":  [
                       {
                           "breadId":  "b_papa",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_079",
        "code":  "22602",
        "name":  "SANDW. BURGER MC FERNANDEZ (1 M.POLLO, SSA RANCH, CHED, REP, TOM - PAN BRIOCHE) (22602)",
        "recipe":  [
                       {
                           "breadId":  "b_brioche",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_080",
        "code":  "22590",
        "name":  "SANDW. BURGER MCALLISTER (2H, BBK AHUM, CHED, CEB CRISP, JAM AGRID - PAN BRIOCHE)",
        "recipe":  [
                       {
                           "breadId":  "b_brioche",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_081",
        "code":  "22490",
        "name":  "SANDW. CIABATTA GLACEADA, CREMA DE TOMATE, CRUDO Y RUCULA",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_082",
        "code":  "21599",
        "name":  "SANDW. CIABATTA JAM, QUE, TOM, LECH, HUE (1 UN)",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_083",
        "code":  "21600",
        "name":  "SANDW. CIABATTA JAMON Y QUESO (1 UN)",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_084",
        "code":  "11494",
        "name":  "SANDW. CROISSANT (COMPLETO) (P/U) CATERING",
        "recipe":  [
                       {
                           "breadId":  "b_croissant",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_085",
        "code":  "11688",
        "name":  "SANDW. MIGA (X 5)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.09
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_086",
        "code":  "11878",
        "name":  "SANDW. MIGA JQ EVENTOS (1 UNIDAD)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.018
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_087",
        "code":  "11689",
        "name":  "SANDW. MIGA NEGRO (SALVADO)(X 5)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.09
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_088",
        "code":  "12975",
        "name":  "SANDW. MIGA QUESO EVENTOS (1 UNIDAD)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.018
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_089",
        "code":  "22652",
        "name":  "SANDW. MIGA x 2 (Termosellado)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.036
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_090",
        "code":  "11547",
        "name":  "SANDW. MILA (HORNO) LTH",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_091",
        "code":  "11695",
        "name":  "SANDW. MILA( FRITA) LTH",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_092",
        "code":  "20769",
        "name":  "SANDW. PBT BONDIOLA Y QUESO (PREMIUM)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_093",
        "code":  "11875",
        "name":  "SANDW. PBT COMBINADO (JQ SALQ)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_094",
        "code":  "12812",
        "name":  "SANDW. PBT COMBINADO (JQ SALQ) X 1 UNIDAD",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_095",
        "code":  "32161",
        "name":  "SANDW. PBT COMBINADO XL(JQ SAL-Q)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_096",
        "code":  "20767",
        "name":  "SANDW. PBT CRUDO Y QUESO (PREMIUM)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_098",
        "code":  "22569",
        "name":  "SANDW. PBT J-Q (X2) DOBLE (Termosellado) (MELI)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_099",
        "code":  "20768",
        "name":  "SANDW. PBT LOMITO Y QUESO (PREMIUM)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_100",
        "code":  "20176",
        "name":  "SANDW. PBT PECHUGA GRILLE C/ JQ (134 GR LIMPIO)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_101",
        "code":  "2505",
        "name":  "SANDW. PBT SAL-Q",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_102",
        "code":  "11661",
        "name":  "SANDW. PBT SAL-Q X 2",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_103",
        "code":  "11716",
        "name":  "SANDW. PBT SUPREMA JAMON Y QUESO",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_104",
        "code":  "22568",
        "name":  "SANDW. PEBETE COMLETO DOBLE MELI TERMOSELLADO",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_105",
        "code":  "11826",
        "name":  "SANDW. PEBETE X2 QUESO, TOM,LECH Y HUEVO",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_106",
        "code":  "22566",
        "name":  "SANDW. PECHIGA CRISPY",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_107",
        "code":  "13383",
        "name":  "SANDW. SALAME QUESO X1",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_108",
        "code":  "13384",
        "name":  "SANDW. SALCHICHON QUESO X1",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_109",
        "code":  "22545",
        "name":  "SANDW. SUPREMA JAMON Y QUESO PAN ALARGADO",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_110",
        "code":  "22427",
        "name":  "SANDW. SUPREMA JAMON Y QUESO, PAN BIMBO ALARG + GUARN",
        "recipe":  [
                       {
                           "breadId":  "b_bimbo_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_112",
        "code":  "12867",
        "name":  "SANDW.CROISSANT (VERDURA APARTE)",
        "recipe":  [
                       {
                           "breadId":  "b_croissant",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_113",
        "code":  "20247",
        "name":  "SANDW.CROISSANT JQ(HIPER)",
        "recipe":  [
                       {
                           "breadId":  "b_croissant",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_114",
        "code":  "20268",
        "name":  "SANDW.PBT JQ-LT (X2U)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_116",
        "code":  "22538",
        "name":  "sandwich bagel multicereal",
        "recipe":  [
                       {
                           "breadId":  "b_bagel",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_118",
        "code":  "22493",
        "name":  "SANDWICH CIABATTA DE ACEITUNAS, CON MORTADELA, QUESO Y PESTO",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_119",
        "code":  "22491",
        "name":  "SANDWICH CIABATTA GRATINADA DE LOMITO Y MIX DE QUESO",
        "recipe":  [
                       {
                           "breadId":  "b_ciabatta",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_121",
        "code":  "22395",
        "name":  "SANDWICH DE MILA DE QUESO",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_122",
        "code":  "22537",
        "name":  "Sandwich de pebete completo",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_127",
        "code":  "22644",
        "name":  "SANDWICH HAMBURGUESA DE QUINOA, POROTOS Y HONGOS",
        "recipe":  [
                       {
                           "breadId":  "b_brioche",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_128",
        "code":  "22649",
        "name":  "SUPREMA BOX - GRANEL (SANDW SUPREMA + PAPAS) (AGREGAR 12369) (TASTY, HUE REV, LT + PAPAS RUSTIC +CAJA)",
        "recipe":  [
                       {
                           "breadId":  "b_alargado",
                           "qty":  1
                       }
                   ]
    },    
    {
        "sector":  "catering",
        "id":  "p_131",
        "code":  "20094",
        "name":  "TRIPLE J-Q EVENTOS (1U)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.018
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_198",
        "code":  "2506",
        "name":  "SANDW. PBT J-Q (2506)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "catering",
        "id":  "p_199",
        "code":  "11660",
        "name":  "SANDW. PBT J-Q (X2) (11660)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    }
],
  productsSalida: [
    {
        "sector":  "salida",
        "id":  "p_017",
        "code":  "18835",
        "name":  "PEBETE DOBLE COMBINADO MORTADELA (PIRELLI)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_018",
        "code":  "18834",
        "name":  "PEBETE DOBLE COMBINADO SALAME (PIRELLI)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_020",
        "code":  "18832",
        "name":  "PEBETE SIMPLE SALAME (PIRELLI)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_021",
        "code":  "11660",
        "name":  "PEBETE DOBLE DE PALETA Y QUESO (PLANTA)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  2
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_025",
        "code":  "16478",
        "name":  "SAND DE MIGA X 5 UNIDADES",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.09                           
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_032",
        "code":  "2507",
        "name":  "SAND. MIGA (3 UNIDADES)",
        "recipe":  [
                       {
                           "breadId":  "b_miga",
                           "qty":  0.036
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_033",
        "code":  "9772",
        "name":  "SAND. PALETA/QUESO PEBETE SNACK",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    },
    {
        "sector":  "salida",
        "id":  "p_097",
        "code":  "2506",
        "name":  "SAND. PALETA Y QUESO (PLANTA)",
        "recipe":  [
                       {
                           "breadId":  "b_pebete",
                           "qty":  1
                       }
                   ]
    }
  ],
  weeklyPlan: {
    lunes: [],
    martes: [],
    miercoles: [],
    jueves: [],
    viernes: [],
    sabado: [],
    domingo: []
  }
};

// Compatibilidad: acceso a INITIAL_DATA.products retorna la unión de ambos arrays
Object.defineProperty(INITIAL_DATA, 'products', {
  get() {
    return [...(this.productsCatering || []), ...(this.productsSalida || [])];
  },
  enumerable: true,
  configurable: true
});

class Store {
  constructor() {
    this.data = this.load();
    this.listeners = [];
  }

  // Generador de ID unicos
  generateId(prefix = 'item') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`;
  }

  // Garantiza que los productos esten separados en productsCatering y productsSalida
  ensureSeparatedProducts(dataObj) {
    if (!dataObj) return;
    const salidaCodes = new Set(['18835', '18834', '18832', '16478', '2507', '9772']);
    const salidaIds = new Set(['p_017', 'p_018', 'p_020', 'p_021', 'p_025', 'p_032', 'p_033', 'p_097']);

    // Extraer todos los productos disponibles
    let all = [];
    if (Array.isArray(dataObj.products) && dataObj.products.length > 0) {
      all = [...dataObj.products];
    } else {
      all = [...(dataObj.productsCatering || []), ...(dataObj.productsSalida || [])];
    }

    // Asegurar que los productos oficiales de salida siempre estén presentes
    if (Array.isArray(INITIAL_DATA.productsSalida)) {
      INITIAL_DATA.productsSalida.forEach(sp => {
        const exists = all.some(p =>
          p.id === sp.id ||
          (sp.code && p.sector === 'salida' && String(p.code || '').trim() === String(sp.code).trim())
        );
        if (!exists) {
          all.push(JSON.parse(JSON.stringify(sp)));
        }
      });
    }

    // Asegurar que los productos clave de catering (p_060, p_098, p_198 y p_199) siempre estén presentes
    if (Array.isArray(INITIAL_DATA.productsCatering)) {
      ['p_060', 'p_098', 'p_198', 'p_199'].forEach(catId => {
        const officialProd = INITIAL_DATA.productsCatering.find(p => p.id === catId);
        if (officialProd && !all.some(p =>
          p.id === catId ||
          (officialProd.code && p.sector === 'catering' && String(p.code || '').trim() === String(officialProd.code).trim())
        )) {
          all.push(JSON.parse(JSON.stringify(officialProd)));
        }
      });
    }

    all.forEach(p => {
      const code = String(p.code || '').trim();
      const normName = (p.name || '').toLowerCase();
      const trimmedNormName = normName.replace(/\s+/g, ' ').trim();

      // Regla estricta: PEBETE DOBLE DE PALETA Y QUESO (PLANTA) es SOLO Salida (id p_021)
      if (p.id === 'p_021' || (normName.includes('doble') && normName.includes('planta'))) {
        p.sector = 'salida';
        p.id = 'p_021';
        p.name = 'PEBETE DOBLE DE PALETA Y QUESO (PLANTA)';
        p.code = '11660';
        return;
      }

      // Regla estricta: SAND. PALETA Y QUESO (PLANTA) es SOLO Salida (id p_097)
      if (p.id === 'p_097' || (normName.includes('paleta y queso') && normName.includes('planta'))) {
        p.sector = 'salida';
        p.id = 'p_097';
        p.name = 'SAND. PALETA Y QUESO (PLANTA)';
        p.code = '2506';
        return;
      }

      // Proteger productos distintos de Catering que también contienen "pbt j-q" en su nombre:
      // - p_060: SANDW PBT J-Q-L-T X2 (11662)
      // - p_098: SANDW. PBT J-Q (X2) DOBLE (Termosellado) (MELI) (22569)
      const isDistinctPbtJq =
        p.id === 'p_060' || code === '11662' || trimmedNormName.includes('j-q-l-t') ||
        p.id === 'p_098' || code === '22569' || trimmedNormName.includes('meli') || trimmedNormName.includes('termosellado') ||
        (trimmedNormName.includes('pbt j-q') && trimmedNormName.includes('doble'));

      if (!isDistinctPbtJq) {
        // Regla estricta: SANDW. PBT J-Q (X2) (11660) es SOLO Catering (id p_199)
        if (
          p.id === 'p_199' ||
          (code === '11660' && p.sector !== 'salida' && !trimmedNormName.includes('planta')) ||
          trimmedNormName === 'sandw. pbt j-q (x2) (11660)' ||
          trimmedNormName === 'sandw. pbt j-q (x2)' ||
          trimmedNormName === 'sandw pbt j-q (x2)'
        ) {
          p.sector = 'catering';
          p.id = 'p_199';
          p.name = 'SANDW. PBT J-Q (X2) (11660)';
          p.code = '11660';
          return;
        }

        // Regla estricta del usuario: SANDW. PBT J-Q (2506) es SOLO Catering (id p_198)
        if (
          p.id === 'p_198' ||
          (code === '2506' && p.sector !== 'salida' && !trimmedNormName.includes('planta')) ||
          trimmedNormName === 'sandw. pbt j-q (2506)' ||
          trimmedNormName === 'sandw. pbt j-q' ||
          trimmedNormName === 'sandw pbt j-q'
        ) {
          p.sector = 'catering';
          p.id = 'p_198';
          p.name = 'SANDW. PBT J-Q (2506)';
          p.code = '2506';
          return;
        }
      }

      if (salidaCodes.has(code) || salidaIds.has(p.id)) {
        p.sector = 'salida';
      } else {
        p.sector = 'catering';
      }
    });

    // Desduplicar arrays por ID
    const catMap = new Map();
    all.filter(p => p.sector === 'catering').forEach(p => {
      if (!catMap.has(p.id)) catMap.set(p.id, p);
    });
    const salMap = new Map();
    all.filter(p => p.sector === 'salida').forEach(p => {
      if (!salMap.has(p.id)) salMap.set(p.id, p);
    });

    dataObj.productsCatering = Array.from(catMap.values());
    dataObj.productsSalida = Array.from(salMap.values());
    dataObj.products = [...dataObj.productsCatering, ...dataObj.productsSalida];

    // Migración de weeklyPlan: si existía p_097 en Catering, pasar esa cantidad a p_198
    if (dataObj.weeklyPlan && typeof dataObj.weeklyPlan === 'object') {
      Object.keys(dataObj.weeklyPlan).forEach(day => {
        const items = dataObj.weeklyPlan[day];
        if (Array.isArray(items)) {
          const item097 = items.find(i => i.productId === 'p_097');
          if (item097 && (item097.qtyCatering || 0) > 0) {
            let item198 = items.find(i => i.productId === 'p_198');
            if (!item198) {
              item198 = { productId: 'p_198', qtyCatering: item097.qtyCatering, qtySalida: 0, qty: item097.qtyCatering };
              items.push(item198);
            } else {
              item198.qtyCatering = (item198.qtyCatering || 0) + item097.qtyCatering;
              item198.qty = (item198.qtyCatering || 0) + (item198.qtySalida || 0);
            }
            item097.qtyCatering = 0;
            item097.qty = item097.qtySalida || 0;
          }
        }
      });
    }
  }

  // Cargar datos de LocalStorage con migracion de stock previo
  load() {
    try {
      let raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        const initial = JSON.parse(JSON.stringify(INITIAL_DATA));
        this.ensureSeparatedProducts(initial);
        // Migrar stock fisico de versiones previas si existe
        const prevKeys = ['stock_panes_app_v3', 'stock_panes_app_v2', 'stock_panes_app_v1'];
        for (const prevKey of prevKeys) {
          const prevRaw = localStorage.getItem(prevKey);
          if (prevRaw) {
            try {
              const oldData = JSON.parse(prevRaw);
              if (Array.isArray(oldData.breadTypes)) {
                initial.breadTypes.forEach(b => {
                  const matchOld = oldData.breadTypes.find(ob => ob.id === b.id || ob.name.toLowerCase() === b.name.toLowerCase());
                  if (matchOld && typeof matchOld.stock === 'number') {
                    b.stock = matchOld.stock;
                  }
                });
                break;
              }
            } catch (err) {
              console.warn('Error leyendo version anterior:', err);
            }
          }
        }
        this.migrateSectors(initial);
        this.ensureSeparatedProducts(initial);
        this.saveToStorage(initial);
        return initial;
      }
      const parsed = JSON.parse(raw);
      this.ensureSeparatedProducts(parsed);
      const totalProds = (parsed.productsCatering ? parsed.productsCatering.length : 0) + (parsed.productsSalida ? parsed.productsSalida.length : 0);
      if (!parsed.breadTypes || totalProds < 50 || !parsed.weeklyPlan) {
        throw new Error('Formato invalido');
      }
      if (Array.isArray(parsed.breadTypes)) {
        parsed.breadTypes.forEach(b => {
          if (typeof b.stock === 'number') {
            b.stock = this.roundBreadVal(b.stock);
          }
        });
      }
      this.syncOfficialCatalog(parsed);
      this.migrateSectors(parsed);
      this.ensureSeparatedProducts(parsed);
      this.saveToStorage(parsed);
      return parsed;
    } catch (e) {
      console.warn('Error leyendo localStorage, restableciendo a catalogo oficial:', e);
      const fallback = JSON.parse(JSON.stringify(INITIAL_DATA));
      this.ensureSeparatedProducts(fallback);
      this.saveToStorage(fallback);
      return fallback;
    }
  }

  // Guardar en LocalStorage y notificar
  save() {
    this.saveToStorage(this.data);
    this.notify();
  }

  /* ====================================================
     SECTORES (CATERING / SALIDA)
  ==================================================== */
  normalizeSector(sector) {
    return SECTORS.includes(sector) ? sector : 'ambos';
  }

  normalizeDaySector(sector) {
    return sector === 'catering' ? 'catering' : 'salida';
  }

  getProductSector(product) {
    return product ? this.normalizeSector(product.sector) : 'ambos';
  }

  // Asegura que cada item del día tenga qtyCatering / qtySalida y qty = suma
  normalizeDayItem(item, productsList) {
    if (typeof item.qtyCatering !== 'number' || typeof item.qtySalida !== 'number') {
      const legacyQty = parseInt(item.qty, 10) || 0;
      const prod = (productsList || []).find(p => p.id === item.productId);
      const target = prod && prod.sector === 'catering' ? 'catering' : 'salida';
      item.qtyCatering = target === 'catering' ? legacyQty : 0;
      item.qtySalida = target === 'salida' ? legacyQty : 0;
    }
    item.qtyCatering = Math.max(0, parseInt(item.qtyCatering, 10) || 0);
    item.qtySalida = Math.max(0, parseInt(item.qtySalida, 10) || 0);
    item.qty = item.qtyCatering + item.qtySalida;
    return item;
  }

  // Completa y repara el catálogo guardado en el navegador con los datos oficiales:
  // - productos oficiales ausentes se agregan
  // - productos con códigos viejos (ej: p_078 con 22617, p_079 con 22618) se actualizan a los oficiales (22474 y 22602)
  // - se actualizan nombres, recetas y sectores oficiales
  syncOfficialCatalog(dataObj) {
    if (!dataObj || !Array.isArray(dataObj.products)) return;
    const official = INITIAL_DATA.products || [];

    official.forEach(op => {
      const officialCode = String(op.code || '').trim();
      const officialSector = op.sector || 'catering';
      let stored = null;

      // 1. Buscar primero por código oficial exacto dentro del mismo sector
      // (evita que códigos compartidos entre Catering y Salida como 2506 y 11660 se sobrescriban)
      if (officialCode) {
        stored = dataObj.products.find(p =>
          String(p.code || '').trim() === officialCode &&
          (p.sector || 'catering') === officialSector
        );
      }

      // 2. Si no se encontró por código, buscar por ID
      if (!stored) {
        const byId = dataObj.products.find(p => p.id === op.id);
        if (byId) {
          const byIdCode = String(byId.code || '').trim();
          // Casos conocidos de actualización de catálogo oficial:
          // Si el ID coincide y (no tiene código, o tenía el código viejo de esa ranura, o coincide el código)
          if (!byIdCode || byIdCode === officialCode || 
              (op.id === 'p_078' && byIdCode === '22617') || 
              (op.id === 'p_079' && byIdCode === '22618')) {
            stored = byId;
          }
        }
      }

      if (!stored) {
        // No existe en localStorage: agregarlo asegurando ID único
        const existsId = dataObj.products.some(p => p.id === op.id);
        const itemToPush = JSON.parse(JSON.stringify(op));
        if (existsId) {
          itemToPush.id = this.generateId('p');
        }
        dataObj.products.push(itemToPush);
      } else {
        // Existe: sincronizar código, nombre oficial, receta y sector
        stored.code = officialCode;
        stored.name = (op.name || stored.name || '').replace(/[\t\u00A0]/g, ' ').replace(/\s+/g, ' ').trim();
        if (Array.isArray(op.recipe) && op.recipe.length > 0) {
          stored.recipe = JSON.parse(JSON.stringify(op.recipe));
        }
        stored.sector = op.sector || stored.sector || 'catering';
      }
    });

    // Limpieza general de nombres y códigos en todos los productos
    dataObj.products.forEach(p => {
      if (typeof p.name === 'string') {
        p.name = p.name.replace(/[\t\u00A0]/g, ' ').replace(/\s+/g, ' ').trim();
      }
      if (p.code) {
        p.code = String(p.code).trim();
      }
    });
  }

  migrateSectors(dataObj) {
    if (!dataObj) return;
    this.ensureSeparatedProducts(dataObj);
  }

  saveToStorage(dataObj) {
    try {
      this.ensureSeparatedProducts(dataObj);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dataObj));
    } catch (e) {
      console.error('Error guardando en localStorage:', e);
      alert('Error: No se pudo guardar la informacion en el almacenamiento local.');
    }
  }

  // Suscribirse a cambios
  subscribe(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  notify() {
    this.listeners.forEach(cb => {
      try {
        cb(this.data);
      } catch (err) {
        console.error('Error en listener de Store:', err);
      }
    });
  }

  // Restablecer al catalogo oficial
  resetToDefault() {
    this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
    this.save();
  }

  // Limpiar LocalStorage completamente
  clearLocalStorage(reloadInitial = true) {
    try {
      localStorage.clear();
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem('stock_panes_app_v2');
      localStorage.removeItem('stock_panes_app_v1');
    } catch (e) {
      console.warn('Error al vaciar localStorage:', e);
    }

    if (reloadInitial) {
      this.data = JSON.parse(JSON.stringify(INITIAL_DATA));
      this.save();
    } else {
      this.data = {
        breadTypes: [],
        products: [],
        weeklyPlan: {
          lunes: [], martes: [], miercoles: [], jueves: [], viernes: [], sabado: [], domingo: []
        }
      };
      this.save();
    }
    this.notify();
    return true;
  }

  // Exportar datos a JSON
  exportJSON() {
    return JSON.stringify(this.data, null, 2);
  }

  // Importar datos desde JSON
  importJSON(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      if (!parsed.breadTypes || !parsed.products || !parsed.weeklyPlan || parsed.products.length < 100) {
        throw new Error('Estructura de respaldo invalida.');
      }
      this.migrateSectors(parsed);
      this.data = parsed;
      this.save();
      return { success: true };
    } catch (e) {
      return { success: false, error: e.message };
    }
  }

  /* ====================================================
     GESTION DE TIPOS DE PAN
  ==================================================== */
  getBreadTypes() {
    return [...this.data.breadTypes];
  }

  getBreadById(id) {
    return this.data.breadTypes.find(b => b.id === id) || null;
  }

  roundBreadVal(val) {
    if (val === null || val === undefined || isNaN(val)) return 0;
    return Math.round((parseFloat(val) + Number.EPSILON) * 100) / 100;
  }

  addBreadType(name, initialStock = 0) {
    const cleanName = (name || '').trim();
    if (!cleanName) throw new Error('El nombre del pan no puede estar vacio.');
    
    // Evitar nombres duplicados
    const exists = this.data.breadTypes.some(b => b.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) throw new Error(`Ya existe un tipo de pan llamado "${cleanName}".`);

    const newBread = {
      id: this.generateId('b'),
      name: cleanName,
      stock: Math.max(0, this.roundBreadVal(initialStock))
    };

    this.data.breadTypes.push(newBread);
    this.save();
    return newBread;
  }

  updateBreadType(id, name, stock = null) {
    const bread = this.getBreadById(id);
    if (!bread) throw new Error('Tipo de pan no encontrado.');

    if (name !== undefined) {
      const cleanName = (name || '').trim();
      if (!cleanName) throw new Error('El nombre del pan no puede estar vacio.');
      const exists = this.data.breadTypes.some(b => b.id !== id && b.name.toLowerCase() === cleanName.toLowerCase());
      if (exists) throw new Error(`Ya existe otro tipo de pan llamado "${cleanName}".`);
      bread.name = cleanName;
    }

    if (stock !== null && stock !== undefined) {
      bread.stock = Math.max(0, this.roundBreadVal(stock));
    }

    this.save();
    return bread;
  }

  updateBreadStock(id, newStock) {
    const bread = this.getBreadById(id);
    if (!bread) throw new Error('Tipo de pan no encontrado.');
    bread.stock = Math.max(0, this.roundBreadVal(newStock));
    this.save();
    return bread;
  }

  // Verifica si un pan esta en uso por algun producto
  getProductsUsingBread(breadId) {
    return this.data.products.filter(p => 
      p.recipe && p.recipe.some(r => r.breadId === breadId && r.qty > 0)
    );
  }

  deleteBreadType(id) {
    const index = this.data.breadTypes.findIndex(b => b.id === id);
    if (index === -1) throw new Error('Tipo de pan no encontrado.');

    // Verificar si esta en uso
    const usedIn = this.getProductsUsingBread(id);
    if (usedIn.length > 0) {
      const names = usedIn.map(p => p.name).join(', ');
      throw new Error(`No se puede eliminar porque esta asociado a los productos: ${names}. Modifica esos productos primero.`);
    }

    this.data.breadTypes.splice(index, 1);
    this.save();
    return true;
  }

  /* ====================================================
     GESTION DE PRODUCTOS Y RECETAS (CATERING Y SALIDA)
  ==================================================== */
  getCateringProducts() {
    this.ensureSeparatedProducts(this.data);
    return [...this.data.productsCatering];
  }

  getSalidaProducts() {
    this.ensureSeparatedProducts(this.data);
    return [...this.data.productsSalida];
  }

  getProductsBySector(sector) {
    this.ensureSeparatedProducts(this.data);
    const norm = this.normalizeDaySector(sector);
    return norm === 'salida' ? this.getSalidaProducts() : this.getCateringProducts();
  }

  getProducts() {
    this.ensureSeparatedProducts(this.data);
    return [...this.data.products];
  }

  getProductById(id) {
    this.ensureSeparatedProducts(this.data);
    return this.data.productsCatering.find(p => p.id === id) ||
           this.data.productsSalida.find(p => p.id === id) ||
           null;
  }

  addProduct(name, recipe = [], code = '', sector = 'catering') {
    this.ensureSeparatedProducts(this.data);
    const cleanName = (name || '').trim();
    if (!cleanName) throw new Error('El nombre del producto no puede estar vacio.');

    const exists = this.getProducts().some(p => p.name.toLowerCase() === cleanName.toLowerCase());
    if (exists) throw new Error(`Ya existe un producto llamado "${cleanName}".`);

    const cleanRecipe = this.sanitizeRecipe(recipe);
    const normSec = this.normalizeDaySector(sector);

    const newProd = {
      id: this.generateId('p'),
      code: (code || '').trim(),
      name: cleanName,
      sector: normSec,
      recipe: cleanRecipe
    };

    if (normSec === 'salida') {
      this.data.productsSalida.push(newProd);
    } else {
      this.data.productsCatering.push(newProd);
    }
    this.data.products = [...this.data.productsCatering, ...this.data.productsSalida];
    this.save();
    return newProd;
  }

  updateProduct(id, name, recipe, code = null, sector = null) {
    this.ensureSeparatedProducts(this.data);
    const prod = this.getProductById(id);
    if (!prod) throw new Error('Producto no encontrado.');

    if (name !== undefined) {
      const cleanName = (name || '').trim();
      if (!cleanName) throw new Error('El nombre del producto no puede estar vacio.');
      const exists = this.getProducts().some(p => p.id !== id && p.name.toLowerCase() === cleanName.toLowerCase());
      if (exists) throw new Error(`Ya existe otro producto con el nombre "${cleanName}".`);
      prod.name = cleanName;
    }

    if (code !== null && code !== undefined) {
      prod.code = (code || '').trim();
    }

    if (sector !== null && sector !== undefined) {
      const targetSector = this.normalizeDaySector(sector);
      if (prod.sector !== targetSector) {
        this.data.productsCatering = this.data.productsCatering.filter(p => p.id !== id);
        this.data.productsSalida = this.data.productsSalida.filter(p => p.id !== id);
        prod.sector = targetSector;
        if (targetSector === 'salida') {
          this.data.productsSalida.push(prod);
        } else {
          this.data.productsCatering.push(prod);
        }
      }
    }

    if (recipe !== undefined) {
      prod.recipe = this.sanitizeRecipe(recipe);
    }

    this.data.products = [...this.data.productsCatering, ...this.data.productsSalida];
    this.save();
    return prod;
  }

  sanitizeRecipe(recipe) {
    if (!Array.isArray(recipe)) return [];
    const valid = [];
    recipe.forEach(item => {
      const breadId = item.breadId;
      const qty = this.roundBreadVal(item.qty);
      if (breadId && qty > 0) {
        if (this.data.breadTypes.some(b => b.id === breadId)) {
          valid.push({ breadId, qty });
        }
      }
    });
    return valid;
  }

  deleteProduct(id) {
    this.ensureSeparatedProducts(this.data);
    const prod = this.getProductById(id);
    if (!prod) throw new Error('Producto no encontrado.');

    // Eliminar tambien de las planificaciones semanales
    const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    days.forEach(day => {
      if (this.data.weeklyPlan[day]) {
        this.data.weeklyPlan[day] = this.data.weeklyPlan[day].filter(item => item.productId !== id);
      }
    });

    this.data.productsCatering = this.data.productsCatering.filter(p => p.id !== id);
    this.data.productsSalida = this.data.productsSalida.filter(p => p.id !== id);
    this.data.products = [...this.data.productsCatering, ...this.data.productsSalida];

    this.data.products.splice(index, 1);
    this.save();
    return true;
  }

  /* ====================================================
     GESTION DE PLANIFICACION SEMANAL
  ==================================================== */
  getWeeklyPlan() {
    return { ...this.data.weeklyPlan };
  }

  getDayPlan(dayKey) {
    return this.data.weeklyPlan[dayKey] ? [...this.data.weeklyPlan[dayKey]] : [];
  }

  /**
   * Agrega un producto a un día en el sector indicado ('catering' | 'salida').
   */
  addProductToDay(dayKey, productId, qty, sector = 'salida') {
    if (!this.data.weeklyPlan[dayKey]) {
      this.data.weeklyPlan[dayKey] = [];
    }

    const prod = this.getProductById(productId);
    if (!prod) throw new Error('Producto inexistente.');

    const normSector = this.normalizeDaySector(sector);
    const quantity = parseInt(qty, 10);
    if (isNaN(quantity) || quantity <= 0) {
      throw new Error('La cantidad debe ser mayor a 0.');
    }

    const sectorKey = normSector === 'catering' ? 'qtyCatering' : 'qtySalida';
    const dayItems = this.data.weeklyPlan[dayKey];
    const existingIndex = dayItems.findIndex(item => item.productId === productId);

    if (existingIndex >= 0) {
      const existing = this.normalizeDayItem(dayItems[existingIndex], this.data.products);
      return {
        alreadyExists: true,
        currentQty: existing[sectorKey],
        updateQty: (addMore = true) => {
          if (addMore) {
            existing[sectorKey] += quantity;
          } else {
            existing[sectorKey] = quantity;
          }
          this.normalizeDayItem(existing, this.data.products);
          this.save();
          return existing;
        }
      };
    }

    const newItem = {
      productId,
      qtyCatering: sectorKey === 'qtyCatering' ? quantity : 0,
      qtySalida: sectorKey === 'qtySalida' ? quantity : 0,
      qty: quantity
    };

    dayItems.push(newItem);
    this.save();
    return { alreadyExists: false, item: newItem };
  }

  /**
   * Actualiza la cantidad de un sector. Si ambos sectores quedan en 0, se quita el producto del día.
   */
  updateProductDayQty(dayKey, productId, newQty, sector = 'salida') {
    if (!this.data.weeklyPlan[dayKey]) return;
    const item = this.data.weeklyPlan[dayKey].find(i => i.productId === productId);
    if (!item) return;

    const normSector = this.normalizeDaySector(sector);

    this.normalizeDayItem(item, this.data.products);
    const quantity = Math.max(0, parseInt(newQty, 10) || 0);
    const sectorKey = normSector === 'catering' ? 'qtyCatering' : 'qtySalida';
    item[sectorKey] = quantity;
    this.normalizeDayItem(item, this.data.products);

    if (item.qty <= 0) {
      this.removeProductFromDay(dayKey, productId);
      return;
    }
    this.save();
  }

  removeProductFromDay(dayKey, productId) {
    if (!this.data.weeklyPlan[dayKey]) return;
    this.data.weeklyPlan[dayKey] = this.data.weeklyPlan[dayKey].filter(i => i.productId !== productId);
    this.save();
  }

  clearDayPlan(dayKey) {
    if (this.data.weeklyPlan[dayKey]) {
      this.data.weeklyPlan[dayKey] = [];
      this.save();
    }
  }

  clearEntireWeek() {
    const days = ['lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado', 'domingo'];
    days.forEach(day => {
      this.data.weeklyPlan[day] = [];
    });
    this.save();
  }

  // Descontar consumo real del dia del stock disponible
  deductDayRequirements(dayKey, dayRequirements) {
    dayRequirements.forEach(req => {
      const bread = this.getBreadById(req.breadId);
      if (bread) {
        bread.stock = Math.max(0, this.roundBreadVal(bread.stock - req.required));
      }
    });
    this.save();
  }
}

// Exportar instancia global
window.appStore = new Store();



