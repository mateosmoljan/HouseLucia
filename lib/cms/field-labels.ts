export type FieldCopy = { label: string; hint?: string };

const groups: Record<string, string> = {
  Titles: "Naslovi stranica",
  Buttons: "Galerija · gumbi",
  Navigation: "Izbornik",
  HeaderSwiper: "Početna · velike fotografije",
  About: "Početna · uvod",
  Distances: "Početna · udaljenosti",
  DistanceKm: "Početna · kilometri",
  Acommodation: "Početna · kartica kuće",
  Photogalleries: "Početna · odabir fotografija",
  Tourist_Guide: "Početna · što posjetiti",
  Send_Message: "Početna · poziv na upit",
  Faq: "Početna · pitanja",
  Ui: "Poveznice i pomoć",
  Seo: "SEO",
  Villa_Description: "Kuća · opis",
  Villa_Features: "Kuća · sadržaji",
  Categorization: "Kuća · kartice",
  CategorizationValues: "Kuća · vrijednosti kartica",
  Villa_BookStay: "Kuća · cijena",
  Pricelist: "Cijene · tekst",
  PriceTable: "Cijene · zaglavlje tablice",
  PriceRows: "Cijene · retci",
  Payment_conditions: "Cijene · uvjeti plaćanja",
  How_Reserve: "Cijene · kako rezervirati",
  Lightbox: "Galerija · preglednik fotografija",
  Environs: "Lokacija · tekst",
  Events: "Događaji",
  Contact: "Kontakt",
  Footer: "Podnožje",
  Calendar: "Kalendar",
  Fixed: "Natpisi na stranici",
  Map_Location: "Lokacija · dodatni naslov",
  Availability_Calendar: "Kalendar · dodatni naslov",
};

