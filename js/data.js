// --- DATI CONDIVISI VIAGGIO MILANO 3–6 GENNAIO 2027 ---

const STORAGE_KEYS = {
  done: 'mi2027_done',
  theme: 'mi2027_theme',
  notes: 'mi2027_notes'
};

const BASE_STAY = {
  id: 'base',
  name: 'Crocetta Charme 2broom with Terrace',
  address: 'Corso di Porta Vigentina, 36, Milano',
  lat: 45.4566,
  lng: 9.1986,
  cat: 'base',
  day: 0,
  label: '🏠',
  color: '#4f46e5',
  priceTag: 'Base',
  note: 'Check-in self-service (verifica orario con host). Metro M3 Crocetta a 2 min a piedi.'
};

const PLACES = [
  // Giorno 1 (Dom 3 gen)
  { id: 'd1-1', day: 1, order: 1, cat: 'sight', kind: 'sight', placeType: 'parchi', zone: 'Porta Vittoria', wikiTitle: 'Rotonda_della_Besana', priceKey: 'free', rating: 4.5, costAvg: 0, name: 'Rotonda della Besana', address: 'Via Enrico Besana, 12, Milano', lat: 45.4616, lng: 9.2054, priceTag: 'Gratis', time: '14:35', move: '8 min a piedi da Crocetta', visitDuration: '~30–40 min', visitMinutes: 35, bookingUrl: 'https://www.muba.it/', bookingLabel: 'Sito MUBA / Info', desc: 'Ex chiesa barocca con porticato ellittico e giardino nascosto, ottima per sgranchirsi appena arrivati.' },
  { id: 'd1-2', day: 1, order: 2, cat: 'food', kind: 'pranzo', priceKey: 'low', name: 'Panificio / Gastronomia Porta Romana', address: 'Corso di Porta Romana 72, Milano', lat: 45.4578, lng: 9.1972, priceTag: '€5–€9', time: '15:10', move: '6 min a piedi', desc: 'Focaccia calda, pizzette e tramezzini al volo se il treno ha fatto tardi.' },
  { id: 'd1-3', day: 1, order: 3, cat: 'sight', kind: 'sight', placeType: 'cortili', zone: 'Crocetta · Centro', wikiTitle: 'Ospedale_Maggiore_(Milano)', priceKey: 'free', rating: 4.7, costAvg: 0, name: 'Chiostri dell’Università Statale', address: 'Via Festa del Perdono, 7, Milano', lat: 45.4596, lng: 9.1956, priceTag: 'Gratis', time: '15:45', move: '5 min a piedi', visitDuration: '~30 min', visitMinutes: 30, bookingUrl: 'https://www.unimi.it/', bookingLabel: 'Sito Statale', desc: 'Cortili rinascimentali monumentali nel cuore del quartiere, spesso tranquilli la domenica.' },
  { id: 'd1-4', day: 1, order: 4, cat: 'food', kind: 'cena', priceKey: 'mid', name: 'Trattoria de la Trebia', address: 'Via Trebbia, 32, Milano', lat: 45.4535, lng: 9.2082, priceTag: '€15–€22', time: '19:30', move: '12 min a piedi / M3', desc: 'Osteria di quartiere verace e senza fronzoli: pizzoccheri, mondeghili e vino della casa.' },

  // Giorno 2 (Lun 4 gen)
  { id: 'd2-1', day: 2, order: 1, cat: 'food', kind: 'colazione', priceKey: 'low', name: 'Forno & Caffetteria Vigentina', address: 'Corso di Porta Vigentina, Milano', lat: 45.4558, lng: 9.1995, priceTag: '€3–€6', time: '08:45', move: '2 min da casa', desc: 'Caffè e lievito caldo prima di uscire. Ottima partenza per una giornata a piedi.' },
  { id: 'd2-2', day: 2, order: 2, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Quadrilatero', wikiTitle: 'Palazzo_Morando', priceKey: 'free', rating: 4.4, costAvg: 0, name: 'Cortile di Palazzo Morando & Quadrilatero', address: 'Via Sant’Andrea, 6, Milano', lat: 45.4705, lng: 9.1965, priceTag: 'Gratis', time: '09:45', move: '18 min M3 + piedi', visitDuration: '~45 min', visitMinutes: 45, bookingUrl: 'https://www.costumemodaimmagine.mi.it/', bookingLabel: 'Sito Palazzo Morando', desc: 'I musei civici sono in genere chiusi il lunedì, quindi goditi cortili, passaggi e facciate.' },
  { id: 'd2-3', day: 2, order: 3, cat: 'food', kind: 'pranzo', priceKey: 'low', name: 'Panzerotti Luini', address: 'Via Santa Radegonda, 16, Milano', lat: 45.4654, lng: 9.1904, priceTag: '€4–€8', time: '12:30', move: '10 min a piedi', desc: 'Classico intramontabile di Milano (al forno o fritti). Meglio evitare l’ora di punta.' },
  { id: 'd2-4', day: 2, order: 4, cat: 'sight', kind: 'sight', placeType: 'cortili', zone: 'Brera', wikiTitle: 'Pinacoteca_di_Brera', priceKey: 'free', rating: 4.7, costAvg: 0, name: 'Cortile d’Onore di Brera & Passaggi', address: 'Via Brera, 28, Milano', lat: 45.4720, lng: 9.1879, priceTag: 'Gratis', time: '14:30', move: '10 min a piedi', visitDuration: '~1 ora', visitMinutes: 60, bookingUrl: 'https://pinacotecabrera.org/', bookingLabel: 'Sito Pinacoteca Brera', desc: 'Passeggiata tra viuzze, botteghe di restauro e cortili (Pinacoteca chiusa il lunedì).' },
  { id: 'd2-5', day: 2, order: 5, cat: 'food', kind: 'cena', priceKey: 'mid', name: 'Osteria del Trenino (zona Centrale)', address: 'Via San Gregorio, 46, Milano', lat: 45.4785, lng: 9.2022, priceTag: '€15–€22', time: '19:45', move: '15 min M3', desc: 'Cucina casalinga abbondante e prezzi onesti per recuperare dopo una giornata a piedi.' },

  // Giorno 3 (Mar 5 gen)
  { id: 'd3-1', day: 3, order: 1, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Porta Venezia', wikiTitle: 'Casa-museo_Boschi_Di_Stefano', priceKey: 'mid', rating: 4.7, costAvg: 5, name: 'Casa Museo Boschi Di Stefano', address: 'Via Giorgio Jan, 15, Milano', lat: 45.4766, lng: 9.2116, priceTag: '€0–€10', time: '10:15', move: '20 min M3 + bus', visitDuration: '~1 ora', visitMinutes: 60, bookingUrl: 'https://www.casamuseoboschidistefano.it/organizza-la-tua-visita', bookingLabel: 'Info & Prenotazioni', desc: 'Appartamento-museo del Novecento italiano (aperto mar–dom, ottima alternativa al lunedì).' },
  { id: 'd3-2', day: 3, order: 2, cat: 'food', kind: 'pranzo', priceKey: 'low', name: 'Mercato Comunale Porta Venezia', address: 'Corso Buenos Aires, Milano', lat: 45.4760, lng: 9.2065, priceTag: '€6–€12', time: '13:00', move: '7 min a piedi', desc: 'Piatti pronti, focacce e formaggi per un pranzo veloce o da portare in terrazza.' },
  { id: 'd3-3', day: 3, order: 3, cat: 'sight', kind: 'sight', placeType: 'parchi', zone: 'Navigli', wikiTitle: 'Vicolo_dei_Lavandai', priceKey: 'free', rating: 4.5, costAvg: 0, name: 'Vicolo dei Lavandai & Cortili Navigli', address: 'Ripa di Porta Ticinese, Milano', lat: 45.4525, lng: 9.1763, priceTag: 'Gratis', time: '15:30', move: '22 min tram/metro', visitDuration: '~45–60 min', visitMinutes: 50, desc: 'Angolo storico tra i più fotogenici, perfetto nel tardo pomeriggio prima delle luci serali.' },
  { id: 'd3-4', day: 3, order: 4, cat: 'food', kind: 'cena', priceKey: 'low', name: 'Rosticceria & Trattoria Ticinese', address: 'Corso di Porta Ticinese, Milano', lat: 45.4562, lng: 9.1818, priceTag: '€10–€18', time: '19:30', move: '8 min a piedi', desc: 'Focacce farcite, tranci e piatti popolari lontani dai locali turistici più cari.' },

  // Giorno 4 (Mer 6 gen)
  { id: 'd4-1', day: 4, order: 1, cat: 'food', kind: 'colazione', priceKey: 'low', name: 'Forno & Caffetteria Mattutino (Pre-Partenza)', address: 'Corso di Porta Vigentina, 36, Milano', lat: 45.4562, lng: 9.1982, priceTag: '€3–€6', time: '06:30', move: 'Sotto casa', desc: 'Brioche al volo e acqua per il viaggio. Controlla le prime corse M3 Crocetta.' },
  { id: 'd4-2', day: 4, order: 2, cat: 'sight', kind: 'sight', placeType: 'chiese', zone: 'Porta Ticinese', wikiTitle: 'Basilica_di_Sant%27Eustorgio', priceKey: 'free', rating: 4.6, costAvg: 0, name: 'Basilica di Sant’Eustorgio (esterno)', address: 'Piazza Sant’Eustorgio, 1, Milano', lat: 45.4547, lng: 9.1806, priceTag: 'Gratis', time: '07:15', move: 'Solo se hai margine', visitDuration: '~20 min', visitMinutes: 20, bookingUrl: 'https://www.santeustorgio.it/', bookingLabel: 'Sito Basilica', desc: 'Simbolo legato ai Magi e all’Epifania: perfetta tappa veloce o nota per il ritorno.' },

  // Chicche Extra da Visitare (non legate a un orario rigido)
  { id: 'x-1', day: 1, order: 5, cat: 'sight', kind: 'sight', placeType: 'chiese', zone: 'Centro · Santo Stefano', wikiTitle: 'Chiesa_di_San_Bernardino_alle_Ossa', priceKey: 'free', rating: 4.6, costAvg: 0, name: 'Santuario di San Bernardino alle Ossa', address: 'Piazza Santo Stefano, Milano', lat: 45.4628, lng: 9.1955, priceTag: 'Gratis', time: 'Extra', move: '10 min da Crocetta', visitDuration: '~25 min', visitMinutes: 25, bookingUrl: 'https://www.yesmilano.it/esplora/luoghi/santuario-di-san-bernardino-alle-ossa', bookingLabel: 'Info & Orari', desc: 'Piccola cappella barocca unica in Italia, decorata con ossa e teschi in geometrie suggestive.' },
  { id: 'x-2', day: 2, order: 6, cat: 'sight', kind: 'sight', placeType: 'chiese', zone: 'Magenta · Centro', wikiTitle: 'Chiesa_di_San_Maurizio_al_Monastero_Maggiore', priceKey: 'free', rating: 4.8, costAvg: 0, name: 'Chiesa di San Maurizio al Monastero Maggiore', address: 'Corso Magenta, 15, Milano', lat: 45.4656, lng: 9.1792, priceTag: 'Gratis', time: 'Extra', move: '15 min M1/piedi', visitDuration: '~30–40 min', visitMinutes: 35, bookingUrl: 'https://www.museoarcheologicomilano.it/oltre-il-museo/la-chiesa-s.-maurizio-al-monastero-maggiore', bookingLabel: 'Orari & Accesso', desc: 'La "Cappella Sistina di Milano": da fuori sobria, dentro completamente affrescata dal Luini.' },
  { id: 'x-3', day: 3, order: 5, cat: 'sight', kind: 'sight', placeType: 'cortili', zone: 'Cinque Giornate', priceKey: 'free', rating: 4.4, costAvg: 0, name: 'Via Lincoln (Quartiere Arcobaleno)', address: 'Via Abramo Lincoln, Milano', lat: 45.4666, lng: 9.2174, priceTag: 'Gratis', time: 'Extra', move: '18 min tram/piedi', visitDuration: '~25 min', visitMinutes: 25, desc: 'Stradina silenziosa di villette operaie dipinte in colori pastello con giardinetti fioriti.' },
  { id: 'x-4', day: 3, order: 6, cat: 'sight', kind: 'sight', placeType: 'cortili', zone: 'Porta Venezia', wikiTitle: 'Casa_Galimberti', priceKey: 'free', rating: 4.5, costAvg: 0, name: 'Casa Galimberti (Liberty)', address: 'Via Malpighi, 3, Milano', lat: 45.4754, lng: 9.2059, priceTag: 'Gratis', time: 'Extra', move: 'Vicino Porta Venezia', visitDuration: '~15–20 min', visitMinutes: 15, desc: 'Uno dei capolavori del Liberty milanese con piastrelle in ceramica dipinta a mano.' },

  // Attività Serali (Extra)
  { id: 's-1', day: 1, order: 6, cat: 'sight', kind: 'sera', placeType: 'cortili', zone: 'Duomo · Scala', wikiTitle: 'Galleria_Vittorio_Emanuele_II', priceKey: 'free', rating: 4.8, costAvg: 0, name: 'Duomo & Galleria Vittorio Emanuele II by Night', address: 'Piazza del Duomo, Milano', lat: 45.4642, lng: 9.1900, priceTag: 'Gratis', time: 'Extra', move: '4 min M3 da Crocetta', visitDuration: '~45–60 min', visitMinutes: 50, bookingUrl: 'https://www.duomomilano.it/prenota-una-visita-nel-duomo-di-milano/', bookingLabel: 'Biglietti Duomo (opz.)', desc: 'Passeggiata serale sotto le volte illuminate della Galleria, tra Piazza Duomo, le luci dell’Epifania e Piazza della Scala.' },
  { id: 's-2', day: 1, order: 7, cat: 'sight', kind: 'sera', placeType: 'esperienze', zone: 'Centro · Castello', wikiTitle: 'Tram_ATM_serie_1500', priceKey: 'low', rating: 4.6, costAvg: 2.2, name: 'Giro Serale sul Tram Storico (Linea 1 o 10)', address: 'Via Tommaso Grossi / Cordusio, Milano', lat: 45.4660, lng: 9.1872, priceTag: '€2,20 (ATM)', time: 'Extra', move: 'Biglietto/pass ATM', visitDuration: '~40 min', visitMinutes: 40, bookingUrl: 'https://www.atm.it/', bookingLabel: 'Biglietti & Orari ATM', desc: 'Un giro al caldo sulle storiche vetture anni ’20 ("Carrelli") attraverso il centro illuminato, Piazza Castello e Arco della Pace.' },
  { id: 's-3', day: 2, order: 7, cat: 'sight', kind: 'sera', placeType: 'esperienze', zone: 'Porta Romana', priceKey: 'mid', rating: 4.1, costAvg: 57.5, name: 'QC Termemilano (Ingresso Serale)', address: 'Piazzale Medaglie d’Oro, 2, Milano', lat: 45.4519, lng: 9.2022, priceTag: '€50–€65', time: 'Extra', move: '6 min a piedi da Crocetta', visitDuration: '~3–4 ore', visitMinutes: 210, bookingUrl: 'https://www.qcterme.com/it/destinazioni/milano/qc-spa-milano', bookingLabel: 'Prenota su QC Terme', desc: 'Aperte fino alle 23:00 (dom–gio): vasche calde all’aperto tra le mura spagnole e sauna nel tram storico. Prenotazione consigliata.' },
  { id: 's-4', day: 2, order: 8, cat: 'sight', kind: 'sera', placeType: 'parchi', zone: 'Porta Nuova · BAM', wikiTitle: 'Piazza_Gae_Aulenti', priceKey: 'free', rating: 4.6, costAvg: 0, name: 'Piazza Gae Aulenti & Bosco Verticale di Sera', address: 'Piazza Gae Aulenti, Milano', lat: 45.4835, lng: 9.1897, priceTag: 'Gratis', time: 'Extra', move: '15 min M3/M2', visitDuration: '~45 min', visitMinutes: 45, desc: 'Skyline illuminato, giochi d’acqua e passerella su Corso Como per vedere la Milano contemporanea di notte.' },
  { id: 's-5', day: 2, order: 9, cat: 'sight', kind: 'sera', placeType: 'musei', zone: 'Giardini Montanelli', wikiTitle: 'Civico_planetario_Ulrico_Hoepli', priceKey: 'low', rating: 4.5, costAvg: 7.5, name: 'Civico Planetario Ulrico Hoepli (Spettacoli Serali)', address: 'Corso Venezia, 57, Milano', lat: 45.4737, lng: 9.2035, priceTag: '€5–€10', time: 'Extra', move: '15 min M3 + M1', visitDuration: '~1 ora', visitMinutes: 60, bookingUrl: 'https://lofficina.eu/', bookingLabel: 'Calendario & Biglietti', desc: 'Osservazione del cielo stellato e spettacoli serali sotto la cupola (verifica il calendario su lofficina.eu).' },
  { id: 's-6', day: 3, order: 7, cat: 'sight', kind: 'sera', placeType: 'parchi', zone: 'Ticinese · Navigli', wikiTitle: 'Colonne_di_San_Lorenzo', priceKey: 'free', rating: 4.6, costAvg: 0, name: 'Colonne di San Lorenzo & Alzaia Navigli di Sera', address: 'Corso di Porta Ticinese, 39, Milano', lat: 45.4583, lng: 9.1809, priceTag: 'Gratis', time: 'Extra', move: '15 min tram / piedi', visitDuration: '~1–1,5 ore', visitMinutes: 75, desc: 'Atmosfera vivace tra le colonne romane illuminate e passeggiata lungo i canali con le luci riflesse sull’acqua.' },
  { id: 's-7', day: 3, order: 8, cat: 'sight', kind: 'sera', placeType: 'musei', zone: 'Brera · Moscova', priceKey: 'low', rating: 4.4, costAvg: 10, name: 'Anteo Palazzo del Cinema (Film & Bistrot)', address: 'Via Milazzo, 9, Milano', lat: 45.4789, lng: 9.1844, priceTag: '€8–€12', time: 'Extra', move: '18 min M3/M2', visitDuration: '~2–2,5 ore', visitMinutes: 135, bookingUrl: 'https://www.spaziocinema.info/milano', bookingLabel: 'Orari & Biglietti Anteo', desc: 'Cinema d’essai storico con bistrot e libreria interni: ottima opzione al caldo se piove o si ha voglia di una serata tranquilla.' },

  // Luoghi Famosi & Iconici (Extra)
  { id: 'f-1', day: 3, order: 9, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Brera', wikiTitle: 'Pinacoteca_di_Brera', priceKey: 'mid', rating: 4.8, costAvg: 15, name: 'Pinacoteca di Brera', address: 'Via Brera, 28, Milano', lat: 45.4720, lng: 9.1879, priceTag: '€15', time: 'Extra', move: '15 min M3 + piedi', visitDuration: '~1,5–2 ore', visitMinutes: 105, bookingUrl: 'https://pinacotecabrera.org/', bookingLabel: 'Biglietti Pinacoteca', desc: 'Uno dei musei più importanti d’Italia (Mantegna, Caravaggio, Hayez). Chiusa il lunedì; prenotazione consigliata.' },
  { id: 'f-2', day: 1, order: 8, cat: 'sight', kind: 'sight', placeType: 'chiese', zone: 'Duomo · Centro', wikiTitle: 'Duomo_di_Milano', priceKey: 'mid', rating: 4.8, costAvg: 18, name: 'Duomo di Milano & Terrazze', address: 'Piazza del Duomo, Milano', lat: 45.4641, lng: 9.1919, priceTag: '€10–€26', time: 'Extra', move: '4 min M3 Crocetta → Duomo', visitDuration: '~1,5–2 ore', visitMinutes: 105, bookingUrl: 'https://www.duomomilano.it/prenota-una-visita-nel-duomo-di-milano/', bookingLabel: 'Prenota Duomo & Terrazze', desc: 'Il simbolo di Milano: visita interna della Cattedrale e salita sulle terrazze tra le guglie. Biglietto consigliato online.' },
  { id: 'f-3', day: 3, order: 10, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Santa Maria delle Grazie', wikiTitle: 'Ultima_Cena_(Leonardo)', priceKey: 'mid', rating: 4.9, costAvg: 15, name: 'Cenacolo Vinciano (L’Ultima Cena)', address: 'Piazza di Santa Maria delle Grazie, 2, Milano', lat: 45.4660, lng: 9.1709, priceTag: '€15', time: 'Extra', move: '20 min M3 + M1/M2', visitDuration: '~45 min (15 min in sala)', visitMinutes: 45, bookingUrl: 'https://cenacolovinciano.org/', bookingLabel: 'Prenotazione Obbligatoria', desc: 'Capolavoro di Leonardo da Vinci. Prenotazione obbligatoria con largo anticipo; chiuso il lunedì.' },
  { id: 'f-4', day: 2, order: 10, cat: 'sight', kind: 'sight', placeType: 'parchi', zone: 'Castello · Sempione', wikiTitle: 'Castello_Sforzesco', priceKey: 'free', rating: 4.7, costAvg: 0, name: 'Castello Sforzesco & Parco Sempione', address: 'Piazza Castello, Milano', lat: 45.4705, lng: 9.1793, priceTag: 'Gratis (cortili/parco) · €5 musei', time: 'Extra', move: '15 min M3 + M1', visitDuration: '~1,5–2 ore', visitMinutes: 100, bookingUrl: 'https://www.milanocastello.it/', bookingLabel: 'Info & Musei Castello', desc: 'Cortili e Parco Sempione fino all’Arco della Pace sempre gratuiti; i musei interni (Pietà Rondanini) sono chiusi il lunedì.' },
  { id: 'f-5', day: 3, order: 11, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Duomo · Centro', wikiTitle: 'Museo_del_Novecento', priceKey: 'low', rating: 4.5, costAvg: 5, name: 'Museo del Novecento', address: 'Piazza del Duomo, 8, Milano', lat: 45.4633, lng: 9.1903, priceTag: '€5', time: 'Extra', move: '4 min M3 → Duomo', visitDuration: '~1,5 ore', visitMinutes: 90, bookingUrl: 'https://www.museodelnovecento.org/', bookingLabel: 'Biglietti & Orari', desc: 'Arte del ’900 (Boccioni, Fontana, Pellizza da Volpedo) con vetrata panoramica su Piazza Duomo. Chiuso il lunedì.' },
  { id: 'f-6', day: 2, order: 11, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Porta Romana · Ripamonti', wikiTitle: 'Fondazione_Prada', priceKey: 'mid', rating: 4.5, costAvg: 15, name: 'Fondazione Prada', address: 'Largo Isarco, 2, Milano', lat: 45.4437, lng: 9.2054, priceTag: '€15', time: 'Extra', move: '12 min M3 → Lodi TIBB', visitDuration: '~2 ore', visitMinutes: 120, bookingUrl: 'https://www.fondazioneprada.org/', bookingLabel: 'Biglietti Fondazione Prada', desc: 'Complesso d’arte contemporanea progettato da Rem Koolhaas (Torre, Casa degli Spiriti, Bar Luce). Aperta anche il lunedì.' },
  { id: 'f-7', day: 2, order: 12, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Piazza della Scala', wikiTitle: 'Teatro_alla_Scala', priceKey: 'mid', rating: 4.8, costAvg: 12, name: 'Teatro alla Scala & Museo Teatrale', address: 'Via Filodrammatici, 2, Milano', lat: 45.4673, lng: 9.1895, priceTag: '€12', time: 'Extra', move: '6 min M3 → Duomo', visitDuration: '~1 ora', visitMinutes: 60, bookingUrl: 'https://www.museoscala.org/', bookingLabel: 'Biglietti Museo Scala', desc: 'Il tempio della lirica mondiale: museo e affaccio sui palchi della sala (quando non ci sono prove). Aperto anche il lunedì.' },
  { id: 'f-8', day: 2, order: 13, cat: 'sight', kind: 'sight', placeType: 'chiese', zone: 'Sant’Ambrogio', wikiTitle: 'Basilica_di_Sant%27Ambrogio', priceKey: 'free', rating: 4.8, costAvg: 0, name: 'Basilica di Sant’Ambrogio', address: 'Piazza Sant’Ambrogio, 15, Milano', lat: 45.4623, lng: 9.1754, priceTag: 'Gratis', time: 'Extra', move: '15 min M3 + M2', visitDuration: '~45 min', visitMinutes: 45, bookingUrl: 'https://www.basilicasantambrogio.it/', bookingLabel: 'Orari Basilica', desc: 'Capolavoro romanico e una delle chiese più antiche e importanti di Milano, con quadriportico e cripta. Aperta anche il lunedì.' },
  { id: 'f-9', day: 3, order: 12, cat: 'sight', kind: 'sight', placeType: 'cortili', zone: 'Monumentale', wikiTitle: 'Cimitero_monumentale_di_Milano', priceKey: 'free', rating: 4.7, costAvg: 0, name: 'Cimitero Monumentale', address: 'Piazzale Cimitero Monumentale, Milano', lat: 45.4856, lng: 9.1790, priceTag: 'Gratis', time: 'Extra', move: '20 min tram/M5', visitDuration: '~1,5 ore', visitMinutes: 90, bookingUrl: 'https://monumentale.comune.milano.it/', bookingLabel: 'Orari & Percorsi', desc: 'Vero museo scultoreo a cielo aperto tra Liberty e grandi architetture funerarie. Chiuso il lunedì.' },
  { id: 'f-10', day: 2, order: 14, cat: 'sight', kind: 'sight', placeType: 'musei', zone: 'Centro · Cordusio', wikiTitle: 'Pinacoteca_Ambrosiana', priceKey: 'mid', rating: 4.7, costAvg: 17, name: 'Pinacoteca Ambrosiana', address: 'Piazza Pio XI, 2, Milano', lat: 45.4635, lng: 9.1859, priceTag: '€17', time: 'Extra', move: '8 min M3 → Duomo', visitDuration: '~1,5 ore', visitMinutes: 90, bookingUrl: 'https://www.ambrosiana.it/', bookingLabel: 'Biglietti Ambrosiana', desc: 'Custodisce la Canestra di Caravaggio, il cartone di Raffaello e fogli originali del Codice Atlantico di Leonardo. Chiusa il mercoledì.' }
].map(p => ({ ...p, day: Number(p.day) }));

const DAY_META = {
  1: { title: 'Dom 3 Gen · Arrivo & Quadronno', color: '#4f46e5', alert: 'Arrivo alle 13:41. Check-in rapido e passeggiata leggera vicino a Crocetta.' },
  2: { title: 'Lun 4 Gen · Cortili & Brera Slow', color: '#059669', alert: 'Nota: molti musei civici sono chiusi il lunedì. Ottimo giorno per cortili e chiese.' },
  3: { title: 'Mar 5 Gen · Case-Museo & Navigli', color: '#d97706', alert: 'Musei aperti! Perfetto per Casa Boschi Di Stefano e tramonto ai Navigli.' },
  4: { title: 'Mer 6 Gen · Epifania & Partenza', color: '#e11d48', alert: 'Partenza mattina presto. Verifica gli orari festivi ATM per la linea M3.' }
};

const KIND_LABELS = {
  sight: '✨ Da visitare',
  sera: '🌙 Sera',
  colazione: '🥐 Colazione',
  pranzo: '🥪 Pranzo',
  cena: '🍝 Cena'
};

const PLACE_TYPES = {
  musei: { label: '🏛️ Musei & Cinema', icon: '🏛️', gradient: 'from-indigo-600 via-indigo-700 to-blue-700' },
  chiese: { label: '⛪ Chiese & Santuari', icon: '⛪', gradient: 'from-amber-600 via-orange-600 to-rose-700' },
  cortili: { label: '🏰 Cortili & Architettura', icon: '🏰', gradient: 'from-violet-600 via-purple-700 to-indigo-800' },
  parchi: { label: '🌿 Parchi & Passeggiate', icon: '🌿', gradient: 'from-emerald-600 via-teal-600 to-cyan-700' },
  esperienze: { label: '✨ Relax & Esperienze', icon: '✨', gradient: 'from-rose-600 via-pink-600 to-violet-700' }
};

const GEMINI_PRESETS = {
  generic: 'In base a questi dati, aiutami con: [scrivi qui la tua richiesta, es. alternative vicino a me / cambio programma / consigli pratici].',
  rain: 'Piove o fa molto freddo: suggeriscimi 2-3 alternative al chiuso (chiese, gallerie, mercati coperti, caffè storici) comode dalla zona attuale o da Crocetta/M3.',
  food: 'Consigliami un posto economico e verace (street food, forno o trattoria) aperto adesso vicino alla mia tappa/zona, senza trappole per turisti.',
  transit: 'Indicami il percorso più rapido con metro M3 / tram ATM (considerando eventuali orari festivi del 3 gen o Epifania 6 gen) per spostarmi da qui alla prossima tappa o tornare all’alloggio.',
  open: 'Considerando il giorno della settimana (attenzione alle chiusure del lunedì 4/1 e al festivo del 6/1), dimmi cosa è sicuramente aperto in questa fascia oraria.'
};

function buildGeminiPrompt(presetKey = 'generic', options = {}) {
  const ending = GEMINI_PRESETS[presetKey] || GEMINI_PRESETS.generic;
  const doneIds = Array.isArray(options.doneIds) ? options.doneIds : [];
  const gpsCoords = options.gpsCoords || null;

  const nowStr = new Date().toLocaleString('it-IT', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  });

  const doneNames = PLACES.filter(p => doneIds.includes(p.id)).map(p => p.name);
  const lines = [
    'Contesto rapido del mio viaggio a Milano (usalo come riferimento):',
    `- Momento attuale: ${nowStr}.`,
    '- Date e durata: 3–6 gennaio 2027 (3 notti). Arrivo dom 3/1 ore 13:41; partenza mer 6/1 mattina presto (Epifania, festivo).',
    '- Alloggio (base): Crocetta Charme, Corso di Porta Vigentina 36, Milano (zona Crocetta / Porta Romana, metro M3 Crocetta a 2 min a piedi).',
    '- Trasporti: Metro M3 sotto casa; biglietto ATM €2,20 / pass 3 giorni €15,50 (verifica orari festivi il 6/1).',
    '- Stile e vincoli: ritmi tranquilli, chicche nascoste, cortili, case-museo, street food e trattorie economiche/veraci. Attenzione ai musei civici chiusi lunedì 4/1.',
    '- Programma sintetico:',
    '  • Dom 3/1: Arrivo 13:41, Rotonda della Besana, Chiostri Statale, cena Trattoria de la Trebia.',
    '  • Lun 4/1: Cortili Quadrilatero/Palazzo Morando, Panzerotti Luini, Brera (solo cortili/passaggi), cena Osteria del Trenino.',
    '  • Mar 5/1: Casa Museo Boschi Di Stefano, Mercato Porta Venezia, Vicolo dei Lavandai/Navigli, cena Rosticceria Ticinese.',
    '  • Mer 6/1: Colazione sotto casa, eventuale Sant’Eustorgio (esterno), partenza mattina presto.',
    '  • Extra opzionali: San Bernardino alle Ossa, San Maurizio al Monastero Maggiore, Via Lincoln, Casa Galimberti.'
  ];

  if (doneNames.length) {
    lines.push(`- Tappe già fatte finora (${doneNames.length}): ${doneNames.join(', ')}.`);
  }

  if (gpsCoords && typeof gpsCoords.lat === 'number' && typeof gpsCoords.lng === 'number') {
    const lat = gpsCoords.lat.toFixed(5);
    const lng = gpsCoords.lng.toFixed(5);
    lines.push(`- Mia posizione GPS attuale: ${lat}, ${lng} (https://maps.google.com/?q=${lat},${lng}).`);
  }

  lines.push('', `Richiesta: ${ending}`);
  return lines.join('\n');
}

function gmapsPlaceUrl(place) {
  const query = encodeURIComponent(`${place.name}, ${place.address}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}

function gmapsBackToStayUrl() {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BASE_STAY.address)}&travelmode=transit`;
}

function gmapsDayRouteUrl(day) {
  const items = PLACES.filter(p => p.day === day && p.time !== 'Extra').sort((a, b) => a.order - b.order);
  if (!items.length) return gmapsPlaceUrl(BASE_STAY);
  const origin = encodeURIComponent(BASE_STAY.address);
  const destination = encodeURIComponent(`${items[items.length - 1].lat},${items[items.length - 1].lng}`);
  const waypoints = items.slice(0, -1).map(p => `${p.lat},${p.lng}`).join('|');
  let url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}&travelmode=walking`;
  if (waypoints) url += `&waypoints=${encodeURIComponent(waypoints)}`;
  return url;
}

function haversineMeters(lat1, lng1, lat2, lng2) {
  const R = 6371000;
  const toRad = d => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatDistance(meters) {
  if (meters < 1000) return `${Math.round(meters / 10) * 10} m`;
  return `${(meters / 1000).toFixed(1).replace('.', ',')} km`;
}
