import React, { useState, useEffect } from "react";

// -------------------------------------------------------------------------------
// BASE DE DONNÉES DES VARIÉTÉS
// -------------------------------------------------------------------------------
const VARIETY_DB = {
  maïs: {
    name: "Maïs", icon: "🌽", color: "#F59E0B",
    varieties: [
      { id: "MAI-001", name: "Maïs Jaune IRAT 200", description: "Variété précoce très productive, grain jaune orangé. Résistante à la sécheresse.", duration: "90-100 jours", soil: "Sol limoneux, bien drainé", climate: "Tropical humide", water: "500-800 mm/cycle" },
      { id: "MAI-002", name: "Maïs Blanc DMR-LSR-W", description: "Grain blanc, bonne tolérance aux maladies foliaires. Adapté zones sub-humides.", duration: "95-110 jours", soil: "Sol argilo-limoneux", climate: "Tropical sec à humide", water: "600-900 mm/cycle" },
      { id: "MAI-003", name: "Maïs Hybride DK 8031", description: "Hybride haut rendement (6-8 t/ha). Grain jaune, très vigoureux.", duration: "100-115 jours", soil: "Sol fertile, pH 5.5-7", climate: "Tropical chaud", water: "700-1000 mm/cycle" },
      { id: "MAI-004", name: "Maïs Doux Sweet 77", description: "Grain sucré pour consommation fraîche. Idéal pour le marché local.", duration: "75-85 jours", soil: "Sol sableux enrichi", climate: "Tropical, altitude modérée", water: "450-700 mm/cycle" },
      { id: "MAI-005", name: "Maïs Obatanpa QPM", description: "Variété protéine améliorée. Excellente valeur nutritive.", duration: "100-110 jours", soil: "Sol bien drainé, riche", climate: "Tropical humide", water: "600-850 mm/cycle" },
      { id: "MAI-006", name: "Maïs EVDT-97", description: "Tolérant chaleur et sécheresse. Adapté zones sahéliennes.", duration: "85-95 jours", soil: "Sol sableux à limoneux", climate: "Semi-aride", water: "400-600 mm/cycle" },
    ],
  },
  piment: {
    name: "Piment", icon: "🌶️", color: "#EF4444",
    varieties: [
      { id: "PIM-001", name: "Piment Rouge Cayenne", description: "Long et effilé, très piquant (30 000-50 000 SHU). Usage culinaire et séchage.", duration: "90-100 jours", soil: "Sol léger, bien drainé", climate: "Chaud et humide", water: "600-800 mm/cycle" },
      { id: "PIM-002", name: "Piment Vert Doux California", description: "Chair épaisse, peu piquant. Idéal pour la cuisine et la vente marché.", duration: "70-80 jours", soil: "Sol fertile, pH 6-7", climate: "Tropical chaud", water: "500-700 mm/cycle" },
      { id: "PIM-003", name: "Piment Oiseau Africain", description: "Petit et très piquant (100 000+ SHU). Très prisé en Afrique de l'Ouest.", duration: "95-110 jours", soil: "Sol sableux limoneux", climate: "Tropical sec", water: "400-600 mm/cycle" },
      { id: "PIM-004", name: "Piment Habanero Orange", description: "Extrêmement piquant (350 000 SHU). Chair orangée, arôme fruité.", duration: "100-120 jours", soil: "Sol bien drainé, fertile", climate: "Chaud tropical", water: "600-900 mm/cycle" },
      { id: "PIM-005", name: "Piment Fort Gbafilo", description: "Variété locale très piquante. Excellente conservation séchée.", duration: "90-105 jours", soil: "Sol argileux enrichi", climate: "Tropical humide", water: "550-750 mm/cycle" },
      { id: "PIM-006", name: "Piment Jalapeno", description: "Moyen piquant (2 500-8 000 SHU). Populaire frais ou mariné.", duration: "70-85 jours", soil: "Sol limoneux, pH 6-6.8", climate: "Tropical chaud", water: "500-700 mm/cycle" },
    ],
  },
  tomate: {
    name: "Tomate", icon: "🍅", color: "#F97316",
    varieties: [
      { id: "TOM-001", name: "Tomate Roma VF", description: "Forme oblongue, peu de jus. Idéale pour la sauce et la conserve.", duration: "75-80 jours", soil: "Sol limoneux riche", climate: "Chaud et sec", water: "400-600 mm/cycle" },
      { id: "TOM-002", name: "Tomate Cerise Sweet 100", description: "Petits fruits rouges très sucrés. Production abondante.", duration: "65-75 jours", soil: "Sol léger fertile", climate: "Tropical modéré", water: "400-550 mm/cycle" },
      { id: "TOM-003", name: "Tomate Ronde Mongal", description: "Fruit rond et ferme, rouge vif. Très bonne conservation.", duration: "70-80 jours", soil: "Sol argilo-limoneux", climate: "Tropical chaud", water: "500-700 mm/cycle" },
      { id: "TOM-004", name: "Tomate Cœur de Bœuf", description: "Gros fruit charnu (300-500g). Saveur exceptionnelle.", duration: "80-90 jours", soil: "Sol riche, pH 6-6.8", climate: "Chaud tempéré", water: "600-800 mm/cycle" },
      { id: "TOM-005", name: "Tomate Heinz 1370", description: "Variété industrielle très productive. Résistante aux maladies.", duration: "75-85 jours", soil: "Sol fertile bien drainé", climate: "Tropical sec à humide", water: "500-650 mm/cycle" },
      { id: "TOM-006", name: "Tomate Tropimech", description: "Adaptée aux tropiques, résistante chaleur. Bonne production saison sèche.", duration: "70-80 jours", soil: "Sol limoneux, bon drainage", climate: "Tropical chaud", water: "450-600 mm/cycle" },
    ],
  },
  riz: {
    name: "Riz", icon: "🌾", color: "#D97706",
    varieties: [
      { id: "RIZ-001", name: "Riz IR 64", description: "Variété semi-naine, haut rendement (5-7 t/ha). Grain long translucide.", duration: "110-120 jours", soil: "Sol argileux, rizière irriguée", climate: "Chaud humide", water: "Inondation contrôlée" },
      { id: "RIZ-002", name: "Riz WITA 4", description: "Adapté conditions pluviales d'Afrique. Tolérant à la toxicité ferreuse.", duration: "115-130 jours", soil: "Sol hydromorphe", climate: "Tropical humide", water: "800-1200 mm/cycle" },
      { id: "RIZ-003", name: "Riz NERICA 4", description: "Hybride Afrique-Asie. Haut rendement en conditions pluviales.", duration: "90-100 jours", soil: "Sol de plateau, bien drainé", climate: "Tropical sub-humide", water: "600-900 mm/cycle" },
      { id: "RIZ-004", name: "Riz TOX 3145", description: "Tolérant à la sécheresse. Idéal zones à pluviométrie irrégulière.", duration: "100-115 jours", soil: "Sol sableux limoneux", climate: "Semi-aride tropical", water: "500-700 mm/cycle" },
      { id: "RIZ-005", name: "Riz Jasmin 85", description: "Grain parfumé de qualité premium. Valeur commerciale élevée.", duration: "120-135 jours", soil: "Sol argileux, irrigué", climate: "Chaud tropical", water: "Irrigation régulière" },
      { id: "RIZ-006", name: "Riz Gambiaka Kokoum", description: "Variété locale Mali/Togo. Grain long, bonne texture à la cuisson.", duration: "130-150 jours", soil: "Sol de bas-fonds", climate: "Tropical humide", water: "900-1200 mm/cycle" },
    ],
  },
  manioc: {
    name: "Manioc", icon: "🍠", color: "#A78BFA",
    varieties: [
      { id: "MAN-001", name: "Manioc TMS 30572", description: "Haut rendement (30-40 t/ha). Forte teneur en amidon. Résistant à la mosaïque.", duration: "10-12 mois", soil: "Sol sableux léger, bien drainé", climate: "Tropical chaud", water: "600-1200 mm/an" },
      { id: "MAN-002", name: "Manioc Agria TMS 4(2)1425", description: "Variété améliorée IITA. Résistant aux maladies, bonne conservation.", duration: "9-12 mois", soil: "Sol léger à limoneux", climate: "Tropical humide", water: "800-1500 mm/an" },
      { id: "MAN-003", name: "Manioc Odongbo", description: "Variété locale Togo/Bénin. Racines longues, chair blanche.", duration: "12-14 mois", soil: "Sol argileux enrichi", climate: "Tropical humide", water: "900-1400 mm/an" },
      { id: "MAN-004", name: "Manioc Bocou 2", description: "Tolérant à la sécheresse. Bonne adaptation zones semi-arides.", duration: "10-12 mois", soil: "Sol sableux pauvre", climate: "Semi-aride", water: "500-800 mm/an" },
      { id: "MAN-005", name: "Manioc Yacé", description: "Populaire Côte d'Ivoire/Togo. Chair jaune, bonne qualité culinaire.", duration: "11-13 mois", soil: "Sol ferrallitique", climate: "Tropical subhumide", water: "700-1200 mm/an" },
    ],
  },
  haricots: {
    name: "Haricots", icon: "🫘", color: "#84CC16",
    varieties: [
      { id: "HAR-001", name: "Niébé TVu 11979", description: "Résistant aux insectes. Grain blanc crème, bonne valeur protéique.", duration: "60-70 jours", soil: "Sol sableux limoneux", climate: "Tropical sec", water: "300-500 mm/cycle" },
      { id: "HAR-002", name: "Pois Bambara Voandzou", description: "Légumineuse africaine très nutritive. Résistant à la sécheresse.", duration: "90-120 jours", soil: "Sol léger, pauvre accepté", climate: "Semi-aride", water: "300-500 mm/cycle" },
      { id: "HAR-003", name: "Haricot Vert Bobis", description: "Gousses tendres et longues. Marché local et export.", duration: "55-65 jours", soil: "Sol limoneux fertile", climate: "Tropical modéré", water: "400-600 mm/cycle" },
      { id: "HAR-004", name: "Soja NACOSOY", description: "Adapté Afrique Ouest. Riche en protéines (35-40%).", duration: "90-100 jours", soil: "Sol argileux bien drainé", climate: "Tropical humide", water: "450-700 mm/cycle" },
      { id: "HAR-005", name: "Haricot Rouge Kidney", description: "Grain rouge foncé, chair crémeuse. Très demandé sur les marchés.", duration: "85-100 jours", soil: "Sol fertile, pH 6-7", climate: "Tropical chaud", water: "400-600 mm/cycle" },
    ],
  },
  oignon: {
    name: "Oignon", icon: "🧅", color: "#F59E0B",
    varieties: [
      { id: "OIG-001", name: "Oignon Violet de Galmi", description: "Variété sahélienne populaire. Bulbe violet, bonne conservation 6 mois.", duration: "90-110 jours", soil: "Sol sableux léger", climate: "Sec et chaud", water: "Irrigation nécessaire" },
      { id: "OIG-002", name: "Oignon Rouge Tropicana", description: "Adapté zones tropicales. Bulbe rouge-brun, saveur prononcée.", duration: "100-120 jours", soil: "Sol limoneux fertile", climate: "Tropical sec", water: "400-600 mm/cycle" },
      { id: "OIG-003", name: "Oignon Blanc de Paris", description: "Bulbe blanc, saveur douce. Consommation fraîche et marché premium.", duration: "80-100 jours", soil: "Sol riche bien drainé", climate: "Tropical tempéré", water: "500-700 mm/cycle" },
      { id: "OIG-004", name: "Oignon Bétakor Local", description: "Variété locale Togo. Bien adapté aux conditions locales.", duration: "95-115 jours", soil: "Sol alluvionnaire", climate: "Tropical humide", water: "Irrigation + pluie" },
    ],
  },
  gombo: {
    name: "Gombo", icon: "🫑", color: "#22C55E",
    varieties: [
      { id: "GOM-001", name: "Gombo Clemson Spineless", description: "Sans épines, facile à récolter. Gousses tendres et longues.", duration: "55-65 jours", soil: "Sol limoneux fertile", climate: "Chaud tropical", water: "400-600 mm/cycle" },
      { id: "GOM-002", name: "Gombo Pusa Sawani", description: "Très productive. Adaptée aux hautes températures.", duration: "50-60 jours", soil: "Sol bien drainé", climate: "Tropical très chaud", water: "350-550 mm/cycle" },
      { id: "GOM-003", name: "Gombo Annie Oakley", description: "Compact, idéal petites parcelles. Gousses droites de qualité.", duration: "55-65 jours", soil: "Sol sableux enrichi", climate: "Tropical humide", water: "400-600 mm/cycle" },
    ],
  },
  aubergine: {
    name: "Aubergine", icon: "🍆", color: "#7C3AED",
    varieties: [
      { id: "AUB-001", name: "Aubergine Violette Longue", description: "Fruit long violet foncé. Très productive, chair tendre.", duration: "70-85 jours", soil: "Sol riche, bien drainé", climate: "Chaud tropical", water: "500-700 mm/cycle" },
      { id: "AUB-002", name: "Aubergine Ronde Blanche", description: "Fruit rond blanc-crème. Saveur douce, peu amère.", duration: "75-90 jours", soil: "Sol limoneux fertile", climate: "Tropical humide", water: "500-650 mm/cycle" },
      { id: "AUB-003", name: "Aubergine Gboma Locale", description: "Aubergine locale Afrique Ouest. Feuilles et fruits comestibles.", duration: "60-75 jours", soil: "Sol variable", climate: "Tropical sec-humide", water: "350-550 mm/cycle" },
      { id: "AUB-004", name: "Aubergine Kalenda F1", description: "Hybride F1, très haut rendement. Résistant aux virus.", duration: "65-80 jours", soil: "Sol fertile pH 5.5-6.8", climate: "Tropical chaud", water: "500-700 mm/cycle" },
    ],
  },
  laitue: {
    name: "Laitue", icon: "🥬", color: "#4ADE80",
    varieties: [
      { id: "LAI-001", name: "Laitue Batavia Blonde", description: "Feuilles croquantes, cœur dense. Tolère la chaleur.", duration: "45-60 jours", soil: "Sol riche, frais", climate: "Tropical doux (altitude)", water: "Irrigation régulière" },
      { id: "LAI-002", name: "Laitue Romaine Verte", description: "Feuilles allongées croquantes. Résistante à la montaison.", duration: "55-70 jours", soil: "Sol limoneux humifère", climate: "Frais à tempéré", water: "400-500 mm/cycle" },
      { id: "LAI-003", name: "Laitue Lollo Rossa", description: "Feuilles frisées rouges décoratives. Valeur marchande élevée.", duration: "45-55 jours", soil: "Sol fertile bien drainé", climate: "Tropical d'altitude", water: "Irrigation fréquente" },
    ],
  },
  carotte: {
    name: "Carotte", icon: "🥕", color: "#EA580C",
    varieties: [
      { id: "CAR-001", name: "Carotte Nantaise Améliorée", description: "Racine cylindrique orange, douce et croquante. Très populaire.", duration: "70-80 jours", soil: "Sol sableux profond, meuble", climate: "Frais tropical (altitude)", water: "400-600 mm/cycle" },
      { id: "CAR-002", name: "Carotte Chantenay Rouge", description: "Racine courte et épaisse. Adaptée aux sols lourds.", duration: "75-85 jours", soil: "Sol argilo-sableux", climate: "Tropical d'altitude", water: "500-650 mm/cycle" },
      { id: "CAR-003", name: "Carotte Touchon", description: "Racine longue et lisse. Excellente qualité gustative.", duration: "70-80 jours", soil: "Sol sableux profond", climate: "Frais à tempéré", water: "Irrigation régulière" },
    ],
  },
  soja: {
    name: "Soja", icon: "🌱", color: "#65A30D",
    varieties: [
      { id: "SOJ-001", name: "Soja TGX 1448-2E", description: "Variété IITA pour Afrique. Haut rendement, résistant aux maladies.", duration: "100-110 jours", soil: "Sol argileux bien drainé", climate: "Tropical humide", water: "500-700 mm/cycle" },
      { id: "SOJ-002", name: "Soja Duiker", description: "Adapté zones humides. Bonne fixation azote, améliore sol.", duration: "95-105 jours", soil: "Sol limoneux fertile", climate: "Tropical subhumide", water: "600-800 mm/cycle" },
      { id: "SOJ-003", name: "Soja Mandarin Ottawa", description: "Précoce, bonne valeur protéique. Utilisé alimentation et industrie.", duration: "85-95 jours", soil: "Sol bien drainé, pH 6-7", climate: "Tropical modéré", water: "450-650 mm/cycle" },
    ],
  },
};