const exact: Record<string, FieldCopy> = {
  "Titles.home_heading": {
    label: "Početna · Naslov stranice",
    hint: "Veliki naslov odmah ispod fotografija na početnoj.",
  },
  "Titles.house_page_title": {
    label: "Kuća · Naslov stranice",
    hint: "Glavni naslov iznad galerije na stranici kuće.",
  },
  "Titles.map_heading": {
    label: "Lokacija · Naslov iznad karte",
    hint: "Naslov u prozoru s kartom.",
  },
  "Titles.Availability_Calendar": {
    label: "Kuća · Naslov kalendara",
    hint: "Naslov iznad kalendara dostupnosti.",
  },
  "Titles.calendar_subtitle": {
    label: "Kalendar · Podnaslov ispod kalendara",
    hint: "Kratki natpis ispod naslova kalendara.",
  },
  "Titles.Price_list": { label: "Cijene · Naslov stranice" },
  "Titles.Photogallery": { label: "Galerija · Naslov stranice" },
  "Titles.Surrondings": { label: "Lokacija · Naslov stranice" },
  "Titles.Surrondings_sub": {
    label: "Galerija · Natpis iznad Vodnjana",
    hint: "Mali natpis iznad druge mreže fotografija.",
  },
  "Buttons.Show_Gallery": { label: "Galerija · Gumb za sve fotografije" },
  "HeaderSwiper.button": { label: "Početna · Gumb na velikoj fotografiji" },
  "About.title": { label: "Početna · Mali naslov uvoda" },
  "About.des": { label: "Početna · Prvi odlomak o kući" },
  "About.des2": { label: "Početna · Drugi odlomak o kući" },
  "About.the_space.title": { label: "Početna · Naslov o prostoru" },
  "About.the_space.des": { label: "Početna · Tekst o prvom stanu" },
  "About.the_space.des2": { label: "Početna · Tekst o drugom stanu" },
  "About.guest_access.title": { label: "Početna · Naslov što gosti koriste" },
  "About.guest_access.des": { label: "Početna · Popis što gosti koriste" },
  "About.locations.title": { label: "Početna · Naslov što posjetiti" },
  "Distances.title": { label: "Početna · Naslov udaljenosti" },
  "Distances.button": { label: "Početna · Gumb za kartu" },
  "Acommodation.subtitle": { label: "Početna · Mali natpis iznad kartice" },
  "Acommodation.title": { label: "Početna · Naslov iznad kartice kuće" },
  "Acommodation.card_title": { label: "Početna · Naslov kartice s kućom" },
  "Acommodation.card_des": { label: "Početna · Opis na kartici kuće" },
  "Acommodation.card_des2": { label: "Početna · Natpis prije cijene" },
  "Acommodation.card_des3": { label: "Početna · Natpis poslije cijene" },
  "Photogalleries.subtitle": { label: "Početna · Mali natpis iznad fotografija" },
  "Photogalleries.title": { label: "Početna · Naslov iznad fotografija" },
  "Photogalleries.button": { label: "Početna · Gumb prema galeriji" },
  "Tourist_Guide.subtitle": { label: "Početna · Mali natpis vodiča" },
  "Tourist_Guide.title": { label: "Početna · Naslov vodiča" },
  "Send_Message.des": { label: "Početna · Tekst poziva na upit" },
  "Send_Message.button": { label: "Početna · Gumb za poruku" },
  "Faq.heading": { label: "Početna · Naslov pitanja" },
  "Villa_Description.des": { label: "Kuća · Uvodni opis" },
  "Villa_Description.subtitle": { label: "Kuća · Naslov o prostoru" },
  "Villa_Description.des2": { label: "Kuća · Tekst o stanovima" },
  "Villa_Description.subtitle2": { label: "Kuća · Naslov što je gostima dostupno" },
  "Villa_Description.des3": { label: "Kuća · Popis što je gostima dostupno" },
  "Villa_Features.title": { label: "Kuća · Naslov sadržaja" },
  "Villa_Features.title2": { label: "Kuća · Naslov prozora sa sadržajima" },
  "Villa_Features.title3": { label: "Kuća · Skupina kupaonica" },
  "Villa_Features.title4": { label: "Kuća · Skupina spavaćih soba" },
  "Villa_Features.title5": { label: "Kuća · Skupina zabave" },
  "Villa_Features.title6": { label: "Kuća · Skupina za obitelj" },
  "Villa_Features.title7": { label: "Kuća · Skupina grijanja" },
  "Villa_Features.title8": { label: "Kuća · Skupina sigurnosti" },
  "Villa_Features.title9": { label: "Kuća · Skupina interneta" },
  "Villa_Features.title10": { label: "Kuća · Skupina kuhinje" },
  "Villa_Features.title11": { label: "Kuća · Skupina vanjskog prostora" },
  "Villa_Features.title12": { label: "Kuća · Skupina parkiranja" },
  "Villa_Features.title13": { label: "Kuća · Skupina usluga" },
  "Villa_Features.title14": { label: "Kuća · Što nije uključeno" },
  "Villa_Features.button": { label: "Kuća · Gumb za sve sadržaje" },
  "Villa_BookStay.des": { label: "Kuća · Riječ prije cijene" },
  "Villa_BookStay.des2": { label: "Kuća · Riječ poslije cijene" },
  "Villa_BookStay.button": { label: "Kuća · Gumb za rezervaciju" },
  "Pricelist.title": { label: "Cijene · Naslov bloka" },
  "Pricelist.subtitle": { label: "Cijene · Napomena ispod naslova" },
  "Pricelist.list.des": { label: "Cijene · Uvodni odlomak" },
  "Pricelist.list.des2": { label: "Cijene · Završni odlomak" },
  "Pricelist.list.inner_list.item1": { label: "Cijene · Stavka o cijeni noći" },
  "Pricelist.list.inner_list.item2": { label: "Cijene · Stavka o popustu" },
  "Pricelist.list.inner_list.item3": { label: "Cijene · Stavka o minimalnom boravku" },
  "Pricelist.list.inner_list.item4": { label: "Cijene · Stavka što je uključeno" },
  "PriceTable.title": { label: "Cijene · Zaglavlje razdoblja" },
  "PriceTable.title2": { label: "Cijene · Zaglavlje cijene" },
  "PriceTable.title3": { label: "Cijene · Zaglavlje osoba" },
  "PriceTable.title4": { label: "Cijene · Zaglavlje minimalnog boravka" },
  "Payment_conditions.subtitle": { label: "Cijene · Mali natpis uvjeta" },
  "Payment_conditions.title": { label: "Cijene · Naslov uvjeta" },
  "Payment_conditions.des": { label: "Cijene · Napomena o boravišnoj pristojbi" },
  "Payment_conditions.des2": { label: "Cijene · Tekst o predujmu" },
  "Payment_conditions.des3": { label: "Cijene · Tekst o depozitu" },
  "Payment_conditions.des4": { label: "Cijene · Tekst o otkazivanju" },
  "Payment_conditions.des5": { label: "Cijene · Tekst o dolasku i odlasku" },
  "Payment_conditions.des6": { label: "Cijene · Tekst o kućnim ljubimcima" },
  "Payment_conditions.title2": { label: "Cijene · Naslov načina plaćanja" },
  "How_Reserve.subtitle": { label: "Cijene · Mali natpis rezervacije" },
  "How_Reserve.title": { label: "Cijene · Naslov kako rezervirati" },
  "How_Reserve.steps.title": { label: "Cijene · Prvi korak, naslov" },
  "How_Reserve.steps.des": { label: "Cijene · Prvi korak, tekst" },
  "How_Reserve.steps.title2": { label: "Cijene · Drugi korak, naslov" },
  "How_Reserve.steps.des2": { label: "Cijene · Drugi korak, tekst" },
  "How_Reserve.steps.subtitle": { label: "Cijene · Natpis bankovnog prijenosa" },
  "How_Reserve.steps.span": { label: "Cijene · Oznaka vlasnika računa" },
  "How_Reserve.steps.span2": { label: "Cijene · Oznaka adrese" },
  "How_Reserve.steps.span3": { label: "Cijene · Oznaka banke" },
  "How_Reserve.steps.title3": { label: "Cijene · Treći korak, naslov" },
  "How_Reserve.steps.des3": { label: "Cijene · Treći korak, tekst" },
  "Environs.title": { label: "Lokacija · Naslov stranice" },
  "Environs.des": { label: "Lokacija · Uvod o Vodnjanu" },
  "Environs.button": { label: "Lokacija · Gumb za kartu" },
  "Environs.title2": { label: "Lokacija · Naslov kako doći" },
  "Environs.des2": { label: "Lokacija · Tekst kako doći" },
  "Environs.subtitle": { label: "Lokacija · Naslov atrakcija" },
  "Events.title": { label: "Događaji · Naslov stranice" },
  "Events.vintageTitle": { label: "Događaji · Naslov o oldtimeru" },
  "Events.vintageBody": { label: "Događaji · Tekst o oldtimeru" },
  "Events.largerTitle": { label: "Događaji · Naslov većih događaja" },
  "Events.marqueeTitle": { label: "Događaji · Naslov o šatoru" },
  "Events.closing": { label: "Događaji · Završna rečenica" },
  "Events.button": { label: "Događaji · Gumb za upit" },
  "Contact.title": { label: "Kontakt · Naslov stranice" },
  "Footer.year": { label: "Podnožje · Godina i naziv" },
  "Footer.rights": { label: "Podnožje · Autorska prava" },
  "Footer.created_by": { label: "Podnožje · Potpis izrade" },
  "Footer.Discover.title": { label: "Podnožje · Naslov poveznica" },
  "Footer.Discover.list.Pula": { label: "Podnožje · Poveznica Vodnjan" },
  "Footer.Discover.list.Guide": { label: "Podnožje · Poveznica turističkog vodiča" },
  "Footer.Contact_Us.title": { label: "Podnožje · Naslov kontakta" },
  "Navigation.navLinksButton": { label: "Izbornik · Gumb za rezervaciju" },
  "Lightbox.close": { label: "Galerija · Gumb za zatvaranje" },
  "Lightbox.next": { label: "Galerija · Sljedeća fotografija" },
  "Lightbox.previous": { label: "Galerija · Prethodna fotografija" },
  "Lightbox.dialog": { label: "Galerija · Naziv prozora" },
  "Lightbox.fullscreen": { label: "Galerija · Cijeli zaslon" },
  "Ui.skip": { label: "Pomoć · Preskoči na sadržaj" },
  "Ui.faqIntro": { label: "Početna · Uvod iznad pitanja" },
  "Ui.exploreLabel": { label: "Početna · Naziv poveznica ispod uvoda" },
  "Ui.photoIntro": { label: "Galerija · Uvod ispod naslova" },
  "Ui.inquiryBook": { label: "Telefon · Gumb za upit" },
  "Ui.inquiryEmail": { label: "Telefon · Gumb za e-poštu" },
  "Ui.home": { label: "Putanja · Riječ početna" },
  "Fixed.brandHouse": { label: "Izbornik · Riječ House u logotipu" },
  "Fixed.brandLucia": { label: "Izbornik · Riječ Lucia u logotipu" },
  "Fixed.logoAlt": { label: "Izbornik · Opis logotipa" },
  "Fixed.houseGalleryKicker": { label: "Galerija · Mali natpis House Lucia" },
  "Fixed.houseGalleryTitle": { label: "Galerija · Naslov mreže House Lucia" },
  "Fixed.nightPrice": { label: "Početna · Iznos na kartici kuće" },
  "Fixed.calendarTitle": { label: "Kalendar · Naslov iznad mjeseci" },
  "Fixed.sslAlt": { label: "Podnožje · Opis znaka sigurnosti" },
  "Fixed.contact.nameLabel": { label: "Kontakt · Polje ime" },
  "Fixed.contact.emailLabel": { label: "Kontakt · Polje e-pošta" },
  "Fixed.contact.invalidEmail": { label: "Kontakt · Poruka o krivoj e-pošti" },
  "Fixed.contact.inquiryLabel": { label: "Kontakt · Polje upit" },
  "Fixed.contact.disclaimer": { label: "Kontakt · Napomena ispod obrasca" },
  "Fixed.contact.send": { label: "Kontakt · Gumb za slanje" },
  "Fixed.contact.sent": { label: "Kontakt · Poruka da je poslano" },
  "Fixed.contact.holidayHome": { label: "Kontakt · Polje kuća" },
  "Fixed.contact.holidayHomeValue": { label: "Kontakt · Vrijednost polja kuća" },
  "Fixed.contact.holidayHomeOption": { label: "Kontakt · Jedina kuća u popisu" },
  "Fixed.contact.adults": { label: "Kontakt · Polje odrasli" },
  "Fixed.contact.children": { label: "Kontakt · Polje djeca" },
  "Fixed.contact.arrival": { label: "Kontakt · Polje dolazak" },
  "Fixed.contact.departure": { label: "Kontakt · Polje odlazak" },
  "Fixed.contact.personName": { label: "Kontakt · Ime vlasnice" },
  "Fixed.contact.role": { label: "Kontakt · Uloga ispod imena" },
  "Fixed.contact.addressLabel": { label: "Kontakt · Riječ adresa" },
  "Fixed.contact.address": { label: "Kontakt · Adresa" },
  "Fixed.contact.emailWord": { label: "Kontakt · Riječ e-pošta" },
  "Fixed.contact.email": { label: "Kontakt · Adresa e-pošte" },
  "Fixed.contact.weSpeak": { label: "Kontakt · Riječ jezici" },
  "Fixed.contact.languages": { label: "Kontakt · Popis jezika" },
  "Fixed.footer.personName": { label: "Podnožje · Ime" },
  "Fixed.footer.address": { label: "Podnožje · Adresa" },
  "Fixed.footer.email": { label: "Podnožje · E-pošta" },
  "Fixed.footer.facebook": { label: "Podnožje · Facebook" },
  "Fixed.footer.instagram": { label: "Podnožje · Instagram" },
  "Seo.home.title": { label: "SEO · Početna, naslov" },
  "Seo.home.description": { label: "SEO · Početna, opis" },
  "Seo.home.crumb": { label: "SEO · Početna, naziv u putanji" },
  "Seo.house.title": { label: "SEO · Kuća, naslov" },
  "Seo.house.description": { label: "SEO · Kuća, opis" },
  "Seo.house.crumb": { label: "SEO · Kuća, naziv u putanji" },
  "Seo.pricelist.title": { label: "SEO · Cijene, naslov" },
  "Seo.pricelist.description": { label: "SEO · Cijene, opis" },
  "Seo.pricelist.crumb": { label: "SEO · Cijene, naziv u putanji" },
  "Seo.photogallery.title": { label: "SEO · Galerija, naslov" },
  "Seo.photogallery.description": { label: "SEO · Galerija, opis" },
  "Seo.photogallery.crumb": { label: "SEO · Galerija, naziv u putanji" },
  "Seo.surroundings.title": { label: "SEO · Lokacija, naslov" },
  "Seo.surroundings.description": { label: "SEO · Lokacija, opis" },
  "Seo.surroundings.crumb": { label: "SEO · Lokacija, naziv u putanji" },
  "Seo.events.title": { label: "SEO · Događaji, naslov" },
  "Seo.events.description": { label: "SEO · Događaji, opis" },
  "Seo.events.crumb": { label: "SEO · Događaji, naziv u putanji" },
  "Seo.contact.title": { label: "SEO · Kontakt, naslov" },
  "Seo.contact.description": { label: "SEO · Kontakt, opis" },
  "Seo.contact.crumb": { label: "SEO · Kontakt, naziv u putanji" },
};

