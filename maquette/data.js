/* Scénario chiffré pour les maquettes BORNE.
   Prix, horaires et minutes sont illustratifs et cohérents entre eux.
   Ils ne décrivent pas une disponibilité réelle.
   Le calcul carbone est documenté dans le dossier. */
(function (root) {
  var FLIGHT_CO2 = 747;
  var TRAIN_CO2 = 27;
  var LODGING_CO2 = 48;

  var points = [
    {
      id: "catalunya",
      label: "Plaça de Catalunya",
      short: "Plaça de Catalunya",
      hint: "le centre historique, retenu si la personne ne précise pas",
    },
    {
      id: "barceloneta",
      label: "la Barceloneta",
      short: "la Barceloneta",
      hint: "la plage",
    },
    {
      id: "sagrada",
      label: "la Sagrada Família",
      short: "la Sagrada Família",
      hint: "le monument",
    },
  ];

  var packages = [
    {
      id: "granados-vol",
      lodging: "Casa Granados",
      kind: "Hôtel",
      area: "Eixample",
      pressure: "forte",
      access: true,
      stay: 520,
      transfer: 12,
      km: 1.1,
      times: { catalunya: 16, barceloneta: 28, sagrada: 18 },
      link: "Métro L2, arrêt Urquinaona, puis 4 min à pied",
      mode: "vol",
      carrier: "Vueling",
      when: "Samedi 7 h 25 – 9 h 10 · direct · retour dimanche 18 h 40",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 248,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à 5 jours avant · vol non échangeable",
    },
    {
      id: "call-vol",
      lodging: "Hostal del Call",
      kind: "Hostal",
      area: "Barri Gòtic",
      pressure: "très forte",
      access: false,
      accessNote: "Escalier raide, pas d’ascenseur",
      stay: 610,
      transfer: 12,
      km: 0.4,
      times: { catalunya: 8, barceloneta: 20, sagrada: 26 },
      link: "À pied, par les ruelles pavées",
      mode: "vol",
      carrier: "Transavia",
      when: "Samedi 11 h 40 – 13 h 25 · direct · retour dimanche 19 h 05",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 210,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel non remboursable · vol non échangeable",
    },
    {
      id: "gracia-vol",
      lodging: "Hotel del Sol",
      kind: "Hôtel",
      area: "Gràcia",
      pressure: "modérée",
      access: true,
      stay: 560,
      transfer: 12,
      km: 2.8,
      times: { catalunya: 22, barceloneta: 40, sagrada: 20 },
      link: "Métro L3, Fontana, puis 6 min à pied",
      mode: "vol",
      carrier: "Vueling",
      when: "Samedi 13 h 05 – 14 h 50 · direct · retour dimanche 17 h 15",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 268,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à 2 jours avant · vol non échangeable",
    },
    {
      id: "sants-vol",
      lodging: "Hotel Sants Estació",
      kind: "Hôtel",
      area: "Sants",
      pressure: "modérée",
      access: true,
      stay: 480,
      transfer: 8,
      km: 3.2,
      times: { catalunya: 14, barceloneta: 30, sagrada: 22 },
      link: "Métro L3 depuis Sants-Estació",
      mode: "vol",
      carrier: "Vueling",
      when: "Samedi 9 h 50 – 11 h 35 · direct · retour dimanche 20 h 10",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 240,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à 3 jours avant · vol non échangeable",
    },
    {
      id: "sants-train",
      lodging: "Hotel Sants Estació",
      kind: "Hôtel",
      area: "Sants",
      pressure: "modérée",
      access: true,
      stay: 480,
      transfer: 0,
      km: 3.2,
      times: { catalunya: 12, barceloneta: 28, sagrada: 20 },
      link: "5 min à pied depuis la gare de Sants, l’hôtel est en face",
      mode: "train",
      carrier: "TGV inOui puis AVE",
      when: "Samedi 9 h 42 – 16 h 28 · direct · retour dimanche 15 h 10",
      from: "Paris-Gare de Lyon",
      to: "Barcelone-Sants",
      transportPrice: 420,
      bag: "Bagages selon le tarif loisir, non détaillés dans cette maquette",
      cancel: "Échangeable avec frais selon le tarif · hôtel annulable jusqu’à 3 jours avant",
    },
    {
      id: "poblenou-vol",
      lodging: "Poblenou 88",
      kind: "Hôtel",
      area: "Poblenou",
      pressure: "plus faible",
      access: true,
      stay: 420,
      transfer: 12,
      km: 3.0,
      times: { catalunya: 34, barceloneta: 26, sagrada: 38 },
      link: "Tram T4 puis métro, compter le changement",
      mode: "vol",
      carrier: "Vueling",
      when: "Samedi 6 h 40 – 8 h 25 · direct · retour dimanche 21 h 00",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 190,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à la veille · vol non échangeable",
    },
    {
      id: "prat-vol",
      lodging: "Gate Hotel",
      kind: "Hôtel",
      area: "El Prat de Llobregat",
      pressure: "faible",
      access: true,
      stay: 280,
      transfer: 0,
      km: 12,
      times: { catalunya: 52, barceloneta: 55, sagrada: 50 },
      link: "Métro L9 depuis l’aéroport, puis correspondance",
      mode: "vol",
      carrier: "Transavia",
      when: "Samedi 21 h 10 – 22 h 55 · direct · retour dimanche 21 h 40",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 176,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à la veille · vol non échangeable",
    },
    {
      id: "marina-vol",
      lodging: "Marina 34",
      kind: "Hôtel",
      area: "Barceloneta",
      pressure: "très forte",
      access: false,
      accessNote: "Chambre sur cour intérieure, trois marches à l’entrée",
      stay: 690,
      transfer: 12,
      km: 1.6,
      times: { catalunya: 24, barceloneta: 6, sagrada: 32 },
      link: "Bus V15 ou 20 min à pied par le front de mer",
      mode: "vol",
      carrier: "Vueling",
      when: "Samedi 10 h 15 – 12 h 00 · direct · retour dimanche 16 h 30",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 230,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel non remboursable · vol non échangeable",
      boosted: true,
    },
    {
      id: "antoni-vol",
      lodging: "Sant Antoni 41",
      kind: "Hôtel",
      area: "Sant Antoni",
      pressure: "modérée",
      access: true,
      stay: 500,
      transfer: 12,
      km: 1.5,
      times: { catalunya: 31, barceloneta: 27, sagrada: 24 },
      link: "Métro L2, avec un changement",
      mode: "vol",
      carrier: "Transavia",
      when: "Samedi 8 h 15 – 10 h 00 · direct · retour dimanche 18 h 05",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 200,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à 2 jours avant · vol non échangeable",
    },
    {
      id: "sants-escale",
      lodging: "Hotel Sants Estació",
      kind: "Hôtel",
      area: "Sants",
      pressure: "modérée",
      access: true,
      stay: 480,
      transfer: 8,
      km: 3.2,
      times: { catalunya: 14, barceloneta: 30, sagrada: 22 },
      link: "Métro L3 depuis Sants-Estació",
      mode: "vol",
      carrier: "Transavia",
      when: "Samedi 6 h 10 – 12 h 40 · 1 escale à Lyon · retour dimanche 13 h 20",
      from: "Paris-Orly",
      to: "Barcelone-El Prat",
      transportPrice: 168,
      bag: "Une cabine par personne, incluse dans le prix affiché",
      cancel: "Hôtel annulable jusqu’à 3 jours avant · vol avec escale non échangeable",
    },
  ];

  function peopleOf(s) {
    var adults = s && s.adults ? Number(s.adults) : 2;
    var children = s && s.children ? Number(s.children) : 0;
    adults = Math.min(4, Math.max(1, adults));
    children = Math.min(3, Math.max(0, children));
    return { adults: adults, children: children, people: adults + children };
  }

  function quote(p, s) {
    var n = peopleOf(s);
    var perAdult = p.transportPrice / 2;
    var transport = Math.round(perAdult * n.adults + perAdult * 0.75 * n.children);
    var rooms = Math.max(1, Math.ceil(n.people / 2));
    var lodging = p.stay * rooms;
    var transfer = Math.round((p.transfer / 2) * n.people);
    var bag = s && s.bag ? 30 * n.people : 0;
    var breakfast = s && s.breakfast ? 12 * n.people * 4 : 0;
    var insurance = s && s.insurance ? 18 * n.people : 0;
    return {
      adults: n.adults,
      children: n.children,
      people: n.people,
      rooms: rooms,
      transport: transport,
      lodging: lodging,
      transfer: transfer,
      bag: bag,
      breakfast: breakfast,
      insurance: insurance,
      total: transport + lodging + transfer + bag + breakfast + insurance,
      nights: 4
    };
  }

  function price(p, s) {
    return quote(p, s).total;
  }

  function co2Parts(p, s) {
    var q = quote(p, s);
    var flightForTwo = (p.mode === "train" ? TRAIN_CO2 : FLIGHT_CO2) * (p.co2Factor || 1);
    var transport = Math.round((flightForTwo / 2) * q.people);
    var lodging = LODGING_CO2 * q.rooms;
    return {
      transport: transport,
      lodging: lodging,
      total: transport + lodging,
      people: q.people,
      rooms: q.rooms,
      factor: p.co2Factor || 1,
      mode: p.mode
    };
  }

  function co2(p, s) {
    return co2Parts(p, s).total;
  }

  function pointById(id) {
    return points.filter(function (item) { return item.id === id; })[0] || points[0];
  }

  var transferMins = {
    "granados-vol": 36,
    "call-vol": 40,
    "gracia-vol": 42,
    "sants-vol": 28,
    "sants-train": 5,
    "sants-escale": 28,
    "poblenou-vol": 34,
    "prat-vol": 4,
    "marina-vol": 40,
    "antoni-vol": 38
  };
  var facts = {
    "granados-vol": { stops: 0, arriveHour: 9, flexible: true },
    "call-vol": { stops: 0, arriveHour: 13, flexible: false },
    "gracia-vol": { stops: 0, arriveHour: 15, flexible: true },
    "sants-vol": { stops: 0, arriveHour: 11, flexible: true },
    "sants-train": { stops: 0, arriveHour: 16, flexible: true },
    "sants-escale": { stops: 1, arriveHour: 13, flexible: true, co2Factor: 1.18 },
    "poblenou-vol": { stops: 0, arriveHour: 8, flexible: true },
    "prat-vol": { stops: 0, arriveHour: 23, flexible: true },
    "marina-vol": { stops: 0, arriveHour: 12, flexible: false },
    "antoni-vol": { stops: 0, arriveHour: 10, flexible: true }
  };
  packages.forEach(function (p) {
    var fact = facts[p.id] || {};
    p.transferMin = transferMins[p.id];
    p.stops = fact.stops || 0;
    p.arriveHour = fact.arriveHour || 12;
    p.flexible = !!fact.flexible;
    p.co2Factor = fact.co2Factor || 1;
  });

  var sheets = {
    "granados-vol": { stars: 3, score: "8,2", reviews: 412, address: "Carrer de Pau Claris 118, Eixample, 08009 Barcelone", room: "Chambre double, lit 160 cm", checkin: "À partir de 15 h", checkout: "Jusqu’à 11 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Salle de bain privée"] },
    "call-vol": { stars: 2, score: "8,7", reviews: 960, address: "Carrer de Sant Domènec del Call 4, Barri Gòtic, 08002 Barcelone", room: "Chambre double mansardée", checkin: "À partir de 14 h", checkout: "Jusqu’à 10 h 30", amenities: ["Wi-Fi", "Salle de bain privée", "Vue ruelle"] },
    "gracia-vol": { stars: 3, score: "8,5", reviews: 288, address: "Carrer de Verdi 42, Gràcia, 08012 Barcelone", room: "Chambre double côté cour", checkin: "À partir de 15 h", checkout: "Jusqu’à 11 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Terrasse"] },
    "sants-vol": { stars: 3, score: "8,1", reviews: 640, address: "Carrer de Numància 5, Sants, 08029 Barcelone", room: "Chambre double côté gare", checkin: "À partir de 15 h", checkout: "Jusqu’à 12 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Bagagerie"] },
    "sants-train": { stars: 3, score: "8,1", reviews: 640, address: "Carrer de Numància 5, Sants, 08029 Barcelone", room: "Chambre double côté gare", checkin: "À partir de 15 h", checkout: "Jusqu’à 12 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Bagagerie"] },
    "sants-escale": { stars: 3, score: "8,1", reviews: 640, address: "Carrer de Numància 5, Sants, 08029 Barcelone", room: "Chambre double côté gare", checkin: "À partir de 15 h", checkout: "Jusqu’à 12 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Bagagerie"] },
    "poblenou-vol": { stars: 3, score: "8,4", reviews: 190, address: "Carrer de Pujades 88, Poblenou, 08005 Barcelone", room: "Chambre double, étage 2", checkin: "À partir de 15 h", checkout: "Jusqu’à 11 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Vélo en location"] },
    "prat-vol": { stars: 3, score: "7,6", reviews: 1104, address: "Plaça de la Volateria, El Prat de Llobregat, 08820", room: "Chambre double insonorisée", checkin: "À partir de 14 h", checkout: "Jusqu’à 12 h", amenities: ["Wi-Fi", "Climatisation", "Navette aéroport", "Ascenseur"] },
    "marina-vol": { stars: 4, score: "8,9", reviews: 1502, address: "Passeig de Joan de Borbó 34, Barceloneta, 08003 Barcelone", room: "Chambre double vue latérale mer", checkin: "À partir de 15 h", checkout: "Jusqu’à 11 h", amenities: ["Wi-Fi", "Climatisation", "Salle de bain", "Coffre"] },
    "antoni-vol": { stars: 3, score: "8,0", reviews: 356, address: "Carrer de Manso 41, Sant Antoni, 08015 Barcelone", room: "Chambre double, lit 140 cm", checkin: "À partir de 15 h", checkout: "Jusqu’à 11 h", amenities: ["Wi-Fi", "Climatisation", "Ascenseur", "Réception 24 h"] }
  };
  packages.forEach(function (p) { p.sheet = sheets[p.id]; });

  function byId(id) {
    return packages.filter(function (p) { return p.id === id; })[0] || null;
  }

  function defaultState() {
    return {
      budget: 900,
      maxMin: 30,
      point: "catalunya",
      carbonOn: false,
      carbon: 200,
      access: false,
      calm: false,
      sort: "price",
      adults: 2,
      children: 0,
      bag: false,
      breakfast: false,
      directOnly: false,
      flexible: false,
      minScore: 0,
      minStars: 0,
      area: "",
      insurance: false,
      depart: "2027-04-12",
      retour: "2027-04-16"
    };
  }

  function datesOk(s) {
    return s.depart === "2027-04-12" && s.retour === "2027-04-16";
  }

  function scoreOf(p) {
    if (!p.sheet || !p.sheet.score) return 0;
    return Number(String(p.sheet.score).replace(",", "."));
  }

  function fails(p, s) {
    var reasons = [];
    var total = price(p, s);
    var minutes = p.times[s.point];
    if (!datesOk(s)) reasons.push({ key: "dates" });
    if (total > s.budget) reasons.push({ key: "budget", need: total, overflow: total - s.budget });
    if (minutes > s.maxMin) reasons.push({ key: "time", need: minutes, overflow: minutes - s.maxMin });
    if (s.carbonOn && co2(p, s) > s.carbon) reasons.push({ key: "carbon", need: co2(p, s), overflow: co2(p, s) - s.carbon });
    if (s.access && !p.access) reasons.push({ key: "access" });
    if (s.calm && p.pressure === "très forte") reasons.push({ key: "pressure" });
    if (s.directOnly && p.stops > 0) reasons.push({ key: "stops" });
    if (s.flexible && !p.flexible) reasons.push({ key: "flexible" });
    if (s.arriveBy && p.arriveHour > s.arriveBy) reasons.push({ key: "arrive", need: p.arriveHour });
    if (s.minScore && scoreOf(p) < Number(s.minScore)) reasons.push({ key: "score", need: scoreOf(p) });
    if (s.minStars && p.sheet && p.sheet.stars < Number(s.minStars)) reasons.push({ key: "stars", need: p.sheet.stars });
    if (s.area && p.area !== s.area) reasons.push({ key: "area" });
    return reasons;
  }

  function saveState(s) {
    try {
      var base = defaultState();
      var payload = {};
      Object.keys(base).forEach(function (key) {
        payload[key] = s[key] !== undefined ? s[key] : base[key];
      });
      sessionStorage.setItem("borne-cadre", JSON.stringify(payload));
    } catch (e) {}
  }

  function loadState() {
    try {
      var raw = sessionStorage.getItem("borne-cadre");
      if (!raw) return null;
      var saved = JSON.parse(raw);
      var base = defaultState();
      Object.keys(base).forEach(function (key) {
        if (saved[key] !== undefined) base[key] = saved[key];
      });
      return base;
    } catch (e) {
      return null;
    }
  }

  function saveParty(party) {
    try { sessionStorage.setItem("borne-party", JSON.stringify(party)); } catch (e) {}
  }

  function loadParty() {
    try {
      var raw = sessionStorage.getItem("borne-party");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  root.BORNE = {
    scenario: {
      travelers: "2 adultes",
      fromCity: "Paris",
      toCity: "Barcelone",
      dates: "12–16 avril",
      nights: 4,
    },
    points: points,
    packages: packages,
    FLIGHT_CO2: FLIGHT_CO2,
    TRAIN_CO2: TRAIN_CO2,
    LODGING_CO2: LODGING_CO2,
    price: price,
    quote: quote,
    co2: co2,
    co2Parts: co2Parts,
    pointById: pointById,
    byId: byId,
    defaultState: defaultState,
    datesOk: datesOk,
    fails: fails,
    scoreOf: scoreOf,
    saveState: saveState,
    loadState: loadState,
    saveParty: saveParty,
    loadParty: loadParty,
  };
})(typeof window !== "undefined" ? window : globalThis);