// --- CROP TEMPLATES (12 cultures) ---------------------------------------------
const CROP_TEMPLATES = {
  maïs: { name:"Maïs", icon:"🌽", color:"#F59E0B", harvestRange:[90,120], tasks:[
    {key:"fertilizer1",label:"1er engrais",days:10,icon:"💊",color:"#10B981"},
    {key:"weeding1",label:"1er sarclage",days:15,icon:"🌿",color:"#6366F1"},
    {key:"insecticide",label:"Insecticide",days:20,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:25,icon:"💊",color:"#10B981"},
    {key:"weeding2",label:"2e sarclage",days:30,icon:"🌿",color:"#6366F1"},
    {key:"phyto",label:"Traitement phytosanitaire",days:45,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:105,icon:"🚜",color:"#F59E0B"},
  ]},
  haricots: { name:"Haricots", icon:"🫘", color:"#84CC16", harvestRange:[60,75], tasks:[
    {key:"weeding1",label:"1er sarclage",days:10,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:12,icon:"💊",color:"#10B981"},
    {key:"insecticide",label:"Insecticide",days:18,icon:"🐛",color:"#EF4444"},
    {key:"weeding2",label:"2e sarclage",days:25,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer2",label:"2e engrais",days:30,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:40,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:67,icon:"🚜",color:"#84CC16"},
  ]},
  piment: { name:"Piment", icon:"🌶️", color:"#EF4444", harvestRange:[90,110], tasks:[
    {key:"transplant",label:"Repiquage",days:30,icon:"🌱",color:"#22C55E"},
    {key:"fertilizer1",label:"1er engrais",days:35,icon:"💊",color:"#10B981"},
    {key:"weeding1",label:"Sarclage",days:40,icon:"🌿",color:"#6366F1"},
    {key:"insecticide",label:"Insecticide",days:45,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:55,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:65,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:100,icon:"🚜",color:"#EF4444"},
  ]},
  tomate: { name:"Tomate", icon:"🍅", color:"#F97316", harvestRange:[75,90], tasks:[
    {key:"transplant",label:"Repiquage",days:25,icon:"🌱",color:"#22C55E"},
    {key:"fertilizer1",label:"1er engrais",days:30,icon:"💊",color:"#10B981"},
    {key:"weeding1",label:"Sarclage",days:35,icon:"🌿",color:"#6366F1"},
    {key:"insecticide",label:"Insecticide",days:40,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:50,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:60,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:82,icon:"🚜",color:"#F97316"},
  ]},
  riz: { name:"Riz", icon:"🌾", color:"#D97706", harvestRange:[100,130], tasks:[
    {key:"weeding1",label:"1er sarclage",days:14,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais (Azote)",days:20,icon:"💊",color:"#10B981"},
    {key:"weeding2",label:"2e sarclage",days:28,icon:"🌿",color:"#6366F1"},
    {key:"insecticide",label:"Insecticide",days:35,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:45,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Fongicide",days:60,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:115,icon:"🚜",color:"#D97706"},
  ]},
  manioc: { name:"Manioc", icon:"🍠", color:"#A78BFA", harvestRange:[270,365], tasks:[
    {key:"weeding1",label:"1er sarclage",days:21,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:30,icon:"💊",color:"#10B981"},
    {key:"weeding2",label:"2e sarclage",days:60,icon:"🌿",color:"#6366F1"},
    {key:"insecticide",label:"Insecticide",days:45,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:90,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:120,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:330,icon:"🚜",color:"#A78BFA"},
  ]},
  oignon: { name:"Oignon", icon:"🧅", color:"#F59E0B", harvestRange:[90,120], tasks:[
    {key:"transplant",label:"Repiquage",days:30,icon:"🌱",color:"#22C55E"},
    {key:"weeding1",label:"1er sarclage",days:40,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:45,icon:"💊",color:"#10B981"},
    {key:"insecticide",label:"Insecticide",days:50,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:60,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Fongicide",days:70,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:105,icon:"🚜",color:"#F59E0B"},
  ]},
  gombo: { name:"Gombo", icon:"🫑", color:"#22C55E", harvestRange:[50,65], tasks:[
    {key:"weeding1",label:"1er sarclage",days:10,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:14,icon:"💊",color:"#10B981"},
    {key:"insecticide",label:"Insecticide",days:20,icon:"🐛",color:"#EF4444"},
    {key:"weeding2",label:"2e sarclage",days:25,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer2",label:"2e engrais",days:30,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:40,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:58,icon:"🚜",color:"#22C55E"},
  ]},
  aubergine: { name:"Aubergine", icon:"🍆", color:"#7C3AED", harvestRange:[65,90], tasks:[
    {key:"transplant",label:"Repiquage",days:28,icon:"🌱",color:"#22C55E"},
    {key:"weeding1",label:"Sarclage",days:35,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:38,icon:"💊",color:"#10B981"},
    {key:"insecticide",label:"Insecticide",days:45,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:55,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:62,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:75,icon:"🚜",color:"#7C3AED"},
  ]},
  laitue: { name:"Laitue", icon:"🥬", color:"#4ADE80", harvestRange:[45,70], tasks:[
    {key:"transplant",label:"Repiquage",days:15,icon:"🌱",color:"#22C55E"},
    {key:"weeding1",label:"Sarclage",days:20,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:22,icon:"💊",color:"#10B981"},
    {key:"irrigation",label:"Irrigation renforcée",days:28,icon:"💧",color:"#2563EB"},
    {key:"fertilizer2",label:"2e engrais",days:32,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:38,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:55,icon:"🚜",color:"#4ADE80"},
  ]},
  carotte: { name:"Carotte", icon:"🥕", color:"#EA580C", harvestRange:[70,85], tasks:[
    {key:"weeding1",label:"1er sarclage",days:14,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"1er engrais",days:18,icon:"💊",color:"#10B981"},
    {key:"weeding2",label:"Eclaircissage",days:25,icon:"🌿",color:"#6366F1"},
    {key:"insecticide",label:"Insecticide",days:30,icon:"🐛",color:"#EF4444"},
    {key:"fertilizer2",label:"2e engrais",days:40,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Traitement phytosanitaire",days:52,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:77,icon:"🚜",color:"#EA580C"},
  ]},
  soja: { name:"Soja", icon:"🌱", color:"#65A30D", harvestRange:[85,110], tasks:[
    {key:"weeding1",label:"1er sarclage",days:14,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer1",label:"Inoculation + engrais",days:10,icon:"💊",color:"#10B981"},
    {key:"insecticide",label:"Insecticide",days:25,icon:"🐛",color:"#EF4444"},
    {key:"weeding2",label:"2e sarclage",days:30,icon:"🌿",color:"#6366F1"},
    {key:"fertilizer2",label:"2e engrais",days:40,icon:"💊",color:"#10B981"},
    {key:"phyto",label:"Fongicide",days:55,icon:"🧪",color:"#8B5CF6"},
    {key:"harvest",label:"Récolte estimée",days:100,icon:"🚜",color:"#65A30D"},
  ]},
};


// --- DONNÉES DE RENDEMENT PAR CULTURE (kg / are) --------------------------------
// Source : références agronomiques Afrique de l'Ouest
// min = rendement faible (conditions difficiles), max = rendement optimal
const YIELD_DATA = {
  "maïs":     { min:30,  max:80,  default:50,  unit:"kg", tip:"Rendement moyen ~50 kg/are en conditions correctes" },
  "haricots": { min:8,   max:20,  default:12,  unit:"kg", tip:"Niébé très performant en zones sèches" },
  "piment":   { min:15,  max:40,  default:25,  unit:"kg", tip:"Rendement variable selon variété et irrigation" },
  "tomate":   { min:80,  max:250, default:150, unit:"kg", tip:"Tomate très productive avec bonne irrigation" },
  "riz":      { min:25,  max:70,  default:45,  unit:"kg", tip:"Riz irrigué plus productif que pluvial" },
  "manioc":   { min:150, max:400, default:250, unit:"kg", tip:"Culture robuste, excellent rendement en tubercules" },
  "oignon":   { min:50,  max:150, default:90,  unit:"kg", tip:"Très rentable en saison sèche avec irrigation" },
  "gombo":    { min:20,  max:60,  default:35,  unit:"kg", tip:"Production étalée sur plusieurs semaines" },
  "aubergine":{ min:40,  max:120, default:70,  unit:"kg", tip:"Bonne productivité en climat chaud" },
  "laitue":   { min:20,  max:60,  default:35,  unit:"kg", tip:"Cycle court, plusieurs récoltes possibles" },
  "carotte":  { min:30,  max:90,  default:55,  unit:"kg", tip:"Sol meuble indispensable pour un bon rendement" },
  "soja":     { min:10,  max:30,  default:18,  unit:"kg", tip:"Améliore la fertilité du sol en plus de la récolte" },
};

// --- WMO -----------------------------------------------------------------------
const WMO = {0:{label:"Ciel dégagé",icon:"☀️"},1:{label:"Peu nuageux",icon:"🌤️"},2:{label:"Partiellement nuageux",icon:"⛅"},3:{label:"Couvert",icon:"☁️"},45:{label:"Brouillard",icon:"🌫️"},51:{label:"Bruine légère",icon:"🌦️"},61:{label:"Pluie légère",icon:"🌧️"},63:{label:"Pluie modérée",icon:"🌧️"},65:{label:"Pluie forte",icon:"🌧️"},80:{label:"Averses",icon:"🌦️"},81:{label:"Averses modérées",icon:"🌧️"},95:{label:"Orage",icon:"⛈️"}};
const getWmo = (code) => WMO[code] || {label:"Variable",icon:"🌡️"};

// --- HELPERS -------------------------------------------------------------------
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x.toISOString().split("T")[0];};
const formatDate=(d)=>new Date(d+"T00:00:00").toLocaleDateString("fr-FR",{day:"2-digit",month:"short",year:"numeric"});
const formatDateShort=(d)=>new Date(d+"T00:00:00").toLocaleDateString("fr-FR",{day:"2-digit",month:"short"});
const daysDiff=(d)=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(d+"T00:00:00")-t)/86400000);};
const generateTasks=(crop,sow)=>(CROP_TEMPLATES[crop]||CROP_TEMPLATES.maïs).tasks.map(t=>({...t,date:addDays(sow,t.days),done:false}));
const uid=()=>Math.random().toString(36).slice(2,10);
// In-memory storage (localStorage not available in Claude artifacts)
let _cropsStore = [];
let _settingsStore = {};
let _userNameStore = "";
const loadCrops=()=>_cropsStore;
const saveCrops=(c)=>{_cropsStore=[...c];};
const loadSettings=()=>({..._settingsStore});
const saveSettings=(s)=>{_settingsStore={...s};};

// --- ICONS ---------------------------------------------------------------------
const Icon=({name,size=22,color="currentColor"})=>{
  const I={
    home:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    calendar:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>,
    cloud:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>,
    chart:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
    settings:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>,
    plus:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
    back:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"/></svg>,
    check:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
    trash:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
    search:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
    leaf:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 8C8 10 5.9 16.17 3.82 19.07c-.81 1.08-.22 2.57 1.11 2.65A20.4 20.4 0 0 0 21 14c.71-2.39.94-4.94-4-6z"/></svg>,
    harvest:<svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 1 0 10 10"/><path d="M12 6v6l4 2"/><path d="M18 2v6"/><path d="M21 5l-3 3"/></svg>,
  };
  return I[name]||null;
};

const Badge=({diff})=>{
  if(diff<0)return<span style={{background:"#FEE2E2",color:"#DC2626",padding:"2px 10px",borderRadius:99,fontSize:12,fontWeight:700}}>Passé</span>;
  if(diff===0)return<span style={{background:"#FEF9C3",color:"#B45309",padding:"2px 10px",borderRadius:99,fontSize:12,fontWeight:700}}>Aujourd'hui</span>;
  if(diff<=3)return<span style={{background:"#FEF3C7",color:"#D97706",padding:"2px 10px",borderRadius:99,fontSize:12,fontWeight:700}}>Dans {diff}j</span>;
  if(diff<=7)return<span style={{background:"#DBEAFE",color:"#2563EB",padding:"2px 10px",borderRadius:99,fontSize:12,fontWeight:700}}>Dans {diff}j</span>;
  return<span style={{background:"#F0FDF4",color:"#16A34A",padding:"2px 10px",borderRadius:99,fontSize:12,fontWeight:700}}>Dans {diff}j</span>;
};

// --- TOGGLE SWITCH -------------------------------------------------------------
const Toggle=({value,onChange})=>(
  <div onClick={()=>onChange(!value)} style={{width:51,height:31,borderRadius:99,background:value?"#16A34A":"#D1D5DB",cursor:"pointer",position:"relative",transition:"background 0.2s",flexShrink:0}}>
    <div style={{position:"absolute",top:2,left:value?22:2,width:27,height:27,borderRadius:99,background:"#fff",transition:"left 0.2s",boxShadow:"0 1px 4px rgba(0,0,0,0.2)"}}/>
  </div>
);

// -------------------------------------------------------------------------------
// MÉTÉO SCREEN (full page)
// -------------------------------------------------------------------------------
const MeteoScreen=()=>{
  const [weather,setWeather]=useState(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState(null);
  const [city,setCity]=useState("Lomé, Togo");

  useEffect(()=>{
    const fetch_=async(lat,lon,cityName)=>{
      setCity(cityName);
      try{
        const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weathercode&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Africa%2FLome&forecast_days=7`;
        const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,tools:[{type:"web_search_20250305",name:"web_search"}],system:"Fetch the given URL using web_search and return ONLY the raw JSON response. No explanation.",messages:[{role:"user",content:`Fetch and return only the raw JSON from: ${url}`}]})});
        const d=await r.json();
        const txt=(d.content||[]).map(b=>b.type==="text"?b.text:"").join("");
        const m=txt.match(/\{[^{}]*"current"[^]*\}/);
        if(!m)throw new Error("no json");
        const wd=JSON.parse(m[0]);
        if(!wd.current)throw new Error("no current");
        setWeather(wd);
      }catch(e){setError("Météo indisponible");}
      finally{setLoading(false);}
    };
    if(navigator.geolocation){
      navigator.geolocation.getCurrentPosition(
        p=>fetch_(p.coords.latitude,p.coords.longitude,"Ma position"),
        ()=>fetch_(6.1375,1.2123,"Lomé, Togo"),{timeout:6000}
      );
    }else fetch_(6.1375,1.2123,"Lomé, Togo");
  },[]);

  const getAdvice=(code,temp)=>{
    if(code>=95)return{text:"⚡ Orage prévu - évitez les travaux en champ",color:"#FCA5A5",bg:"#FEF2F2"};
    if(code>=61)return{text:"🌧️ Pluies - bon moment pour économiser l'eau d'irrigation",color:"#2563EB",bg:"#EFF6FF"};
    if(temp>35)return{text:"🥵 Chaleur forte - arrosez tôt le matin ou en soirée",color:"#D97706",bg:"#FFFBEB"};
    if(temp<15)return{text:"🥶 Températures basses - risque de stress thermique",color:"#7C3AED",bg:"#F5F3FF"};
    if(code<=2)return{text:"☀️ Beau temps - idéal pour traitements et sarclage",color:"#16A34A",bg:"#F0FDF4"};
    return{text:"🌤️ Conditions agricoles correctes aujourd'hui",color:"#374151",bg:"#F9FAFB"};
  };

  const dayLabel=(d)=>new Date(d+"T00:00:00").toLocaleDateString("fr-FR",{weekday:"short",day:"numeric"});

  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#0369A1,#0EA5E9)",padding:"52px 20px 28px",borderRadius:"0 0 28px 28px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:"0 0 4px",fontFamily:"'Nunito',sans-serif"}}>⛅ Météo</h1>
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:0,fontFamily:"'Nunito',sans-serif"}}>📍 {city}</p>
        {loading&&<div style={{marginTop:20,color:"rgba(255,255,255,0.8)",fontFamily:"'Nunito',sans-serif",fontSize:14}}>🌀 Chargement…</div>}
        {!loading&&!error&&weather&&(
          <div style={{marginTop:20,display:"flex",alignItems:"flex-end",justifyContent:"space-between"}}>
            <div>
              <div style={{color:"#fff",fontSize:64,fontWeight:900,fontFamily:"'Nunito',sans-serif",lineHeight:1}}>{Math.round(weather.current.temperature_2m)}°</div>
              <div style={{color:"rgba(255,255,255,0.85)",fontSize:18,fontFamily:"'Nunito',sans-serif",marginTop:4}}>{getWmo(weather.current.weathercode).label}</div>
            </div>
            <div style={{fontSize:80,lineHeight:1}}>{getWmo(weather.current.weathercode).icon}</div>
          </div>
        )}
        {!loading&&error&&<div style={{marginTop:16,color:"#FCA5A5",fontFamily:"'Nunito',sans-serif"}}>⚠️ {error}</div>}
      </div>

      {!loading&&weather&&(
        <div style={{padding:"16px"}}>
          {/* Details */}
          <div style={{display:"flex",gap:10,marginBottom:16}}>
            {[{icon:"💧",val:`${weather.current.relative_humidity_2m}%`,label:"Humidité"},{icon:"💨",val:`${Math.round(weather.current.wind_speed_10m)} km/h`,label:"Vent"},{icon:"🌧️",val:`${weather.current.precipitation}mm`,label:"Précip."}].map(p=>(
              <div key={p.label} style={{flex:1,background:"#fff",borderRadius:16,padding:"14px 10px",textAlign:"center",boxShadow:"0 2px 10px rgba(0,0,0,0.06)"}}>
                <div style={{fontSize:22}}>{p.icon}</div>
                <div style={{fontWeight:800,fontSize:16,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{p.val}</div>
                <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>{p.label}</div>
              </div>
            ))}
          </div>

          {/* Conseil agricole */}
          {(()=>{const a=getAdvice(weather.current.weathercode,weather.current.temperature_2m);return(
            <div style={{background:a.bg,borderRadius:16,padding:"14px 16px",marginBottom:16,border:`1px solid ${a.color}30`}}>
              <div style={{fontSize:13,fontWeight:800,color:"#374151",fontFamily:"'Nunito',sans-serif",marginBottom:4}}>💡 Conseil agricole</div>
              <div style={{fontSize:14,fontWeight:600,color:a.color,fontFamily:"'Nunito',sans-serif"}}>{a.text}</div>
            </div>
          );})()}

          {/* 7-day forecast */}
          <h2 style={{fontSize:16,fontWeight:800,color:"#1C2B1E",margin:"0 0 10px",fontFamily:"'Nunito',sans-serif"}}>📅 Prévisions 7 jours</h2>
          <div style={{background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 2px 14px rgba(0,0,0,0.06)"}}>
            {weather.daily.time.map((date,i)=>(
              <div key={date} style={{display:"flex",alignItems:"center",padding:"12px 16px",borderBottom:i<6?"1px solid #F3F4F6":"none"}}>
                <div style={{width:80,fontSize:13,fontWeight:700,color:"#374151",fontFamily:"'Nunito',sans-serif"}}>{i===0?"Auj.":dayLabel(date)}</div>
                <div style={{fontSize:22,marginRight:10}}>{getWmo(weather.daily.weathercode[i]).icon}</div>
                <div style={{flex:1,fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>{getWmo(weather.daily.weathercode[i]).label}</div>
                <div style={{fontSize:13,fontWeight:800,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{Math.round(weather.daily.temperature_2m_max[i])}°<span style={{color:"#9CA3AF",fontWeight:500}}> / {Math.round(weather.daily.temperature_2m_min[i])}°</span></div>
                {weather.daily.precipitation_sum[i]>0&&<div style={{marginLeft:8,fontSize:11,color:"#2563EB",fontFamily:"'Nunito',sans-serif",width:36,textAlign:"right"}}>{weather.daily.precipitation_sum[i].toFixed(1)}mm</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// -------------------------------------------------------------------------------
// STATS SCREEN
// -------------------------------------------------------------------------------
const StatsScreen=({crops})=>{
  const total=crops.length;
  const totalTasks=crops.reduce((s,c)=>s+c.tasks.length,0);
  const doneTasks=crops.reduce((s,c)=>s+c.tasks.filter(t=>t.done).length,0);
  const totalArea=crops.reduce((s,c)=>s+(parseFloat(c.surface)||0),0);
  const overdue=crops.flatMap(c=>c.tasks.filter(t=>!t.done&&daysDiff(t.date)<0)).length;
  const upcoming7=crops.flatMap(c=>c.tasks.filter(t=>!t.done&&daysDiff(t.date)>=0&&daysDiff(t.date)<=7)).length;
  const pct=totalTasks>0?Math.round((doneTasks/totalTasks)*100):0;

  const typeCount={};
  crops.forEach(c=>{typeCount[c.type]=(typeCount[c.type]||0)+1;});

  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#7C3AED,#8B5CF6)",padding:"52px 20px 28px",borderRadius:"0 0 28px 28px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:"0 0 4px",fontFamily:"'Nunito',sans-serif"}}>📊 Statistiques</h1>
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:0,fontFamily:"'Nunito',sans-serif"}}>Vue globale de vos cultures</p>
      </div>

      <div style={{padding:"16px"}}>
        {/* KPI cards */}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16}}>
          {[
            {icon:"🌱",label:"Cultures actives",val:total,color:"#16A34A",bg:"#F0FDF4"},
            {icon:"🗺️",label:"Surface totale",val:`${totalArea.toFixed(1)} ares`,color:"#2563EB",bg:"#EFF6FF"},
            {icon:"⚠️",label:"Tâches en retard",val:overdue,color:"#DC2626",bg:"#FEF2F2"},
            {icon:"📅",label:"Cette semaine",val:upcoming7,color:"#D97706",bg:"#FFFBEB"},
          ].map(k=>(
            <div key={k.label} style={{background:k.bg,borderRadius:18,padding:"16px",border:`1px solid ${k.color}20`}}>
              <div style={{fontSize:28}}>{k.icon}</div>
              <div style={{fontSize:26,fontWeight:900,color:k.color,fontFamily:"'Nunito',sans-serif"}}>{k.val}</div>
              <div style={{fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>{k.label}</div>
            </div>
          ))}
        </div>

        {/* Progress global */}
        <div style={{background:"#fff",borderRadius:18,padding:"16px",marginBottom:12,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
            <div style={{fontWeight:800,fontSize:15,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>Avancement global</div>
            <div style={{fontWeight:900,fontSize:20,color:"#16A34A",fontFamily:"'Nunito',sans-serif"}}>{pct}%</div>
          </div>
          <div style={{background:"#F3F4F6",borderRadius:99,height:12,overflow:"hidden"}}>
            <div style={{height:"100%",borderRadius:99,background:"linear-gradient(90deg,#16A34A,#22C55E)",width:`${pct}%`,transition:"width 0.5s"}}/>
          </div>
          <div style={{fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif",marginTop:6}}>{doneTasks} / {totalTasks} tâches complétées</div>
        </div>

        {/* Par culture */}
        {crops.length>0&&(
          <>
            <h2 style={{fontSize:16,fontWeight:800,color:"#1C2B1E",margin:"16px 0 10px",fontFamily:"'Nunito',sans-serif"}}>🌾 Par culture</h2>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {crops.map(c=>{
                const done=c.tasks.filter(t=>t.done).length;
                const p=Math.round((done/c.tasks.length)*100);
                const col=CROP_TEMPLATES[c.type]?.color||"#16A34A";
                return(
                  <div key={c.id} style={{background:"#fff",borderRadius:16,padding:"14px 16px",boxShadow:"0 1px 8px rgba(0,0,0,0.05)"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                      <span style={{fontSize:24}}>{CROP_TEMPLATES[c.type]?.icon||"🌱"}</span>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:700,fontSize:14,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{c.name}</div>
                        <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>{c.surface?`${c.surface} are${parseFloat(c.surface)>1?"s":""} (${(parseFloat(c.surface)*100).toLocaleString("fr-FR")} m²) · `:""}{done}/{c.tasks.length} tâches</div>
                      </div>
                      <div style={{fontWeight:800,fontSize:16,color:col,fontFamily:"'Nunito',sans-serif"}}>{p}%</div>
                    </div>
                    <div style={{background:"#F3F4F6",borderRadius:99,height:6,overflow:"hidden"}}>
                      <div style={{height:"100%",borderRadius:99,background:col,width:`${p}%`,transition:"width 0.4s"}}/>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        {crops.length===0&&(
          <div style={{textAlign:"center",padding:"40px 20px"}}>
            <div style={{fontSize:56}}>📊</div>
            <p style={{color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>Aucune donnée disponible.<br/>Ajoutez des cultures pour voir vos stats !</p>
          </div>
        )}
      </div>
    </div>
  );
};

// -------------------------------------------------------------------------------
// RÉGLAGES SCREEN
// -------------------------------------------------------------------------------
const SettingRow=({label,right})=>(
  <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"15px 0",borderBottom:"1px solid #F3F4F6"}}>
    <span style={{fontSize:15,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{label}</span>
    {right}
  </div>
);

const Section=({title,children})=>(
  <div style={{background:"#fff",borderRadius:18,padding:"0 16px",marginBottom:16,boxShadow:"0 2px 10px rgba(0,0,0,0.05)"}}>
    <div style={{padding:"14px 0 8px",fontSize:12,fontWeight:800,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:1}}>{title}</div>
    {children}
  </div>
);

const ReglagesScreen=({onClearData,crops=[]})=>{
  const [settings,setSettings]=useState(()=>({notifSameDay:true,notif1Day:true,notif3Days:true,...loadSettings()}));
  const [confirmClear,setConfirmClear]=useState(false);

  const update=(key,val)=>{
    const s={...settings,[key]:val};
    setSettings(s);saveSettings(s);
  };

  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#1F2937,#374151)",padding:"52px 20px 24px",borderRadius:"0 0 28px 28px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:0,fontFamily:"'Nunito',sans-serif"}}>⚙️ Réglages</h1>
        <p style={{color:"rgba(255,255,255,0.6)",fontSize:13,margin:"4px 0 0",fontFamily:"'Nunito',sans-serif"}}>Paramètres de l'application</p>
      </div>

      <div style={{padding:"16px"}}>
        <Section title="Notifications">
          <SettingRow label="Le jour même" right={<Toggle value={settings.notifSameDay} onChange={v=>update("notifSameDay",v)}/>}/>
          <SettingRow label="1 jour avant" right={<Toggle value={settings.notif1Day} onChange={v=>update("notif1Day",v)}/>}/>
          <SettingRow label="3 jours avant" right={<Toggle value={settings.notif3Days} onChange={v=>update("notif3Days",v)}/>}/>
        </Section>

        <Section title="Application">
          <SettingRow label="Langue" right={<span style={{fontSize:14,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>Français 🇫🇷</span>}/>
          <SettingRow label="Mode hors-ligne" right={<span style={{fontSize:14,color:"#16A34A",fontFamily:"'Nunito',sans-serif"}}>Activé ✓</span>}/>
          <SettingRow label="Version" right={<span style={{fontSize:14,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>1.0.0</span>}/>
        </Section>

        <Section title="Base de données">
          <SettingRow label="Cultures enregistrées" right={<span style={{fontSize:14,color:"#374151",fontFamily:"'Nunito',sans-serif"}}>{crops.length} culture(s)</span>}/>
          <SettingRow label="Variétés disponibles" right={<span style={{fontSize:14,color:"#374151",fontFamily:"'Nunito',sans-serif"}}>{Object.values(VARIETY_DB).reduce((s,c)=>s+c.varieties.length,0)} variétés</span>}/>
          <SettingRow label="Unité de surface" right={<span style={{fontSize:14,color:"#16A34A",fontFamily:"'Nunito',sans-serif",fontWeight:700}}>Are (1 a = 100 m²)</span>}/>
        </Section>

        {!confirmClear?(
          <button onClick={()=>setConfirmClear(true)}
            style={{width:"100%",padding:"16px",borderRadius:18,border:"2px solid #FCA5A5",background:"#FEF2F2",color:"#DC2626",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif",display:"flex",alignItems:"center",justifyContent:"center",gap:10}}>
            🗑️ Effacer toutes les données
          </button>
        ):(
          <div style={{display:"flex",gap:10}}>
            <button onClick={()=>setConfirmClear(false)} style={{flex:1,padding:"14px",borderRadius:18,border:"2px solid #E5E7EB",background:"#F9FAFB",color:"#374151",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Annuler</button>
            <button onClick={()=>{onClearData();setConfirmClear(false);}} style={{flex:1,padding:"14px",borderRadius:18,border:"none",background:"#DC2626",color:"#fff",fontSize:15,fontWeight:700,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>Confirmer</button>
          </div>
        )}

        <div style={{textAlign:"center",marginTop:24,color:"#D1D5DB",fontSize:12,fontFamily:"'Nunito',sans-serif"}}>
          AgriPlan v1.0.0 · Fait pour les agriculteurs du Togo 🇹🇬
        </div>
      </div>
    </div>
  );
};

// --- USER NAME HELPERS ---------------------------------------------------------
const loadUserName=()=>_userNameStore;
const saveUserName=(n)=>{_userNameStore=n;};

// -------------------------------------------------------------------------------
// CULTURES SCREEN (catalogue complet 12 cultures / 47 variétés)
// -------------------------------------------------------------------------------
const CulturesScreen=()=>{
  const [selected,setSelected]=useState(null);
  const [search,setSearch]=useState("");

  const allCultures=Object.entries(VARIETY_DB).map(([key,data])=>({
    key,
    ...data,
    tmpl:CROP_TEMPLATES[key]||null,
    varCount:data.varieties.length,
  }));

  const filtered=search.trim()===""?allCultures:allCultures.filter(c=>
    c.name.toLowerCase().includes(search.toLowerCase())||
    c.varieties.some(v=>v.name.toLowerCase().includes(search.toLowerCase()))
  );

  if(selected){
    const c=allCultures.find(x=>x.key===selected);
    const tmpl=CROP_TEMPLATES[selected];
    return(
      <div style={{padding:"0 0 100px"}}>
        <div style={{background:`linear-gradient(135deg,${c.color}DD,${c.color})`,padding:"52px 20px 24px",borderRadius:"0 0 28px 28px"}}>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <button onClick={()=>setSelected(null)} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:12,padding:8,cursor:"pointer",display:"flex"}}><Icon name="back" size={22} color="#fff"/></button>
            <div>
              <div style={{fontSize:36}}>{c.icon}</div>
              <h1 style={{color:"#fff",fontSize:22,fontWeight:800,margin:0,fontFamily:"'Nunito',sans-serif"}}>{c.name}</h1>
            </div>
          </div>
          <div style={{display:"flex",gap:10}}>
            <div style={{background:"rgba(255,255,255,0.2)",borderRadius:12,padding:"8px 14px",textAlign:"center"}}>
              <div style={{color:"#fff",fontWeight:800,fontSize:18,fontFamily:"'Nunito',sans-serif"}}>{c.varCount}</div>
              <div style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontFamily:"'Nunito',sans-serif"}}>variétés</div>
            </div>
            {tmpl&&<div style={{background:"rgba(255,255,255,0.2)",borderRadius:12,padding:"8px 14px",textAlign:"center"}}>
              <div style={{color:"#fff",fontWeight:800,fontSize:18,fontFamily:"'Nunito',sans-serif"}}>{tmpl.tasks.length}</div>
              <div style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontFamily:"'Nunito',sans-serif"}}>étapes</div>
            </div>}
            {tmpl&&<div style={{background:"rgba(255,255,255,0.2)",borderRadius:12,padding:"8px 14px",textAlign:"center"}}>
              <div style={{color:"#fff",fontWeight:800,fontSize:14,fontFamily:"'Nunito',sans-serif"}}>{tmpl.harvestRange[0]}–{tmpl.harvestRange[1]}j</div>
              <div style={{color:"rgba(255,255,255,0.8)",fontSize:11,fontFamily:"'Nunito',sans-serif"}}>récolte</div>
            </div>}
          </div>
        </div>
        <div style={{padding:"16px"}}>
          {/* Planning automatique */}
          {tmpl&&(
            <div style={{background:"#fff",borderRadius:18,padding:"16px",marginBottom:16,boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
              <div style={{fontWeight:800,fontSize:15,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif",marginBottom:12}}>📋 Planning automatique</div>
              {tmpl.tasks.map((t,i)=>(
                <div key={i} style={{display:"flex",alignItems:"center",gap:12,padding:"8px 0",borderBottom:i<tmpl.tasks.length-1?"1px solid #F3F4F6":"none"}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:t.color+"20",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0}}>
                    <span style={{fontSize:16}}>{t.icon}</span>
                  </div>
                  <div style={{flex:1}}>
                    <div style={{fontWeight:700,fontSize:13,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{t.label}</div>
                    <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>Jour +{t.days} après semis</div>
                  </div>
                  <div style={{background:t.color+"15",borderRadius:99,padding:"3px 10px"}}>
                    <span style={{fontSize:11,fontWeight:700,color:t.color,fontFamily:"'Nunito',sans-serif"}}>J+{t.days}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
          {/* Variétés */}
          <div style={{fontWeight:800,fontSize:15,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif",marginBottom:10}}>🌱 Les {c.varCount} variétés</div>
          <div style={{display:"flex",flexDirection:"column",gap:10}}>
            {c.varieties.map(v=>(
              <div key={v.id} style={{background:"#fff",borderRadius:16,padding:"14px 16px",boxShadow:"0 2px 10px rgba(0,0,0,0.06)",borderLeft:`4px solid ${c.color}`}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                  <div style={{fontWeight:700,fontSize:14,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif",flex:1,paddingRight:8}}>{v.name}</div>
                  <span style={{background:c.color+"15",color:c.color,padding:"2px 8px",borderRadius:99,fontSize:11,fontWeight:800,fontFamily:"'Nunito',sans-serif",flexShrink:0}}>{v.id}</span>
                </div>
                <div style={{fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif",lineHeight:1.5,marginBottom:8}}>{v.description}</div>
                <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
                  {[["⏱️",v.duration],["☀️",v.climate],["💧",v.water],["🌍",v.soil]].map(([e,val])=>(
                    <span key={e} style={{background:"#F8FAF8",borderRadius:8,padding:"4px 8px",fontSize:11,color:"#374151",fontFamily:"'Nunito',sans-serif"}}>{e} {val}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#166534,#15803D)",padding:"52px 20px 24px",borderRadius:"0 0 28px 28px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:"0 0 4px",fontFamily:"'Nunito',sans-serif"}}>🌾 Cultures</h1>
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:"0 0 16px",fontFamily:"'Nunito',sans-serif"}}>
          {Object.keys(VARIETY_DB).length} cultures · {Object.values(VARIETY_DB).reduce((s,c)=>s+c.varieties.length,0)} variétés
        </p>
        <div style={{background:"rgba(255,255,255,0.15)",borderRadius:14,padding:"10px 14px",display:"flex",alignItems:"center",gap:8}}>
          <Icon name="search" size={18} color="rgba(255,255,255,0.7)"/>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Rechercher une culture ou variété…"
            style={{background:"none",border:"none",outline:"none",color:"#fff",fontSize:14,fontFamily:"'Nunito',sans-serif",flex:1,"::placeholder":{color:"rgba(255,255,255,0.5)"}}}/>
        </div>
      </div>
      <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:10}}>
        {filtered.map(c=>(
          <div key={c.key} onClick={()=>setSelected(c.key)} style={{background:"#fff",borderRadius:18,padding:"14px 16px",cursor:"pointer",boxShadow:"0 2px 12px rgba(0,0,0,0.06)",display:"flex",alignItems:"center",gap:14,borderLeft:`5px solid ${c.color}`}}>
            <div style={{fontSize:38,lineHeight:1}}>{c.icon}</div>
            <div style={{flex:1}}>
              <div style={{fontWeight:800,fontSize:16,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{c.name}</div>
              <div style={{fontSize:12,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",marginTop:2}}>
                {c.varCount} variété{c.varCount>1?"s":""} · {c.tmpl?`Récolte ${c.tmpl.harvestRange[0]}–${c.tmpl.harvestRange[1]}j`:"Voir détails"}
              </div>
              <div style={{display:"flex",gap:4,marginTop:6,flexWrap:"wrap"}}>
                {c.varieties.slice(0,3).map(v=>(
                  <span key={v.id} style={{background:c.color+"15",color:c.color,padding:"2px 7px",borderRadius:99,fontSize:10,fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>{v.id}</span>
                ))}
                {c.varCount>3&&<span style={{background:"#F3F4F6",color:"#6B7280",padding:"2px 7px",borderRadius:99,fontSize:10,fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>+{c.varCount-3}</span>}
              </div>
            </div>
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#D1D5DB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
          </div>
        ))}
        {filtered.length===0&&(
          <div style={{textAlign:"center",padding:"40px 20px"}}>
            <div style={{fontSize:48}}>🔍</div>
            <p style={{color:"#6B7280",fontFamily:"'Nunito',sans-serif",marginTop:8}}>Aucun résultat pour « {search} »</p>
          </div>
        )}
      </div>
    </div>
  );
};

// -------------------------------------------------------------------------------
// HOME SCREEN
// -------------------------------------------------------------------------------
const WeatherMini=()=>{
  const [w,setW]=useState(null);
  useEffect(()=>{
    const go=async(lat,lon)=>{
      try{
        const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weathercode&timezone=Africa%2FLome`;
        const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:500,tools:[{type:"web_search_20250305",name:"web_search"}],system:"Fetch URL with web_search, return ONLY raw JSON.",messages:[{role:"user",content:`Return only raw JSON from: ${url}`}]})});
        const d=await r.json();
        const txt=(d.content||[]).map(b=>b.type==="text"?b.text:"").join("");
        const m=txt.match(/\{[^{}]*"current"[^]*\}/);
        if(m){const wd=JSON.parse(m[0]);setW(wd.current);}
      }catch(e){}
    };
    if(navigator.geolocation)navigator.geolocation.getCurrentPosition(p=>go(p.coords.latitude,p.coords.longitude),()=>go(6.1375,1.2123),{timeout:6000});
    else go(6.1375,1.2123);
  },[]);
  if(!w)return null;
  return(
    <div style={{display:"flex",alignItems:"center",gap:8,background:"rgba(255,255,255,0.15)",borderRadius:12,padding:"8px 12px"}}>
      <span style={{fontSize:22}}>{getWmo(w.weathercode).icon}</span>
      <span style={{color:"#fff",fontSize:16,fontWeight:800,fontFamily:"'Nunito',sans-serif"}}>{Math.round(w.temperature_2m)}°C</span>
      <span style={{color:"rgba(255,255,255,0.75)",fontSize:12,fontFamily:"'Nunito',sans-serif"}}>Lomé</span>
    </div>
  );
};