const numbered: Record<string, string> = {
  "HeaderSwiper.titles": "Početna · Naslov fotografije",
  "HeaderSwiper.descriptions": "Početna · Tekst na fotografiji",
  "About.locations.des": "Početna · Stavka što posjetiti",
  "Distances.place": "Početna · Mjesto u popisu udaljenosti",
  "DistanceKm": "Početna · Udaljenost u kilometrima",
  "Tourist_Guide.image_des": "Početna · Opis izleta",
  "Navigation.navlinks": "Izbornik · Stavka",
  "Categorization.title": "Kuća · Naziv kartice",
  "CategorizationValues": "Kuća · Vrijednost kartice",
  "Villa_Features.card.title": "Kuća · Naziv sadržaja",
  "Villa_Features.card.des": "Kuća · Opis sadržaja",
  "Events.intro": "Događaji · Uvodni odlomak",
  "Events.occasions": "Događaji · Povod",
  "Events.largerBody": "Događaji · Odlomak o većim događajima",
  "Events.marqueeBody": "Događaji · Odlomak o šatoru",
  "Events.imageAlt": "Događaji · Opis fotografije",
  "Faq.items": "Početna · Pitanje",
  "Ui.explore": "Početna · Poveznica",
  "Fixed.payments": "Cijene · Način plaćanja",
  "PriceRows": "Cijene · Redak tablice",
  "Calendar": "Kalendar · Naziv",
};

