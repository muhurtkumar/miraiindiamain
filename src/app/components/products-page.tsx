import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { ProductModal } from "./product-modal";

gsap.registerPlugin(ScrollTrigger);

export interface Product {
  title: string;
  num: string;
  img: string;
  category: string;
  description: string;
  profileCode?: string;
  features?: string[];
  specs?: { v: string; l: string }[];
}

const ALL_PRODUCTS: Product[] = [
  // --- uPVC WINDOORS DIVISION ---
  {
    title: "uPVC Casement Window",
    num: "01",
    img: "https://media.istockphoto.com/id/949299844/it/foto/vista-prospettica-dellesterno-delledificio-contemporaneo.jpg?s=612x612&w=0&k=20&c=_DR1aRHuTEV3EYBJo1ZXq1pF4SgwB9EVWQLaBj4sC5g=",
    category: "uPVC",
    description: "Precision engineered side-hinged swing window with 3-chamber 60mm profile and European friction hinge compatibility.",
    profileCode: "MI001 / MI006",
    features: ["60mm 3-Chamber Profile", "2.3mm Outer Wall Thickness", "1.5mm Galvanised Steel Reinforcement", "20mm Glazing Groove & EPDM Sealing"],
    specs: [{ v: "60mm", l: "SYSTEM DEPTH" }, { v: "2.3mm", l: "OUTER WALL" }, { v: "1.5mm", l: "STEEL REINF" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "uPVC Sliding Window & Door",
    num: "02",
    img: "https://media.istockphoto.com/id/1299954175/it/foto/villa-cubica-moderna.jpg?s=612x612&w=0&k=20&c=DhGhb3c1E3DW_fbrWJ_R_Zh0Lbwu6syFeRLsKlZ9no8=",
    category: "uPVC",
    description: "Smooth horizontal roller track system engineered for effortless operation across double and triple track configurations.",
    profileCode: "MI051 / MI054",
    features: ["62mm / 88mm Multi-Track Options", "Smooth Nylon Roller Carriage", "Internal Reinforcement Chamber (39x13mm)", "Integrated Weather Interseal (MI067)"],
    specs: [{ v: "62/88mm", l: "TRACK WIDTH" }, { v: "2 & 3 Track", l: "CONFIG" }, { v: "100%", l: "RECYCLABLE" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "uPVC Villa Window",
    num: "03",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000",
    category: "uPVC",
    description: "Double rebate (Double Patam) system featuring integrated mosquito mesh and twin security grill provision for luxury residences.",
    profileCode: "Double Rebate Series",
    features: ["Double Patam Rebate Frame", "Integrated Mosquito Mesh Sash", "Provision for Security Grill", "Superior Thermal & Acoustic Insulation"],
    specs: [{ v: "Double", l: "REBATE SYSTEM" }, { v: "3 Cavity", l: "CHAMBERS" }, { v: "1.5mm", l: "STEEL REINF" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "uPVC Lift & Slide Door",
    num: "04",
    img: "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-luxso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
    category: "uPVC",
    description: "Heavy-duty lifting mechanism designed for expansive architectural openings with seamless low-threshold transitions.",
    profileCode: "MI053 / Lift-Slide",
    features: ["112mm Twin-Chamber Slider Frame", "Heavy-Duty European Lift Hardware", "Seamless Low Threshold Option", "Exceptional Wind Load Resistance"],
    specs: [{ v: "112mm", l: "FRAME WIDTH" }, { v: "300kg+", l: "SASH LOAD" }, { v: "EPDM", l: "GASKET SEAL" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "uPVC French Door",
    num: "05",
    img: "https://media.istockphoto.com/id/1136816207/it/foto/bella-sala-da-pranzo-con-grandi-finestre.jpg?s=612x612&w=0&k=20&c=H-X-J2P-O6J9X7K-J_X_J-K8=",
    category: "uPVC",
    description: "Traditional double-leaf hinged door with European multi-point locking hardware and superior EPDM weather sealing.",
    profileCode: "MI021 / MI007",
    features: ["60mm x 70mm Heavy Door Frame", "Inward & Outward Sash Options (MI007/MI003)", "Multi-Point Security Locking", "High UV Anti-Weathering Formulation"],
    specs: [{ v: "60mm", l: "SYSTEM DEPTH" }, { v: "86/106mm", l: "SASH HEIGHT" }, { v: "Multi-Point", l: "SECURITY" }, { v: "100%", l: "WEATHER PROOF" }],
  },
  {
    title: "uPVC Bay Window",
    num: "06",
    img: "https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=1000",
    category: "uPVC",
    description: "Angled multi-panel projecting window system creating panoramic views and additional interior spatial depth.",
    profileCode: "MI001 / MI012",
    features: ["Multi-Angle Structural Couplers", "Custom Projecting Facade Integration", "3-Chamber Thermal Insulation", "Double or Triple Glazing Compatibility"],
    specs: [{ v: "90°-180°", l: "BAY ANGLES" }, { v: "2.3mm", l: "WALL THICKNESS" }, { v: "Acoustic", l: "INSULATOR" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "uPVC Top Hung / Awning Window",
    num: "07",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000",
    category: "uPVC",
    description: "Top-hinged outward opening window providing continuous ventilation even during direct rainfall.",
    profileCode: "MI001 / MI002",
    features: ["Top-Hinged Awning Geometry", "Rain-Shield Outward Opening", "Friction Stay Stainless Hardware", "20mm Glazing Groove"],
    specs: [{ v: "Top Hung", l: "OPENING TYPE" }, { v: "60mm", l: "FRAME DEPTH" }, { v: "1.5mm", l: "STEEL REINF" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "uPVC Sliding Folding (Bi-Fold) Door",
    num: "08",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000",
    category: "uPVC",
    description: "Accordion-style multi-leaf folding system allowing up to 90% clear aperture for seamless indoor-outdoor living.",
    profileCode: "MI053 / Bi-Fold",
    features: ["Multi-Leaf Accordion Stacking", "Up to 90% Clear Open Aperture", "Heavy-Duty Overhead & Floor Guides", "Reinforced Galvanised Steel Core"],
    specs: [{ v: "3 to 7", l: "LEAF PANELS" }, { v: "90%", l: "CLEAR OPENING" }, { v: "112mm", l: "TRACK DEPTH" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "uPVC Fixed Window",
    num: "09",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000",
    category: "uPVC",
    description: "Non-operable picture window providing maximum natural light ingress and exceptional acoustic insulation.",
    profileCode: "MI001 / MI021",
    features: ["Slim Picture Frame Profile", "Maximum Daylight Ingress", "Zero Air Infiltration Sealing", "Double-Glazed Sealed Unit Provision"],
    specs: [{ v: "Fixed", l: "OPERATION" }, { v: "40dB+", l: "NOISE REDUCTION" }, { v: "2.3mm", l: "WALL THICKNESS" }, { v: "100%", l: "MAINTENANCE FREE" }],
  },
  {
    title: "uPVC Interior Partitions",
    num: "10",
    img: "https://media.istockphoto.com/id/184619832/it/foto/distretto-finanziario-al-crepuscolo-londra.jpg?s=612x612&w=0&k=20&c=RAThrJOBY6vhlT6-kQpu9-9jLEzWToYfdw46S8B0Mu0=",
    category: "uPVC",
    description: "Customizable modular uPVC wall partition systems engineered for modern office and commercial layout flexibility.",
    profileCode: "MI012 Z-Mullion",
    features: ["Modular Office & Commercial Partitioning", "Integrated Z-Mullions & T-Connectors", "Soundproof Double Glazing Support", "Quick Assembly & Disassembly"],
    specs: [{ v: "Modular", l: "SYSTEM" }, { v: "60mm", l: "MULLION DEPTH" }, { v: "Acoustic", l: "PRIVACY" }, { v: "Eco-Friendly", l: "RECYCLABLE" }],
  },
  {
    title: "uPVC Monorail System",
    num: "11",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000",
    category: "uPVC",
    description: "Single-track large sliding system (78mm frame) engineered for heavy glass spans in ambitious architectural projects.",
    profileCode: "MI0701 Monorail",
    features: ["78mm x 67mm Heavy Monorail Frame", "39x13mm Internal Reinforcement Chamber", "Designed for Large Single-Span Sliders", "Superior Structural Integrity"],
    specs: [{ v: "78mm", l: "FRAME WIDTH" }, { v: "Monorail", l: "TRACK TYPE" }, { v: "Heavy Span", l: "CAPACITY" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "uPVC Tilt & Turn Window",
    num: "12",
    img: "https://media.istockphoto.com/id/1322277517/it/foto/finestra-moderna-aperta.jpg?s=612x612&w=0&k=20&c=E-X-J2P-O6J9X7K-J_X_J-K8=",
    category: "uPVC",
    description: "Dual-function German engineering — tilts inward at top for draft-free ventilation or swings fully open for cleaning.",
    profileCode: "MI001 / MI006",
    features: ["Dual-Action European Hardware", "Top-Tilt Draft-Free Ventilation", "Full Inward Swing for Easy Cleaning", "Multi-Point Perimeter Compression Seal"],
    specs: [{ v: "Tilt & Turn", l: "OPERATION" }, { v: "60mm", l: "SYSTEM DEPTH" }, { v: "Class 4", l: "AIR TIGHTNESS" }, { v: "20 Years", l: "WARRANTY" }],
  },

  // --- SYSTEM ALUMINIUM DIVISION ---
  {
    title: "Aluminium Casement Window",
    num: "13",
    img: "https://media.istockphoto.com/id/1150545984/it/foto/palazzo-moderno-di-luxso-con-piscina.jpg?s=612x612&w=0&k=20&c=Pbrai_VGc9tUviMCF1UaBErdS1YGyIVWsD29jzMZwTY=",
    category: "System Aluminium",
    description: "High-precision slimline aluminium profiles with thermal breaks and European hardware compatibility.",
    profileCode: "System Aluminium",
    features: ["Ultra-Slim Architectural Sightlines", "Polyamide Thermal Break Insulation", "European Concealed Friction Hinges", "Anodized & Powder-Coated Finishes"],
    specs: [{ v: "Thermal Break", l: "TECHNOLOGY" }, { v: "Slimline", l: "PROFILE" }, { v: "Custom", l: "COLOR FINISH" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Sliding Window",
    num: "14",
    img: "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
    category: "System Aluminium",
    description: "Customizable multi-track sliding windows and doors offering ultra-slim sightlines and marine-grade durability.",
    profileCode: "2 & 3 Track Alum",
    features: ["Heavy-Duty Roller Bearing Wheels", "Minimal Interlock Sightline", "Integrated Stainless Steel Mosquito Mesh", "High Wind Load Structural Resistance"],
    specs: [{ v: "Multi-Track", l: "CONFIGURATION" }, { v: "Marine Grade", l: "ALUMINIUM" }, { v: "Smooth", l: "GLIDE ACTION" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Aluminium Double-Hung Window",
    num: "15",
    img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000",
    category: "System Aluminium",
    description: "Vertically sliding sash windows engineered with counterbalanced springs and smooth architectural operation.",
    profileCode: "Double-Hung Alum",
    features: ["Vertical Counterbalanced Spring Mechanism", "Independent Top & Bottom Sash Operation", "Easy-Tilt Sashes for Maintenance", "Concealed Weather Stripping"],
    specs: [{ v: "Vertical", l: "SLIDE ACTION" }, { v: "Spring", l: "BALANCED" }, { v: "Custom", l: "DIMENSIONS" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Awning Window",
    num: "16",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000",
    category: "System Aluminium",
    description: "Top-hinged projecting window system designed for contemporary architectural facades and all-weather airflow.",
    profileCode: "Awning Alum",
    features: ["Top-Hinged Projecting Geometry", "Chain Winder or Push-Out Hardware", "Continuous Perimeter Weather Seal", "Ideal for High-Rise Facade Integration"],
    specs: [{ v: "Projecting", l: "AWNING TYPE" }, { v: "Thermal", l: "INSULATED" }, { v: "High Wind", l: "RATING" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Aluminium Fixed Picture Window",
    num: "17",
    img: "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
    category: "System Aluminium",
    description: "Large-span minimalist fixed aluminium glazing frames engineered for maximum structural wind load resistance.",
    profileCode: "Fixed Alum Series",
    features: ["Massive Single-Span Glass Capabilities", "Ultra-Narrow Perimeter Framing", "Double & Triple Glazing Pocket Depth", "Structural Silicon Glazing Support"],
    specs: [{ v: "Large Span", l: "CAPACITY" }, { v: "Minimalist", l: "SIGHTLINE" }, { v: "Structural", l: "STRENGTH" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Tilt-Turn Window",
    num: "18",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000",
    category: "System Aluminium",
    description: "Versatile turn-and-tilt opening configuration combining aesthetic elegance with high thermal insulation.",
    profileCode: "Tilt-Turn Alum",
    features: ["European Concealed Tilt & Turn Hardware", "Thermal Break Polyamide Insulation", "Single-Handle Multi-Function Operation", "Architectural Grade Surface Finish"],
    specs: [{ v: "Dual Action", l: "OPERATION" }, { v: "Euro Spec", l: "HARDWARE" }, { v: "Acoustic", l: "SEALING" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Pivot Window & Door",
    num: "19",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000",
    category: "System Aluminium",
    description: "Center or offset pivot systems allowing dramatic, oversized single-panel architectural statements.",
    profileCode: "Pivot Alum Series",
    features: ["Heavy-Duty Floor & Ceiling Pivot Bearings", "Oversized Single-Panel Capability (Up to 500kg)", "360-Degree Rotation or 90-Degree Stop", "Integrated Drop-Down Bottom Seal"],
    specs: [{ v: "500kg+", l: "PANEL CAPACITY" }, { v: "Center/Offset", l: "PIVOT AXIS" }, { v: "Architectural", l: "STATEMENT" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Bay & Corner Window",
    num: "20",
    img: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?q=80&w=1000",
    category: "System Aluminium",
    description: "Zero-post structural corner glazing and projecting bay configurations for uninterrupted 270-degree vistas.",
    profileCode: "Corner Glazing Alum",
    features: ["Zero-Post 90-Degree Corner Glass Butt", "Custom Projecting Bay Mullions", "Uninterrupted Panoramic Sightlines", "High Thermal & Structural Performance"],
    specs: [{ v: "90° / 135°", l: "CORNER JOINTS" }, { v: "Zero Post", l: "GLAZING" }, { v: "Panoramic", l: "VIEW" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Aluminium Skylights & Roofs",
    num: "21",
    img: "https://media.istockphoto.com/id/926689776/it/foto/vista-ad-angolo-basso-dei-grattacieli-di-new-york.jpg?s=612x612&w=0&k=20&c=DmEB0Ty7ZwDnBoU5SuA8FNevOp4G1UcECw5aS4vA9A8=",
    category: "System Aluminium",
    description: "Overhead architectural glazing roofs and skylight systems with integrated thermal break drainage channels.",
    profileCode: "Skylight System",
    features: ["Integrated Internal Drainage Channels", "Laminated Safety Glazing Compatibility", "Motorized Opening Vent Options", "Thermal Break Structural Rafters"],
    specs: [{ v: "Overhead", l: "ROOF SYSTEM" }, { v: "100%", l: "WATERPROOF" }, { v: "Solar Control", l: "GLAZING" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Sliding Door",
    num: "22",
    img: "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
    category: "System Aluminium",
    description: "Heavy-duty smooth sliding door systems engineered for luxury residential villas and commercial storefronts.",
    profileCode: "Alum Sliding Door",
    features: ["Heavy-Duty Multi-Track Floor Rails", "Stainless Steel Tandem Roller Carriages", "Flush Threshold Transition Compatibility", "High Security Multi-Point Interlock"],
    specs: [{ v: "Multi-Track", l: "SLIDING SYSTEM" }, { v: "Heavy Load", l: "CARRIAGE" }, { v: "Slim Interlock", l: "DESIGN" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Aluminium Hinged & Swing Door",
    num: "23",
    img: "https://media.istockphoto.com/id/1191376167/it/foto/villa-dellisola.jpg?s=612x612&w=0&k=20&c=PKslWo4FdbjinohKQlK_oWL34jqAsnzMTdy2bxEAf-I=",
    category: "System Aluminium",
    description: "Commercial and residential swing doors engineered for high traffic, structural rigidity, and elegance.",
    profileCode: "Swing Door Alum",
    features: ["Heavy-Duty Tubular Frame Construction", "Concealed Overhead Door Closer Support", "Single & Double Leaf Configurations", "Access Control & Electric Strike Ready"],
    specs: [{ v: "Single/Double", l: "LEAF CONFIG" }, { v: "High Traffic", l: "RATED" }, { v: "Commercial", l: "GRADE" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Aluminium Bi-Fold Door",
    num: "24",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000",
    category: "System Aluminium",
    description: "Precision roller-guided folding doors engineered for luxury villas and expansive resort transitions.",
    profileCode: "Alum Bi-Fold Series",
    features: ["Top-Hung & Bottom-Rolling Configurations", "Stainless Steel Roller Guide Assemblies", "Up to 10 Meters Continuous Span", "Finger-Safe Gasket Sealing System"],
    specs: [{ v: "Up to 10m", l: "MAX SPAN" }, { v: "Accordion", l: "FOLDING" }, { v: "Thermal", l: "INSULATED" }, { v: "20 Years", l: "WARRANTY" }],
  },

  // --- COMMERCIAL & FACADE DIVISION ---
  {
    title: "Automatic Sliding Entrances",
    num: "25",
    img: "https://media.istockphoto.com/id/184316397/it/foto/londra-edifici-aziendali.jpg?s=612x612&w=0&k=20&c=XqrRxEPzFnwRFk7PQrCiu9-FPfCTPyMe5BKKaxYXCs8=",
    category: "Commercial",
    description: "Sensor-activated automatic sliding door systems for high-traffic commercial retail and corporate environments.",
    profileCode: "Auto Sliding Entrance",
    features: ["Microwave & Infrared Motion Radar Sensors", "Brushless DC Motor with Battery Backup", "Emergency Break-Out Safety Function", "Adjustable Opening Speed & Hold Time"],
    specs: [{ v: "Automatic", l: "OPERATION" }, { v: "Radar Sensor", l: "ACTIVATION" }, { v: "High Traffic", l: "COMMERCIAL" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Revolving & Swing Doors",
    num: "26",
    img: "https://media.istockphoto.com/id/184619832/it/foto/distretto-finanziario-al-crepuscolo-londra.jpg?s=612x612&w=0&k=20&c=RAThrJOBY6vhlT6-kQpu9-9jLEzWToYfdw46S8B0Mu0=",
    category: "Commercial",
    description: "Grand revolving entrances and heavy commercial swing doors designed for corporate hospitality and energy conservation.",
    profileCode: "Revolving Entrance",
    features: ["3 or 4 Wing Revolving Configurations", "Prevents Air Infiltration & HVAC Loss", "Manual or Automatic Motorized Drive", "ADA Compliant Speed Control"],
    specs: [{ v: "3/4 Wing", l: "CONFIG" }, { v: "HVAC Saving", l: "ENTRANCE" }, { v: "Corporate", l: "PREMIUM" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Curtain Wall Facade Systems",
    num: "27",
    img: "https://media.istockphoto.com/id/1214351345/it/foto/guardando-direttamente-lo-skyline-del-quartiere-finanziario-nel-centro-di-londra-immagine-di.jpg?s=612x612&w=0&k=20&c=oNNbPzPvcQ-4RA6AeatNIxHQIafBiXmDRtUUY0Ska-I=",
    category: "Commercial",
    description: "Continuous framing barriers tailored for extreme wind load thresholds and commercial skyscraper exteriors.",
    profileCode: "Stick & Unitized Facade",
    features: ["Stick-Built & Unitized Curtain Wall Systems", "High Structural Wind Load Resistance", "Integrated Pressure Equalization Drainage", "Accommodates Double & Triple Glazing"],
    specs: [{ v: "High Rise", l: "RATED FACADE" }, { v: "Structural", l: "SILICON" }, { v: "Wind Load", l: "RESISTANT" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Facade Glass & Low-E Glazing",
    num: "28",
    img: "https://media.istockphoto.com/id/904390980/it/foto/foto-di-architettura-contemporanea-astratta.jpg?s=612x612&w=0&k=20&c=_P4Wmx5nq5MeDuimpNklKCBlrLovmCyd9lfiMKeJZDs=",
    category: "Commercial",
    description: "Thermally insulated double-glazed sealed units with low-E solar control coatings and safety tempered glass.",
    profileCode: "Sealed Glazing Unit",
    features: ["Argon-Filled Double & Triple Glazed Units", "Low-Emissivity (Low-E) Solar Control Coating", "Acoustic PVB Laminated Interlayers", "High Solar Heat Gain Coefficient Control"],
    specs: [{ v: "Double/Triple", l: "GLAZING" }, { v: "Low-E", l: "SOLAR COATING" }, { v: "Argon Gas", l: "INSULATED" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Sky Tower Mullion Systems",
    num: "29",
    img: "https://media.istockphoto.com/id/926689776/it/foto/vista-ad-angolo-basso-dei-grattacieli-di-new-york.jpg?s=612x612&w=0&k=20&c=DmEB0Ty7ZwDnBoU5SuA8FNevOp4G1UcECw5aS4vA9A8=",
    category: "Commercial",
    description: "Special structural vertical and horizontal mullions engineered for high-rise commercial deployment.",
    profileCode: "MI004 / MI012 Mullion",
    features: ["Heavy Structural T & Z Mullion Profiles", "Reinforced Internal Steel Boxes", "Seamless Inter-Floor Deflection Accommodation", "Designed for Seismic & High-Wind Zones"],
    specs: [{ v: "Structural", l: "MULLION" }, { v: "Seismic", l: "RATED" }, { v: "High Rise", l: "DEPLOYMENT" }, { v: "20 Years", l: "WARRANTY" }],
  },

  // --- SPECIALTY SYSTEMS DIVISION ---
  {
    title: "Edelweiss 88 Triple Track Series",
    num: "30",
    img: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?q=80&w=1000",
    category: "Specialty",
    description: "Premium 88mm triple-track sliding system with integrated mosquito sash and heavy soundproofing.",
    profileCode: "MI052 / MI054 Series",
    features: ["88mm Triple Track Outer Frame (MI052)", "Dedicated Mosquito Sash Track (MI056)", "39x13mm Internal Reinforcement Chamber", "Hurricane Bar Wind Load Protection (MI707)"],
    specs: [{ v: "88mm", l: "SYSTEM DEPTH" }, { v: "Triple Track", l: "FRAME" }, { v: "Mosquito", l: "INTEGRATED" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "2 Track & 3 Track Multi-Slider",
    num: "31",
    img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1000",
    category: "Specialty",
    description: "Versatile 60mm (2 Track) and 112mm (3 Track) sliding window and door systems with European roller carriages.",
    profileCode: "MI051 / MI053 Track",
    features: ["60mm 2-Track & 112mm 3-Track Systems", "Twin Chamber Profile Geometry", "Interseal Weather Protection (MI067)", "Accommodates Heavy Glazing Units"],
    specs: [{ v: "60 / 112mm", l: "TRACK WIDTHS" }, { v: "Multi-Slider", l: "SYSTEM" }, { v: "Heavy Duty", l: "CARRIAGE" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
  {
    title: "Telescopic, Pocket & Hidden Doors",
    num: "32",
    img: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1000",
    category: "Specialty",
    description: "Space-saving sliding systems where multi-leaf panels stack compactly or disappear completely into wall cavities.",
    profileCode: "Concealed Pocket System",
    features: ["Telescopic Multi-Panel Synchronized Slide", "In-Wall Pocket Cavity Concealment", "Flush Minimalist Frame Architecture", "Soft-Close & Soft-Open Damping"],
    specs: [{ v: "Concealed", l: "POCKET SLIDE" }, { v: "Telescopic", l: "SYNCHRONIZED" }, { v: "Minimalist", l: "DESIGN" }, { v: "20 Years", l: "WARRANTY" }],
  },
  {
    title: "Pool Enclosures & Atriums",
    num: "33",
    img: "https://media.istockphoto.com/id/130408311/it/foto/piscina-allesterno-della-casa-moderna-al-crepuscolo.jpg?s=612x612&w=0&k=20&c=ZoVjx7uDjoHKmpM1ayW6UR1SQOoYh_xx-QMG_qeOYs0=",
    category: "Specialty",
    description: "Retractable climate-controlled glass enclosures maintaining interior humidity, temperature, and year-round comfort.",
    profileCode: "Retractable Enclosure",
    features: ["Telescopic Retractable Roof Segments", "Corrosion-Resistant Marine Anodizing", "Anti-Condensation Thermal Break Framing", "UV & Solar Heat Protection Glazing"],
    specs: [{ v: "Retractable", l: "ENCLOSURE" }, { v: "Climate", l: "CONTROLLED" }, { v: "Anti-Corrosion", l: "TREATED" }, { v: "Make in Bharat", l: "CERTIFIED" }],
  },
];

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function ProductsPage() {
  const [filter, setFilter] = useState("ALL");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    const handleLocationChange = () => {
      const path = window.location.pathname;
      if (path.startsWith("/product/") || path.startsWith("/products/")) {
        const slug = decodeURIComponent(path.split("/")[2] || "");
        if (slug) {
          const found = ALL_PRODUCTS.find(
            p => slugify(p.title) === slug || p.num === slug || (p.profileCode && slugify(p.profileCode) === slug)
          );
          if (found) {
            setSelectedProduct(found);
            return;
          }
        }
      }
      if (path === "/products") {
        setSelectedProduct(null);
      }
    };

    handleLocationChange();
    window.addEventListener("popstate", handleLocationChange);
    return () => window.removeEventListener("popstate", handleLocationChange);
  }, []);

  const categories = ["ALL", "uPVC", "System Aluminium", "Commercial", "Specialty"];

  const filteredProducts = filter === "ALL"
    ? ALL_PRODUCTS
    : ALL_PRODUCTS.filter(p => p.category === filter);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#0a1128", // Matching dark naval theme
        color: "#f5f5f0",
        fontFamily: "'PP Neue Montreal', sans-serif",
      }}
    >
      <div className="products-content-wrapper" style={{ position: "relative" }}>


        <div style={{ padding: "6rem 2rem" }}>
          {/* Back to Home Button */}
          <motion.button
            onClick={() => {
              window.history.pushState({}, "", "/");
              window.dispatchEvent(new PopStateEvent("popstate"));
            }}
            whileHover={{ x: -5 }}
            style={{
              background: "none",
              border: "none",
              color: "#3b6998",
              fontSize: "1rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              marginBottom: "3rem",
              position: "relative",
              zIndex: 1000,
            }}
          >
            [ &lt;-- RETURN TO OVERVIEW ]
          </motion.button>

          {/* Schema.org BreadcrumbList JSON-LD */}
          <script type="application/ld+json">
            {JSON.stringify({
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://www.miraiiindia.com/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Products",
                  "item": "https://www.miraiiindia.com/products"
                }
              ]
            })}
          </script>

          <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
            {/* Breadcrumb Navigation UI */}
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              fontSize: "0.75rem",
              color: "rgba(255, 255, 255, 0.5)",
              marginBottom: "1.5rem",
              fontFamily: "monospace",
              textTransform: "uppercase"
            }}>
              <a href="/" onClick={(e) => { e.preventDefault(); window.history.pushState({}, "", "/"); window.dispatchEvent(new PopStateEvent("popstate")); }} style={{ color: "#689bd1", textDecoration: "none" }}>
                HOME
              </a>
              <span>/</span>
              <span style={{ color: "#ffffff", fontWeight: 700 }}>PRODUCTS CATALOG</span>
            </div>

            {/* Header */}
            <div style={{ marginBottom: "3rem" }}>
              <span style={{ fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.3em", color: "#3b6998", fontWeight: 700 }}>
                Product Index
              </span>
              <h1 style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", fontWeight: 800, letterSpacing: "-0.03em", marginTop: "0.5rem" }}>
                Explore the Full Range
              </h1>
            </div>

            {/* Architectural Category Filter Bar */}
            <div className="product-category-filters" style={{
              display: "flex",
              gap: "0.6rem",
              overflowX: "auto",
              paddingBottom: "0.75rem",
              marginBottom: "2rem",
              WebkitOverflowScrolling: "touch",
              scrollbarWidth: "none"
            }}>
              {categories.map((cat) => {
                const isActive = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    style={{
                      padding: "0.5rem 0.9rem",
                      borderRadius: "6px",
                      border: isActive ? "1.5px solid #689bd1" : "1px solid rgba(255,255,255,0.12)",
                      backgroundColor: isActive ? "rgba(104, 155, 209, 0.15)" : "rgba(255, 255, 255, 0.03)",
                      color: isActive ? "#ffffff" : "rgba(255, 255, 255, 0.65)",
                      fontSize: "0.75rem",
                      fontWeight: isActive ? 800 : 600,
                      fontFamily: "'PP Neue Montreal', Inter, monospace",
                      letterSpacing: "0.04em",
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.4rem",
                      boxShadow: isActive ? "3px 3px 0 rgba(104, 155, 209, 0.3)" : "none",
                      transition: "all 0.2s ease"
                    }}
                  >
                    <span style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      backgroundColor: isActive ? "#689bd1" : "rgba(255,255,255,0.3)",
                      display: "inline-block"
                    }} />
                    {cat.toUpperCase()}
                  </button>
                );
              })}
            </div>

            {/* Pinterest Masonry Grid - Mobile & Desktop Responsive Cards */}
            <ResponsiveMasonry columnsCountBreakPoints={{ 300: 2, 640: 2, 1000: 3, 1200: 4 }}>
              <Masonry gutter="0.85rem">
                {filteredProducts.map((product, i) => {
                  const aspectRatios = ["4/5", "4/3", "1/1", "3/4", "16/11"];
                  const cardAspectRatio = aspectRatios[i % aspectRatios.length];

                  return (
                    <motion.div
                      key={product.num}
                      layoutId={`card-${product.num}`}
                      className="product-grid-card"
                      onClick={() => {
                        setSelectedProduct(product);
                        window.history.pushState({}, "", `/products/${slugify(product.title)}`);
                        window.dispatchEvent(new PopStateEvent("popstate"));
                      }}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-10px" }}
                      transition={{ duration: 0.3 }}
                      whileTap={{ scale: 0.97 }}
                      whileHover={{ y: -5, boxShadow: "6px 6px 0 rgba(104, 155, 209, 0.45)" }}
                      style={{
                        background: "linear-gradient(145deg, #0e1626 0%, #080d17 100%)",
                        border: "1.5px solid rgba(255, 255, 255, 0.18)",
                        borderRadius: "12px",
                        padding: "6px",
                        flexDirection: "column",
                        cursor: "pointer",
                        willChange: "transform",
                        transform: "translateZ(0)",
                        boxShadow: "4px 4px 0 rgba(0, 0, 0, 0.6)",
                        position: "relative",
                        overflow: "hidden"
                      }}
                    >
                      {/* Image Frame with Architectural Overlay */}
                      <div style={{ overflow: "hidden", borderRadius: "8px", position: "relative", border: "1px solid rgba(255,255,255,0.1)" }}>
                        <motion.img
                          src={product.img}
                          alt={product.title}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                          style={{
                            width: "100%",
                            height: "auto",
                            display: "block",
                            objectFit: "cover",
                            aspectRatio: cardAspectRatio,
                            backgroundColor: "rgba(0,0,0,0.5)",
                            willChange: "transform"
                          }}
                        />

                        {/* Top Right Brutalist Category Badge */}
                        <div
                          style={{
                            position: "absolute",
                            top: "6px",
                            right: "6px",
                            backgroundColor: "#080d17",
                            border: "1px solid rgba(104, 155, 209, 0.5)",
                            color: "#689bd1",
                            fontSize: "0.54rem",
                            letterSpacing: "0.08em",
                            textTransform: "uppercase",
                            padding: "0.2rem 0.5rem",
                            borderRadius: "3px",
                            fontWeight: 800,
                            boxShadow: "2px 2px 0 rgba(0,0,0,0.6)"
                          }}
                        >
                          {product.category}
                        </div>

                        {/* Bottom Left System Code Badge */}
                        <div
                          style={{
                            position: "absolute",
                            bottom: "6px",
                            left: "6px",
                            backgroundColor: "rgba(8, 13, 23, 0.9)",
                            backdropFilter: "blur(6px)",
                            border: "1px solid rgba(255, 255, 255, 0.2)",
                            color: "#f5f5f0",
                            fontSize: "0.52rem",
                            fontFamily: "monospace",
                            letterSpacing: "0.04em",
                            padding: "0.15rem 0.45rem",
                            borderRadius: "3px",
                            fontWeight: 700
                          }}
                        >
                          SYS #{product.num}
                        </div>
                      </div>

                      {/* Card Content & Action Bar */}
                      <div style={{ padding: "0.6rem 0.3rem 0.3rem", display: "flex", flexDirection: "column", gap: "0.3rem" }}>
                        <h3 style={{
                          fontSize: "clamp(0.82rem, 2.2vw, 1.1rem)",
                          fontWeight: 700,
                          color: "#ffffff",
                          letterSpacing: "-0.01em",
                          margin: 0,
                          lineHeight: 1.25,
                          textTransform: "uppercase"
                        }}>
                          {product.title}
                        </h3>

                        <p style={{
                          fontSize: "0.7rem",
                          color: "rgba(255,255,255,0.6)",
                          lineHeight: 1.35,
                          fontWeight: 400,
                          display: "-webkit-box",
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: "vertical",
                          overflow: "hidden",
                          margin: 0
                        }}>
                          {product.description}
                        </p>

                        {/* Interactive Brutalist Action Trigger */}
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          justify: "space-between",
                          marginTop: "0.35rem",
                          paddingTop: "0.4rem",
                          borderTop: "1px solid rgba(255,255,255,0.12)"
                        }}>
                          <span style={{
                            fontSize: "0.6rem",
                            color: "#689bd1",
                            fontWeight: 800,
                            letterSpacing: "0.05em",
                            textTransform: "uppercase",
                            fontFamily: "monospace",
                            backgroundColor: "rgba(104, 155, 209, 0.1)",
                            padding: "0.2rem 0.4rem",
                            borderRadius: "3px",
                            border: "1px solid rgba(104, 155, 209, 0.25)"
                          }}>
                            FOLIO // SPECS
                          </span>

                          <span style={{
                            fontSize: "0.65rem",
                            color: "#ffffff",
                            fontWeight: 900
                          }}>
                            →
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}

                {/* Architectural Consultation Callout Filler Card (Completes Desktop Grid Symmetry) */}
                <motion.div
                  className="product-grid-card consultation-filler-card"
                  onClick={() => {
                    window.history.pushState({}, "", "/#contact");
                    window.dispatchEvent(new PopStateEvent("popstate"));
                    setTimeout(() => {
                      const el = document.getElementById("contact");
                      if (el) el.scrollIntoView({ behavior: "smooth" });
                    }, 100);
                  }}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -5, boxShadow: "6px 6px 0 rgba(104, 155, 209, 0.6)" }}
                  style={{
                    background: "linear-gradient(135deg, rgba(104, 155, 209, 0.18) 0%, #080d17 100%)",
                    border: "2px dashed rgba(104, 155, 209, 0.4)",
                    borderRadius: "12px",
                    padding: "1.25rem 1rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "between",
                    gap: "1rem",
                    cursor: "pointer",
                    boxShadow: "4px 4px 0 rgba(0, 0, 0, 0.6)"
                  }}
                >
                  <div>
                    <div style={{
                      fontSize: "0.6rem",
                      fontFamily: "monospace",
                      fontWeight: 800,
                      color: "#689bd1",
                      backgroundColor: "rgba(104, 155, 209, 0.15)",
                      padding: "0.25rem 0.5rem",
                      borderRadius: "3px",
                      border: "1px solid rgba(104, 155, 209, 0.3)",
                      display: "inline-block",
                      marginBottom: "0.75rem"
                    }}>
                      SPECIAL ORDER // CUSTOM FACADE
                    </div>
                    <h3 style={{
                      fontSize: "1.15rem",
                      fontWeight: 900,
                      color: "#ffffff",
                      letterSpacing: "-0.02em",
                      margin: "0 0 0.5rem 0",
                      lineHeight: 1.2,
                      textTransform: "uppercase"
                    }}>
                      NEED A CUSTOM ARCHITECTURAL PROFILE?
                    </h3>
                    <p style={{
                      fontSize: "0.78rem",
                      color: "rgba(255,255,255,0.7)",
                      lineHeight: 1.45,
                      margin: 0
                    }}>
                      Our structural engineering division fabricates custom uPVC & System Aluminium profiles tailored precisely to your project's blueprinted dimensions.
                    </p>
                  </div>

                  <div style={{
                    marginTop: "auto",
                    paddingTop: "0.75rem",
                    borderTop: "1px solid rgba(104, 155, 209, 0.25)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                  }}>
                    <span style={{ fontSize: "0.72rem", fontWeight: 800, color: "#689bd1", fontFamily: "monospace" }}>
                      TALK TO OUR STRUCTURAL TEAM
                    </span>
                    <span style={{ fontSize: "0.85rem", color: "#ffffff", fontWeight: 900 }}>
                      →
                    </span>
                  </div>
                </motion.div>
              </Masonry>
            </ResponsiveMasonry>
          </div>
        </div>
      </div>
      
      {/* Detailed Modal Overlay */}
      <AnimatePresence>
        {selectedProduct && (
          <ProductModal 
            product={selectedProduct} 
            onClose={() => {
              setSelectedProduct(null);
              window.history.pushState({}, "", `/products`);
              window.dispatchEvent(new PopStateEvent("popstate"));
            }} 
            onNavigate={(direction) => {
              const currentIndex = ALL_PRODUCTS.findIndex((p) => p.num === selectedProduct.num || p.title === selectedProduct.title);
              if (currentIndex !== -1) {
                const nextIndex = direction === "next" 
                  ? (currentIndex + 1) % ALL_PRODUCTS.length 
                  : (currentIndex - 1 + ALL_PRODUCTS.length) % ALL_PRODUCTS.length;
                const nextProduct = ALL_PRODUCTS[nextIndex];
                setSelectedProduct(nextProduct);
                window.history.pushState({}, "", `/products/${slugify(nextProduct.title)}`);
              }
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