const HomeScreen=({crops,onNewCrop,onSelectCrop})=>{
  const [userName,setUserName]=useState(()=>loadUserName());
  const [editingName,setEditingName]=useState(false);
  const [nameInput,setNameInput]=useState("");

  const handleEditName=()=>{setNameInput(userName);setEditingName(true);};
  const handleSaveName=()=>{
    const n=nameInput.trim();
    setUserName(n);saveUserName(n);setEditingName(false);
  };

  const upcoming=crops.flatMap(c=>c.tasks.filter(t=>!t.done).map(t=>({...t,cropName:c.name,cropIcon:CROP_TEMPLATES[c.type]?.icon||"🌱",cropId:c.id}))).filter(t=>{const d=daysDiff(t.date);return d>=0&&d<=14;}).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,6);
  const todayTasks=upcoming.filter(t=>daysDiff(t.date)===0);
  const totalArea=crops.reduce((s,c)=>s+(parseFloat(c.surface)||0),0);
  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#166534 0%,#15803D 60%,#16A34A 100%)",padding:"52px 20px 28px",borderRadius:"0 0 28px 28px"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:8}}>
          <div style={{flex:1}}>
            {editingName?(
              <div style={{display:"flex",alignItems:"center",gap:8,marginBottom:4}}>
                <input autoFocus value={nameInput} onChange={e=>setNameInput(e.target.value)}
                  onKeyDown={e=>{if(e.key==="Enter")handleSaveName();if(e.key==="Escape")setEditingName(false);}}
                  placeholder="Votre prénom…"
                  style={{background:"rgba(255,255,255,0.2)",border:"2px solid rgba(255,255,255,0.5)",borderRadius:10,padding:"6px 12px",color:"#fff",fontSize:15,fontFamily:"'Nunito',sans-serif",outline:"none",width:140}}/>
                <button onClick={handleSaveName} style={{background:"rgba(255,255,255,0.25)",border:"none",borderRadius:8,padding:"6px 12px",color:"#fff",fontWeight:800,fontSize:13,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>OK</button>
                <button onClick={()=>setEditingName(false)} style={{background:"none",border:"none",color:"rgba(255,255,255,0.6)",fontSize:20,cursor:"pointer",lineHeight:1}}>×</button>
              </div>
            ):(
              <div style={{display:"flex",alignItems:"center",gap:6,cursor:"pointer"}} onClick={handleEditName}>
                <p style={{color:"#BBF7D0",fontSize:13,margin:"0 0 2px",fontFamily:"'Nunito',sans-serif"}}>
                  Bonjour, {userName||"Agriculteur"} 👋
                </p>
                <span style={{fontSize:11,background:"rgba(255,255,255,0.2)",borderRadius:6,padding:"1px 6px",color:"rgba(255,255,255,0.7)",fontFamily:"'Nunito',sans-serif"}}>✏️</span>
              </div>
            )}
            <h1 style={{color:"#fff",fontSize:26,fontWeight:800,margin:0,fontFamily:"'Nunito',sans-serif",letterSpacing:-0.5}}>AgriPlan</h1>
          </div>
          <WeatherMini/>
        </div>
        <div style={{display:"flex",gap:12,marginTop:16}}>
          {[{label:"Cultures",value:crops.length,icon:"🌱"},{label:"Aujourd'hui",value:todayTasks.length,icon:"📋"},{label:"Ares",value:totalArea>0?totalArea.toFixed(1)+" a":"-",icon:"🗺️"}].map(s=>(
            <div key={s.label} style={{flex:1,background:"rgba(255,255,255,0.15)",borderRadius:16,padding:"12px 10px",textAlign:"center",backdropFilter:"blur(8px)"}}>
              <div style={{fontSize:22}}>{s.icon}</div>
              <div style={{color:"#fff",fontSize:20,fontWeight:800,fontFamily:"'Nunito',sans-serif"}}>{s.value}</div>
              <div style={{color:"#BBF7D0",fontSize:11,fontFamily:"'Nunito',sans-serif"}}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{padding:"0 16px"}}>
        <button onClick={onNewCrop} style={{width:"100%",marginTop:20,background:"linear-gradient(135deg,#16A34A,#15803D)",border:"none",borderRadius:18,padding:"16px 24px",display:"flex",alignItems:"center",justifyContent:"center",gap:10,cursor:"pointer",boxShadow:"0 4px 20px rgba(22,163,74,0.35)"}}>
          <div style={{background:"rgba(255,255,255,0.25)",borderRadius:10,padding:4}}><Icon name="plus" size={22} color="#fff"/></div>
          <span style={{color:"#fff",fontSize:17,fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>Nouvelle Culture</span>
        </button>

        {upcoming.length>0&&(
          <div style={{marginTop:24}}>
            <h2 style={{fontSize:17,fontWeight:800,color:"#1C2B1E",margin:"0 0 12px",fontFamily:"'Nunito',sans-serif"}}>📅 Activités à venir</h2>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {upcoming.map((t,i)=>(
                <div key={i} style={{background:"#fff",borderRadius:16,padding:"12px 14px",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 12px rgba(0,0,0,0.06)",border:`2px solid ${daysDiff(t.date)===0?"#FCD34D":daysDiff(t.date)<=3?"#FED7AA":"#E7F7EE"}`}}>
                  <div style={{fontSize:26}}>{t.icon}</div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{fontWeight:700,fontSize:14,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.label}</div>
                    <div style={{fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>{t.cropIcon} {t.cropName} · {formatDateShort(t.date)}</div>
                  </div>
                  <Badge diff={daysDiff(t.date)}/>
                </div>
              ))}
            </div>
          </div>
        )}

        {crops.length>0&&(
          <div style={{marginTop:24}}>
            <h2 style={{fontSize:17,fontWeight:800,color:"#1C2B1E",margin:"0 0 12px",fontFamily:"'Nunito',sans-serif"}}>🌾 Mes Cultures</h2>
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {crops.map(c=>{
                const done=c.tasks.filter(t=>t.done).length;
                const pct=Math.round((done/c.tasks.length)*100);
                const next=c.tasks.filter(t=>!t.done).sort((a,b)=>a.date.localeCompare(b.date))[0];
                const col=CROP_TEMPLATES[c.type]?.color||"#16A34A";
                return(
                  <div key={c.id} onClick={()=>onSelectCrop(c.id)} style={{background:"#fff",borderRadius:18,padding:"14px 16px",cursor:"pointer",boxShadow:"0 2px 14px rgba(0,0,0,0.07)",borderLeft:`5px solid ${col}`}}>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <div style={{fontSize:32}}>{CROP_TEMPLATES[c.type]?.icon||"🌱"}</div>
                      <div style={{flex:1}}>
                        <div style={{fontWeight:800,fontSize:16,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{c.name}</div>
                        <div style={{fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>Semé le {formatDateShort(c.sowingDate)}{c.surface?` · ${c.surface} are${parseFloat(c.surface)>1?"s":""}`:""}</div>
                      </div>
                      <div style={{textAlign:"right"}}>
                        <div style={{fontSize:15,fontWeight:800,color:col,fontFamily:"'Nunito',sans-serif"}}>{pct}%</div>
                        <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>{done}/{c.tasks.length}</div>
                      </div>
                    </div>
                    <div style={{marginTop:10}}>
                      <div style={{background:"#F3F4F6",borderRadius:99,height:6,overflow:"hidden"}}>
                        <div style={{height:"100%",borderRadius:99,background:col,width:`${pct}%`,transition:"width 0.4s ease"}}/>
                      </div>
                      {next&&<div style={{fontSize:11,color:"#6B7280",marginTop:5,fontFamily:"'Nunito',sans-serif"}}>Prochain : {next.icon} {next.label} - {formatDateShort(next.date)}</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {crops.length===0&&(
          <div style={{textAlign:"center",padding:"50px 20px"}}>
            <div style={{fontSize:64}}>🌱</div>
            <p style={{fontSize:16,color:"#6B7280",fontFamily:"'Nunito',sans-serif",marginTop:12}}>Aucune culture enregistrée.<br/>Commencez par ajouter une culture !</p>
          </div>
        )}
      </div>
    </div>
  );
};

// --- ADD CROP ------------------------------------------------------------------
const Lbl=({c})=><div style={{fontSize:13,fontWeight:700,color:"#374151",marginBottom:6,fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:0.5}}>{c}</div>;

const AddCropScreen=({onSave,onBack,editCrop})=>{
  const [name,setName]=useState(editCrop?.name||"");
  const [type,setType]=useState(editCrop?.type||"maïs");
  const [sowingDate,setSowingDate]=useState(editCrop?.sowingDate||new Date().toISOString().split("T")[0]);
  const [surface,setSurface]=useState(editCrop?.surface||"1");
  const [variety,setVariety]=useState(editCrop?.variety||"");
  const [notes,setNotes]=useState(editCrop?.notes||"");

  const handleSave=()=>{
    if(!name.trim()||!sowingDate)return;
    const tmpl=CROP_TEMPLATES[type]||CROP_TEMPLATES.maïs;
    onSave({id:editCrop?.id||uid(),name:name.trim(),type,icon:tmpl.icon,color:tmpl.color,sowingDate,surface,variety,notes,tasks:editCrop?editCrop.tasks:generateTasks(type,sowingDate),createdAt:editCrop?.createdAt||new Date().toISOString()});
  };

  const inp={width:"100%",padding:"13px 14px",borderRadius:14,border:"2px solid #E5E7EB",fontSize:15,fontFamily:"'Nunito',sans-serif",color:"#1C2B1E",background:"#FAFAFA",boxSizing:"border-box",outline:"none"};
  const avail=VARIETY_DB[type]?.varieties||[];
  const selVariety=avail.find(v=>v.id===variety);

  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#166534,#15803D)",padding:"52px 20px 24px",borderRadius:"0 0 24px 24px",display:"flex",alignItems:"center",gap:14}}>
        <button onClick={onBack} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:12,padding:8,cursor:"pointer",display:"flex"}}><Icon name="back" size={22} color="#fff"/></button>
        <h1 style={{color:"#fff",fontSize:22,fontWeight:800,margin:0,fontFamily:"'Nunito',sans-serif"}}>{editCrop?"Modifier":"Nouvelle culture"}</h1>
      </div>
      <div style={{padding:"20px 16px",display:"flex",flexDirection:"column",gap:16}}>
        <div>
          <Lbl c="Type de culture"/>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {Object.entries(CROP_TEMPLATES).map(([k,t])=>(
              <button key={k} onClick={()=>{setType(k);setVariety("");}} style={{padding:"8px 12px",borderRadius:12,border:`2px solid ${type===k?t.color:"#E5E7EB"}`,background:type===k?t.color+"20":"#fff",cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:700,color:type===k?t.color:"#374151",display:"flex",alignItems:"center",gap:5}}>
                <span>{t.icon}</span>{t.name}
              </button>
            ))}
          </div>
        </div>

        <div><Lbl c="Nom du champ / parcelle"/><input value={name} onChange={e=>setName(e.target.value)} placeholder="Ex: Champ Nord" style={inp}/></div>
        <div><Lbl c="Date de semis"/><input value={sowingDate} onChange={e=>setSowingDate(e.target.value)} type="date" style={inp}/></div>

        {avail.length>0&&(
          <div>
            <Lbl c="Variété"/>
            <select value={variety} onChange={e=>setVariety(e.target.value)} style={{...inp}}>
              <option value="">- Choisir une variété -</option>
              {avail.map(v=><option key={v.id} value={v.id}>{v.name} · {v.id}</option>)}
            </select>
            {selVariety&&(
              <div style={{background:"#F0FDF4",borderRadius:14,padding:"12px 14px",marginTop:8,border:"1px solid #BBF7D0"}}>
                <div style={{fontWeight:700,fontSize:13,color:"#166534",fontFamily:"'Nunito',sans-serif",marginBottom:4}}>{selVariety.name}</div>
                <div style={{fontSize:12,color:"#4B5563",fontFamily:"'Nunito',sans-serif",lineHeight:1.5}}>{selVariety.description}</div>
                <div style={{display:"flex",gap:12,marginTop:8,flexWrap:"wrap"}}>
                  <span style={{fontSize:11,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>⏱️ {selVariety.duration}</span>
                  <span style={{fontSize:11,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>☀️ {selVariety.climate}</span>
                  <span style={{fontSize:11,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>💧 {selVariety.water}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Surface en ares */}
        <div>
          <Lbl c="Surface du champ (ares)"/>
          <input value={surface} onChange={e=>setSurface(e.target.value.replace(/[^0-9.]/g,""))} placeholder="Ex: 1.5" style={inp}/>
        </div>
        <div><Lbl c="Notes"/><textarea value={notes} onChange={e=>setNotes(e.target.value)} placeholder="Observations, conditions du sol…" rows={3} style={{...inp,resize:"vertical"}}/></div>
        <button onClick={handleSave} disabled={!name.trim()||!sowingDate} style={{padding:"16px",borderRadius:18,border:"none",background:name.trim()&&sowingDate?"linear-gradient(135deg,#16A34A,#15803D)":"#D1FAE5",color:"#fff",fontSize:17,fontWeight:800,cursor:name.trim()&&sowingDate?"pointer":"not-allowed",fontFamily:"'Nunito',sans-serif"}}>
          {editCrop?"💾 Enregistrer":"🌱 Créer la culture"}
        </button>
      </div>
    </div>
  );
};

// --- CROP DETAIL ---------------------------------------------------------------
const CropDetailScreen=({crop,onBack,onToggleTask,onDelete})=>{
  const tmpl=CROP_TEMPLATES[crop.type]||CROP_TEMPLATES.maïs;
  const done=crop.tasks.filter(t=>t.done).length;
  const pct=Math.round((done/crop.tasks.length)*100);
  const selV=VARIETY_DB[crop.type]?.varieties.find(v=>v.id===crop.variety);
  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:`linear-gradient(135deg,${tmpl.color}CC,${tmpl.color})`,padding:"52px 20px 24px",borderRadius:"0 0 24px 24px"}}>
        <div style={{display:"flex",alignItems:"center",gap:14,marginBottom:16}}>
          <button onClick={onBack} style={{background:"rgba(255,255,255,0.2)",border:"none",borderRadius:12,padding:8,cursor:"pointer",display:"flex"}}><Icon name="back" size={22} color="#fff"/></button>
          <div style={{flex:1}}>
            <div style={{fontSize:30}}>{tmpl.icon}</div>
            <h1 style={{color:"#fff",fontSize:22,fontWeight:800,margin:0,fontFamily:"'Nunito',sans-serif"}}>{crop.name}</h1>
            <div style={{color:"rgba(255,255,255,0.8)",fontSize:12,fontFamily:"'Nunito',sans-serif"}}>Semé le {formatDate(crop.sowingDate)}{crop.surface?` · ${crop.surface} are${parseFloat(crop.surface)>1?"s":""}`:""}</div>
            {selV&&<div style={{color:"rgba(255,255,255,0.9)",fontSize:12,fontFamily:"'Nunito',sans-serif",marginTop:2}}>🌱 {selV.name} · {crop.variety}</div>}
          </div>
          <button onClick={()=>onDelete(crop.id)} style={{background:"rgba(255,255,255,0.15)",border:"none",borderRadius:12,padding:10,cursor:"pointer"}}><Icon name="trash" size={20} color="#fff"/></button>
        </div>
        <div style={{background:"rgba(255,255,255,0.2)",borderRadius:99,height:8,overflow:"hidden"}}>
          <div style={{height:"100%",borderRadius:99,background:"#fff",width:`${pct}%`,transition:"width 0.4s"}}/>
        </div>
        <div style={{color:"rgba(255,255,255,0.9)",fontSize:12,marginTop:6,fontFamily:"'Nunito',sans-serif",textAlign:"right"}}>{done}/{crop.tasks.length} tâches · {pct}%</div>
      </div>
      <div style={{padding:"16px"}}>
        {selV&&(
          <div style={{background:"#F0FDF4",borderRadius:16,padding:"12px 16px",marginBottom:16,border:"1px solid #BBF7D0"}}>
            <div style={{fontWeight:700,fontSize:13,color:"#166534",fontFamily:"'Nunito',sans-serif",marginBottom:4}}>🌱 Fiche variété - {selV.name}</div>
            <div style={{fontSize:12,color:"#4B5563",fontFamily:"'Nunito',sans-serif",lineHeight:1.5,marginBottom:6}}>{selV.description}</div>
            <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
              {[{e:"⏱️",v:selV.duration},{e:"🌍",v:selV.soil},{e:"💧",v:selV.water}].map(x=><span key={x.e} style={{fontSize:11,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>{x.e} {x.v}</span>)}
            </div>
          </div>
        )}
        <h2 style={{fontSize:17,fontWeight:800,color:"#1C2B1E",margin:"0 0 12px",fontFamily:"'Nunito',sans-serif"}}>📋 Calendrier des tâches</h2>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {crop.tasks.sort((a,b)=>a.date.localeCompare(b.date)).map(task=>{
            const diff=daysDiff(task.date);
            return(
              <div key={task.key} onClick={()=>onToggleTask(crop.id,task.key)} style={{background:task.done?"#F0FDF4":"#fff",borderRadius:16,padding:"13px 14px",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 10px rgba(0,0,0,0.06)",border:`2px solid ${task.done?"#BBF7D0":diff===0?"#FCD34D":diff<=3&&!task.done?"#FED7AA":"#F3F4F6"}`,cursor:"pointer",opacity:task.done?0.75:1}}>
                <div style={{fontSize:26}}>{task.icon}</div>
                <div style={{flex:1}}>
                  <div style={{fontWeight:700,fontSize:14,color:task.done?"#6B7280":"#1C2B1E",fontFamily:"'Nunito',sans-serif",textDecoration:task.done?"line-through":"none"}}>{task.label}</div>
                  <div style={{fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>{formatDate(task.date)}</div>
                </div>
                {task.done?<div style={{background:"#DCFCE7",borderRadius:99,padding:"4px 10px",display:"flex",alignItems:"center",gap:4}}><Icon name="check" size={14} color="#16A34A"/><span style={{fontSize:12,color:"#16A34A",fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>Fait</span></div>:<Badge diff={diff}/>}
              </div>
            );
          })}
        </div>
        {crop.notes&&<div style={{marginTop:20,background:"#FFFBEB",borderRadius:16,padding:"14px 16px",border:"1px solid #FDE68A"}}><div style={{fontWeight:700,fontSize:13,color:"#92400E",fontFamily:"'Nunito',sans-serif",marginBottom:4}}>📝 Notes</div><div style={{fontSize:14,color:"#78350F",fontFamily:"'Nunito',sans-serif"}}>{crop.notes}</div></div>}
      </div>
    </div>
  );
};

// --- CALENDAR SCREEN -----------------------------------------------------------
const CalendarScreen=({crops})=>{
  const groups={};
  crops.flatMap(c=>c.tasks.map(t=>({...t,cropName:c.name,cropIcon:CROP_TEMPLATES[c.type]?.icon||"🌱"}))).sort((a,b)=>a.date.localeCompare(b.date)).forEach(t=>{if(!groups[t.date])groups[t.date]=[];groups[t.date].push(t);});
  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#1e40af,#2563eb)",padding:"52px 20px 24px",borderRadius:"0 0 24px 24px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:0,fontFamily:"'Nunito',sans-serif"}}>📅 Calendrier</h1>
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:"4px 0 0",fontFamily:"'Nunito',sans-serif"}}>Toutes les tâches planifiées</p>
      </div>
      <div style={{padding:"16px"}}>
        {Object.entries(groups).map(([date,tasks])=>{
          const diff=daysDiff(date);
          return(
            <div key={date} style={{marginBottom:18}}>
              <div style={{fontSize:13,fontWeight:800,color:diff===0?"#16A34A":"#374151",fontFamily:"'Nunito',sans-serif",marginBottom:8}}>
                {diff===0?"✅ Aujourd'hui":formatDate(date)}{diff<0&&<span style={{fontSize:11,color:"#EF4444",marginLeft:8}}>passé</span>}
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:6}}>
                {tasks.map((t,i)=>(
                  <div key={i} style={{background:t.done?"#F9FAFB":"#fff",borderRadius:14,padding:"10px 14px",display:"flex",alignItems:"center",gap:10,boxShadow:"0 1px 8px rgba(0,0,0,0.05)",opacity:t.done?0.6:1}}>
                    <span style={{fontSize:20}}>{t.icon}</span>
                    <div style={{flex:1}}>
                      <div style={{fontSize:13,fontWeight:700,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif",textDecoration:t.done?"line-through":"none"}}>{t.label}</div>
                      <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>{t.cropIcon} {t.cropName}</div>
                    </div>
                    {t.done&&<Icon name="check" size={16} color="#16A34A"/>}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
        {Object.keys(groups).length===0&&<div style={{textAlign:"center",padding:"50px 20px"}}><div style={{fontSize:48}}>📅</div><p style={{color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>Aucune tâche planifiée.</p></div>}
      </div>
    </div>
  );
};



// -------------------------------------------------------------------------------
// CONSEILS MÉTÉO SCREEN
// -------------------------------------------------------------------------------
const ConseilsMeteoScreen=()=>{
  const allCultures=Object.keys(CROP_TEMPLATES);
  const [culture,setCulture]=useState("maïs");
  const [weather,setWeather]=useState(null);
  const [loadingMeteo,setLoadingMeteo]=useState(true);
  const [conseils,setConseils]=useState([]);
  const [loadingAI,setLoadingAI]=useState(false);
  const [city,setCity]=useState("Lomé, Togo");
  const [error,setError]=useState(null);

  useEffect(()=>{
    const go=async(lat,lon,cityName)=>{
      setCity(cityName);
      try{
        const url=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation,weathercode&timezone=Africa%2FLome&forecast_days=3`;
        const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,tools:[{type:"web_search_20250305",name:"web_search"}],system:"Fetch the given URL using web_search and return ONLY the raw JSON response. No explanation.",messages:[{role:"user",content:`Fetch and return only the raw JSON from: ${url}`}]})});
        const d=await r.json();
        const txt=(d.content||[]).map(b=>b.type==="text"?b.text:"").join("");
        const m=txt.match(/\{[^{}]*"current"[^]*\}/);
        if(!m)throw new Error("no json");
        const wd=JSON.parse(m[0]);
        if(!wd.current)throw new Error("no current");
        setWeather(wd);setError(null);
      }catch(e){
        setError("Météo indisponible");
        setWeather({current:{temperature_2m:32,relative_humidity_2m:78,wind_speed_10m:12,precipitation:0,weathercode:2}});
      }finally{setLoadingMeteo(false);}
    };
    if(navigator.geolocation){navigator.geolocation.getCurrentPosition(p=>go(p.coords.latitude,p.coords.longitude,"Ma position"),()=>go(6.1375,1.2123,"Lomé, Togo"),{timeout:6000});}
    else go(6.1375,1.2123,"Lomé, Togo");
  },[]);

  useEffect(()=>{if(weather)generateConseils(culture,weather);},[culture,weather]);

  const generateConseils=async(cult,w)=>{
    setLoadingAI(true);setConseils([]);
    const tmpl=CROP_TEMPLATES[cult];
    const cur=w.current;
    const wmoLabel=getWmo(cur.weathercode).label;
    const prompt=`Tu es un expert agronome en agriculture tropicale (Afrique de l'Ouest).
Conditions météo actuelles à ${city} :
- Température : ${Math.round(cur.temperature_2m)}°C
- Humidité : ${cur.relative_humidity_2m}%
- Vent : ${Math.round(cur.wind_speed_10m)} km/h
- Précipitations : ${cur.precipitation} mm
- Conditions : ${wmoLabel} (code WMO: ${cur.weathercode})

Culture : ${tmpl.icon} ${tmpl.name} (récolte ${tmpl.harvestRange[0]}-${tmpl.harvestRange[1]} jours)

Génère EXACTEMENT 5 conseils agricoles pratiques et concis adaptés à cette météo et culture.
Réponds UNIQUEMENT en JSON valide, format exact :
{"conseils":[{"type":"urgent","icon":"emoji","titre":"Titre court","texte":"Conseil en 1-2 phrases."},{"type":"warning","icon":"emoji","titre":"Titre","texte":"Conseil."},{"type":"info","icon":"emoji","titre":"Titre","texte":"Conseil."},{"type":"good","icon":"emoji","titre":"Titre","texte":"Conseil."},{"type":"tip","icon":"emoji","titre":"Titre","texte":"Conseil."}]}`;
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:1000,system:"Expert agronome. Réponds UNIQUEMENT en JSON valide, sans markdown, sans texte avant ou après.",messages:[{role:"user",content:prompt}]})});
      const d=await r.json();
      const txt=(d.content||[]).map(b=>b.type==="text"?b.text:"").join("").trim();
      const clean=txt.replace(/```json|```/g,"").trim();
      const parsed=JSON.parse(clean);
      setConseils(parsed.conseils||[]);
    }catch(e){setConseils(getFallbackConseils(cult,w));}
    setLoadingAI(false);
  };

  const getFallbackConseils=(cult,w)=>{
    const cur=w.current;const r=[];
    if(cur.weathercode>=95)r.push({type:"urgent",icon:"⚡",titre:"Orage imminent",texte:"Arrêtez tous les travaux. Mettez les équipements à l'abri."});
    else if(cur.weathercode>=61)r.push({type:"info",icon:"💧",titre:"Pluies en cours",texte:"Économisez l'irrigation. Vérifiez que le drainage est bien en place."});
    if(cur.temperature_2m>35)r.push({type:"warning",icon:"🌡️",titre:"Forte chaleur",texte:"Arrosez avant 8h ou après 18h pour limiter l'évaporation."});
    if(cur.relative_humidity_2m>85)r.push({type:"warning",icon:"🍄",titre:"Humidité élevée",texte:"Risque fongique élevé. Inspectez les feuilles et appliquez un fongicide préventif."});
    if(cur.wind_speed_10m>30)r.push({type:"warning",icon:"💨",titre:"Vent fort",texte:"Évitez les traitements phytosanitaires, les produits seront emportés."});
    r.push({type:"good",icon:"✅",titre:"Surveillance recommandée",texte:"Inspectez vos cultures régulièrement et notez tout changement."});
    r.push({type:"tip",icon:"🌱",titre:"Entretien courant",texte:"Les conditions permettent les travaux habituels de sarclage et d'entretien."});
    return r.slice(0,5);
  };

  const typeStyles={
    urgent:{bg:"#FEF2F2",border:"#FCA5A5",title:"#DC2626",text:"#7F1D1D"},
    warning:{bg:"#FFFBEB",border:"#FCD34D",title:"#D97706",text:"#78350F"},
    info:{bg:"#EFF6FF",border:"#93C5FD",title:"#2563EB",text:"#1E3A5F"},
    good:{bg:"#F0FDF4",border:"#86EFAC",title:"#16A34A",text:"#14532D"},
    tip:{bg:"#F5F3FF",border:"#C4B5FD",title:"#7C3AED",text:"#3B0764"},
  };
  const tmpl=CROP_TEMPLATES[culture];
  const cur=weather?.current;

  return(
    <div style={{padding:"0 0 100px"}}>
      <div style={{background:"linear-gradient(135deg,#0C4A6E,#0369A1,#0EA5E9)",padding:"52px 20px 24px",borderRadius:"0 0 28px 28px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:"0 0 2px",fontFamily:"'Nunito',sans-serif"}}>🌦️ Conseils Météo</h1>
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:0,fontFamily:"'Nunito',sans-serif"}}>📍 {city}</p>
        {cur&&(
          <div style={{marginTop:16,display:"flex",gap:8}}>
            {[{label:"Température",val:`${Math.round(cur.temperature_2m)}°C`},{label:"Humidité",val:`${cur.relative_humidity_2m}%`},{label:"Précip.",val:`${cur.precipitation}mm`},{label:"Vent",val:`${Math.round(cur.wind_speed_10m)}km/h`}].map(p=>(
              <div key={p.label} style={{flex:1,background:"rgba(255,255,255,0.15)",borderRadius:14,padding:"10px 4px",textAlign:"center",backdropFilter:"blur(8px)"}}>
                <div style={{color:"rgba(255,255,255,0.7)",fontSize:10,fontFamily:"'Nunito',sans-serif"}}>{p.label}</div>
                <div style={{color:"#fff",fontSize:15,fontWeight:800,fontFamily:"'Nunito',sans-serif"}}>{p.val}</div>
              </div>
            ))}
          </div>
        )}
        {loadingMeteo&&<div style={{marginTop:16,color:"rgba(255,255,255,0.8)",fontFamily:"'Nunito',sans-serif",fontSize:14}}>🌀 Chargement météo…</div>}
        {error&&<div style={{marginTop:10,fontSize:12,color:"#BAE6FD",fontFamily:"'Nunito',sans-serif"}}>⚠️ {error} — données de démonstration</div>}
      </div>

      <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14}}>
        <div style={{background:"#fff",borderRadius:18,padding:"16px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{fontSize:12,fontWeight:800,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:1,marginBottom:12}}>Sélectionnez votre culture</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {allCultures.map(k=>{
              const t=CROP_TEMPLATES[k];const active=culture===k;
              return(
                <button key={k} onClick={()=>setCulture(k)}
                  style={{padding:"8px 12px",borderRadius:12,border:`2px solid ${active?t.color:"#E5E7EB"}`,background:active?t.color+"20":"#F9FAFB",cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:700,color:active?t.color:"#374151",display:"flex",alignItems:"center",gap:5,transition:"all 0.15s"}}>
                  {t.icon} {t.name}
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10}}>
            <h2 style={{fontSize:16,fontWeight:800,color:"#1C2B1E",margin:0,fontFamily:"'Nunito',sans-serif"}}>🤖 Conseils pour {tmpl.icon} {tmpl.name}</h2>
            {!loadingAI&&weather&&(
              <button onClick={()=>generateConseils(culture,weather)}
                style={{background:"#F0FDF4",border:"2px solid #86EFAC",borderRadius:10,padding:"5px 10px",fontSize:12,fontWeight:700,color:"#16A34A",cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>
                🔄 Actualiser
              </button>
            )}
          </div>

          {loadingAI&&(
            <div style={{background:"#fff",borderRadius:18,padding:"32px",textAlign:"center",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
              <div style={{fontSize:40,marginBottom:12}}>🤖</div>
              <div style={{fontSize:15,fontWeight:700,color:"#374151",fontFamily:"'Nunito',sans-serif",marginBottom:4}}>Analyse en cours…</div>
              <div style={{fontSize:13,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>L'IA analyse la météo et adapte les conseils pour {tmpl.name}</div>
              <div style={{marginTop:16,display:"flex",justifyContent:"center",gap:6}}>
                {[0,1,2].map(i=><div key={i} style={{width:8,height:8,borderRadius:99,background:"#86EFAC"}}/>)}
              </div>
            </div>
          )}

          {!loadingAI&&conseils.length>0&&(
            <div style={{display:"flex",flexDirection:"column",gap:10}}>
              {conseils.map((c,i)=>{
                const s=typeStyles[c.type]||typeStyles.info;
                return(
                  <div key={i} style={{background:s.bg,borderRadius:18,padding:"16px",border:`2px solid ${s.border}`,boxShadow:"0 2px 10px rgba(0,0,0,0.04)"}}>
                    <div style={{display:"flex",alignItems:"flex-start",gap:12}}>
                      <div style={{fontSize:28,lineHeight:1,flexShrink:0}}>{c.icon}</div>
                      <div style={{flex:1}}>
                        <div style={{fontSize:15,fontWeight:800,color:s.title,fontFamily:"'Nunito',sans-serif",marginBottom:4}}>{c.titre}</div>
                        <div style={{fontSize:14,color:s.text,fontFamily:"'Nunito',sans-serif",lineHeight:1.5}}>{c.texte}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {cur&&(
          <div style={{background:"#fff",borderRadius:18,padding:"16px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
            <div style={{fontSize:12,fontWeight:800,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:1,marginBottom:12}}>Conditions détaillées</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10}}>
              {[
                {icon:"🌡️",label:"Température",val:`${Math.round(cur.temperature_2m)}°C`,color:cur.temperature_2m>35?"#DC2626":cur.temperature_2m<20?"#7C3AED":"#16A34A"},
                {icon:"💧",label:"Humidité",val:`${cur.relative_humidity_2m}%`,color:cur.relative_humidity_2m>85?"#2563EB":"#374151"},
                {icon:"💨",label:"Vent",val:`${Math.round(cur.wind_speed_10m)} km/h`,color:cur.wind_speed_10m>30?"#D97706":"#374151"},
                {icon:"🌧️",label:"Précipitations",val:`${cur.precipitation} mm`,color:cur.precipitation>5?"#2563EB":"#374151"},
              ].map(m=>(
                <div key={m.label} style={{background:"#F9FAFB",borderRadius:12,padding:"12px",display:"flex",alignItems:"center",gap:8}}>
                  <span style={{fontSize:22}}>{m.icon}</span>
                  <div>
                    <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>{m.label}</div>
                    <div style={{fontSize:17,fontWeight:800,color:m.color,fontFamily:"'Nunito',sans-serif"}}>{m.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{marginTop:12,display:"flex",alignItems:"center",gap:8,background:"#F0F9FF",borderRadius:12,padding:"10px 12px"}}>
              <span style={{fontSize:24}}>{getWmo(cur.weathercode).icon}</span>
              <div>
                <div style={{fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif"}}>Conditions actuelles</div>
                <div style={{fontSize:14,fontWeight:700,color:"#1C2B1E",fontFamily:"'Nunito',sans-serif"}}>{getWmo(cur.weathercode).label}</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// -------------------------------------------------------------------------------
// ESTIMATION DE RÉCOLTE SCREEN
// -------------------------------------------------------------------------------
const EstimationScreen=()=>{
  const allCultures=Object.keys(CROP_TEMPLATES);
  const [type,setType]=useState("maïs");
  const [surface,setSurface]=useState("1");
  const [rendement,setRendement]=useState(String(YIELD_DATA["maïs"].default));

  const yd=YIELD_DATA[type]||YIELD_DATA["maïs"];
  const tmpl=CROP_TEMPLATES[type];
  const surf=parseFloat(surface)||0;
  const rend=parseFloat(rendement)||0;
  const total=surf*rend;

  // When culture changes, reset rendement to default
  const handleTypeChange=(t)=>{
    setType(t);
    setRendement(String(YIELD_DATA[t]?.default||50));
  };

  const formatKg=(kg)=>{
    if(kg>=1000)return{val:(kg/1000).toFixed(2),unit:"tonne(s)"};
    return{val:kg%1===0?kg:kg.toFixed(1),unit:"kg"};
  };
  const result=formatKg(total);

  const pct=yd.max>yd.min?Math.min(100,Math.round(((rend-yd.min)/(yd.max-yd.min))*100)):50;
  const barColor=pct<33?"#EF4444":pct<66?"#F59E0B":"#16A34A";

  return(
    <div style={{padding:"0 0 100px"}}>
      {/* Header */}
      <div style={{background:"linear-gradient(135deg,#065F46,#059669)",padding:"52px 20px 28px",borderRadius:"0 0 28px 28px"}}>
        <h1 style={{color:"#fff",fontSize:24,fontWeight:800,margin:"0 0 4px",fontFamily:"'Nunito',sans-serif"}}>🌾 Estimation Récolte</h1>
        <p style={{color:"rgba(255,255,255,0.75)",fontSize:13,margin:0,fontFamily:"'Nunito',sans-serif"}}>Calculez votre rendement estimé</p>
        {/* Big result in header */}
        {total>0&&(
          <div style={{marginTop:20,background:"rgba(255,255,255,0.15)",borderRadius:18,padding:"16px 20px",backdropFilter:"blur(8px)"}}>
            <div style={{color:"rgba(255,255,255,0.8)",fontSize:12,fontFamily:"'Nunito',sans-serif",marginBottom:4}}>Estimation pour {surf} are{surf>1?"s":""} de {tmpl.name}</div>
            <div style={{display:"flex",alignItems:"baseline",gap:8}}>
              <span style={{color:"#fff",fontSize:48,fontWeight:900,fontFamily:"'Nunito',sans-serif",lineHeight:1}}>{result.val}</span>
              <span style={{color:"#A7F3D0",fontSize:20,fontWeight:700,fontFamily:"'Nunito',sans-serif"}}>{result.unit}</span>
            </div>
          </div>
        )}
      </div>

      <div style={{padding:"16px",display:"flex",flexDirection:"column",gap:14}}>

        {/* Culture selector */}
        <div style={{background:"#fff",borderRadius:18,padding:"16px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{fontSize:12,fontWeight:800,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:1,marginBottom:12}}>Culture</div>
          <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
            {allCultures.map(k=>{
              const t=CROP_TEMPLATES[k];
              const active=type===k;
              return(
                <button key={k} onClick={()=>handleTypeChange(k)}
                  style={{padding:"8px 12px",borderRadius:12,border:`2px solid ${active?t.color:"#E5E7EB"}`,background:active?t.color+"20":"#F9FAFB",cursor:"pointer",fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:700,color:active?t.color:"#374151",display:"flex",alignItems:"center",gap:5,transition:"all 0.15s"}}>
                  <span>{t.icon}</span>{t.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Surface input */}
        <div style={{background:"#fff",borderRadius:18,padding:"16px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{fontSize:12,fontWeight:800,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:1,marginBottom:12}}>Surface du champ</div>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <button onClick={()=>setSurface(s=>{const v=Math.max(0.5,parseFloat(s||1)-0.5);return String(v);})}
              style={{width:44,height:44,borderRadius:12,border:"2px solid #E5E7EB",background:"#F9FAFB",fontSize:22,fontWeight:800,cursor:"pointer",color:"#374151",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>−</button>
            <div style={{flex:1,textAlign:"center"}}>
              <div style={{display:"flex",alignItems:"baseline",justifyContent:"center",gap:6}}>
                <input value={surface} onChange={e=>setSurface(e.target.value.replace(/[^0-9.]/g,""))}
                  style={{width:80,textAlign:"center",padding:"8px",borderRadius:10,border:"2px solid #059669",fontSize:24,fontWeight:900,fontFamily:"'Nunito',sans-serif",color:"#065F46",outline:"none",background:"#ECFDF5"}}/>
                <span style={{fontSize:16,fontWeight:700,color:"#374151",fontFamily:"'Nunito',sans-serif"}}>are{parseFloat(surface||1)>1?"s":""}</span>
              </div>
              <div style={{fontSize:13,color:"#6B7280",fontFamily:"'Nunito',sans-serif",marginTop:4}}>{((parseFloat(surface||0))*100).toLocaleString("fr-FR")} m²</div>
            </div>
            <button onClick={()=>setSurface(s=>{const v=parseFloat(s||1)+0.5;return String(v);})}
              style={{width:44,height:44,borderRadius:12,border:"2px solid #059669",background:"#ECFDF5",fontSize:22,fontWeight:800,cursor:"pointer",color:"#065F46",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>+</button>
          </div>
          {/* Quick presets */}
          <div style={{display:"flex",gap:6,marginTop:12}}>
            {[0.5,1,2,5,10,20].map(v=>(
              <button key={v} onClick={()=>setSurface(String(v))}
                style={{flex:1,padding:"7px 0",borderRadius:10,border:`2px solid ${parseFloat(surface)===v?"#059669":"#E5E7EB"}`,background:parseFloat(surface)===v?"#ECFDF5":"#F9FAFB",color:parseFloat(surface)===v?"#065F46":"#6B7280",fontWeight:800,fontSize:12,cursor:"pointer",fontFamily:"'Nunito',sans-serif"}}>
                {v}a
              </button>
            ))}
          </div>
        </div>

        {/* Rendement slider */}
        <div style={{background:"#fff",borderRadius:18,padding:"16px",boxShadow:"0 2px 12px rgba(0,0,0,0.06)"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
            <div style={{fontSize:12,fontWeight:800,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",textTransform:"uppercase",letterSpacing:1}}>Rendement estimé</div>
            <div style={{fontSize:16,fontWeight:900,color:barColor,fontFamily:"'Nunito',sans-serif"}}>{rendement} kg/are</div>
          </div>
          {/* Slider */}
          <input type="range" min={yd.min} max={yd.max} value={rendement}
            onChange={e=>setRendement(e.target.value)}
            style={{width:"100%",accentColor:barColor,height:6,marginBottom:10}}/>
          {/* Level bar */}
          <div style={{background:"#F3F4F6",borderRadius:99,height:8,overflow:"hidden",marginBottom:8}}>
            <div style={{height:"100%",borderRadius:99,background:barColor,width:`${pct}%`,transition:"width 0.3s"}}/>
          </div>
          <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#9CA3AF",fontFamily:"'Nunito',sans-serif",marginBottom:8}}>
            <span>Faible ({yd.min} kg)</span>
            <span>Optimal ({yd.max} kg)</span>
          </div>
          {/* 3 scenario buttons */}
          <div style={{display:"flex",gap:8,marginTop:4}}>
            {[{label:"Faible",val:yd.min,color:"#EF4444",bg:"#FEF2F2"},{label:"Moyen",val:yd.default,color:"#F59E0B",bg:"#FFFBEB"},{label:"Optimal",val:yd.max,color:"#16A34A",bg:"#F0FDF4"}].map(sc=>(
              <button key={sc.label} onClick={()=>setRendement(String(sc.val))}
                style={{flex:1,padding:"8px 4px",borderRadius:12,border:`2px solid ${parseInt(rendement)===sc.val?sc.color:"#E5E7EB"}`,background:parseInt(rendement)===sc.val?sc.bg:"#F9FAFB",color:parseInt(rendement)===sc.val?sc.color:"#9CA3AF",fontWeight:800,fontSize:12,cursor:"pointer",fontFamily:"'Nunito',sans-serif",transition:"all 0.15s"}}>
                {sc.label}
              </button>
            ))}
          </div>
          <div style={{marginTop:10,fontSize:12,color:"#6B7280",fontFamily:"'Nunito',sans-serif",fontStyle:"italic"}}>💡 {yd.tip}</div>
        </div>

        {/* Résultat détaillé */}
        {total>0&&(
          <div style={{background:`linear-gradient(135deg,${tmpl.color}15,${tmpl.color}30)`,borderRadius:18,padding:"16px",border:`2px solid ${tmpl.color}40`,boxShadow:"0 4px 20px rgba(0,0,0,0.08)"}}>
            <div style={{fontSize:13,fontWeight:800,color:"#374151",fontFamily:"'Nunito',sans-serif",marginBottom:12}}>📊 Résultats détaillés</div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              {[
                {label:"Récolte estimée",val:`≈ ${result.val} ${result.unit}`,color:tmpl.color,big:true},
                {label:"Surface",val:`${surf} are${surf>1?"s":""} = ${(surf*100).toLocaleString("fr-FR")} m²`,color:"#374151"},
                {label:"Rendement appliqué",val:`${rend} kg/are`,color:"#374151"},
                {label:"Scénario bas",val:`${formatKg(surf*yd.min).val} ${formatKg(surf*yd.min).unit}`,color:"#EF4444"},
                {label:"Scénario optimal",val:`${formatKg(surf*yd.max).val} ${formatKg(surf*yd.max).unit}`,color:"#16A34A"},
              ].map(row=>(
                <div key={row.label} style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"8px 12px",background:"rgba(255,255,255,0.7)",borderRadius:12}}>
                  <span style={{fontSize:13,color:"#6B7280",fontFamily:"'Nunito',sans-serif"}}>{row.label}</span>
                  <span style={{fontSize:row.big?17:14,fontWeight:row.big?900:700,color:row.color,fontFamily:"'Nunito',sans-serif"}}>{row.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

// --- NAV BAR - 6 onglets ------------------------------------------------------
const NavBar=({screen,onNav})=>(
  <div style={{position:"fixed",bottom:0,left:0,right:0,background:"#fff",borderTop:"1px solid #E5E7EB",display:"flex",padding:"8px 0 20px",boxShadow:"0 -4px 20px rgba(0,0,0,0.08)",zIndex:100}}>
    {[{key:"home",icon:"home",label:"Accueil"},{key:"calendar",icon:"calendar",label:"Calendrier"},{key:"cultures",icon:"leaf",label:"Cultures"},{key:"estimation",icon:"harvest",label:"Récolte"},{key:"conseils",icon:"cloud",label:"Conseils"},{key:"reglages",icon:"settings",label:"Réglages"}].map(t=>{
      const active=screen===t.key;
      return(
        <button key={t.key} onClick={()=>onNav(t.key)} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3,background:"none",border:"none",cursor:"pointer",padding:"6px 0"}}>
          <Icon name={t.icon} size={20} color={active?"#16A34A":"#9CA3AF"}/>
          <span style={{fontSize:9,color:active?"#16A34A":"#9CA3AF",fontWeight:active?800:500,fontFamily:"'Nunito',sans-serif"}}>{t.label}</span>
        </button>
      );
    })}
  </div>
);

// -------------------------------------------------------------------------------
// APP ROOT
// -------------------------------------------------------------------------------
export default function App(){
  const [crops,setCrops]=useState(()=>loadCrops());
  const [screen,setScreen]=useState("home");
  const [selectedCropId,setSelectedCropId]=useState(null);
  const [editCrop,setEditCrop]=useState(null);

  useEffect(()=>{saveCrops(crops);},[crops]);

  const handleSave=(crop)=>{
    setCrops(prev=>{const e=prev.find(c=>c.id===crop.id);return e?prev.map(c=>c.id===crop.id?crop:c):[...prev,crop];});
    setScreen("home");setEditCrop(null);
  };
  const handleToggle=(cid,tk)=>setCrops(prev=>prev.map(c=>c.id!==cid?c:{...c,tasks:c.tasks.map(t=>t.key===tk?{...t,done:!t.done}:t)}));
  const handleDelete=(cid)=>{setCrops(prev=>prev.filter(c=>c.id!==cid));setScreen("home");setSelectedCropId(null);};
  const handleClear=()=>{saveCrops([]);setCrops([]);setScreen("home");};
  const sel=crops.find(c=>c.id===selectedCropId);
  const mainScreens=["home","calendar","cultures","estimation","conseils","meteo","stats","reglages"];

  return(
    <div style={{maxWidth:480,margin:"0 auto",background:"#F8FAF8",minHeight:"100vh",position:"relative"}}>
      <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      {screen==="home"&&<HomeScreen crops={crops} onNewCrop={()=>setScreen("add")} onSelectCrop={(id)=>{setSelectedCropId(id);setScreen("detail");}}/>}
      {screen==="add"&&<AddCropScreen onSave={handleSave} onBack={()=>{setScreen("home");setEditCrop(null);}} editCrop={editCrop}/>}
      {screen==="detail"&&sel&&<CropDetailScreen crop={sel} onBack={()=>setScreen("home")} onToggleTask={handleToggle} onDelete={handleDelete}/>}
      {screen==="calendar"&&<CalendarScreen crops={crops}/>}
      {screen==="cultures"&&<CulturesScreen/>}
      {screen==="estimation"&&<EstimationScreen/>}
      {screen==="conseils"&&<ConseilsMeteoScreen/>}
      {screen==="meteo"&&<MeteoScreen/>}
      {screen==="stats"&&<StatsScreen crops={crops}/>}
      {screen==="reglages"&&<ReglagesScreen onClearData={handleClear} crops={crops}/>}
      {(mainScreens.includes(screen)||screen==="add")&&<NavBar screen={screen} onNav={s=>setScreen(s)}/>}
    </div>
  );
}