const calendarNames = [
  "siječanj",
  "veljača",
  "ožujak",
  "travanj",
  "svibanj",
  "lipanj",
  "srpanj",
  "kolovoz",
  "rujan",
  "listopad",
  "studeni",
  "prosinac",
  "zauzeto",
  "prijava",
  "odjava",
  "poništi",
  "natrag",
  "dalje",
];

export function groupTitle(key: string) {
  return groups[key] ?? "Ostali natpisi";
}

export function fieldCopy(path: string[]): FieldCopy {
  const joined = path.join(".");
  const known = exact[joined];
  if (known) return known;

  const index = [...path].reverse().find((part) => /^\d+$/.test(part));
  const number = index === undefined ? undefined : Number(index) + 1;
  const parent = path.filter((part) => !/^\d+$/.test(part)).join(".");

  if (parent === "Faq.items" && path.at(-1) === "question") {
    return { label: `Početna · Pitanje ${number}` };
  }
  if (parent === "Faq.items" && path.at(-1) === "answer") {
    return { label: `Početna · Odgovor ${number}` };
  }
  if (parent === "Ui.explore" && path.at(-1) === "label") {
    return { label: `Početna · Tekst poveznice ${number}` };
  }
  if (parent === "Ui.explore" && path.at(-1) === "href") {
    return { label: `Početna · Adresa poveznice ${number}`, hint: "Ne mijenjajte adresu osim ako stranica postoji." };
  }
  if (parent.startsWith("PriceRows") && path.at(-1) === "period") {
    return { label: `Cijene · Razdoblje u retku ${number}` };
  }
  if (parent.startsWith("PriceRows") && path.at(-1) === "price") {
    return { label: `Cijene · Iznos u retku ${number}` };
  }
  if (parent.startsWith("PriceRows") && path.at(-1) === "persons") {
    return { label: `Cijene · Broj osoba u retku ${number}` };
  }
  if (parent.startsWith("PriceRows") && path.at(-1) === "stay") {
    return { label: `Cijene · Minimalni boravak u retku ${number}` };
  }
  if (parent === "Calendar" && number) {
    return { label: `Kalendar · ${calendarNames[number - 1] ?? "natpis"}` };
  }
  if (parent === "Contact.Contact_Form" || parent === "Contact.Contact_Info") {
    return { label: `Kontakt · ${contactName(path.at(-1) || "")}` };
  }

  const series = numbered[parent];
  if (series && number) return { label: `${series} ${number}` };
  if (series) return { label: series };

  const group = groups[path[0]] ?? "Stranica";
  return { label: `${group} · natpis ${path.slice(1).filter((part) => !/^\d+$/.test(part)).join(" ") || "tekst"}` };
}

function contactName(key: string) {
  const names: Record<string, string> = {
    name: "naziv polja ime",
    email: "naziv polja e-pošta",
    phone: "naziv polja telefon",
    home: "naziv polja kuća",
    adults: "naziv polja odrasli",
    children: "naziv polja djeca",
    arrival: "naziv polja dolazak",
    departure: "naziv polja odlazak",
    message: "naziv polja poruka",
    des: "napomena obrasca",
    button: "gumb slanja",
    sent: "poruka uspjeha",
    contact_person: "uloga osobe",
    mobile: "mobitel",
    address: "adresa",
    we_speak: "jezici",
    title: "naslov",
  };
  return names[key] ?? "natpis";
}
