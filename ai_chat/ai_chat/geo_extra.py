"""Davlatlar haqida qo'shimcha ma'lumot: shaharlar, viloyatlar (hududlar), mashhur joylar.

Mashhur davlatlar uchun tayyor (internetsiz ishlaydi). Qolganlari uchun ulangan AI modeldan so'raladi va bazada saqlanadi.
Mashhur joylar: (ko'rinadigan nom, Vikipediya maqola nomi) — rasm Vikipediyadan olinadi.
"""

def _p(*names):
    return [(n, n) if isinstance(n, str) else n for n in names]


GEO = {
    "UZ": {
        "cities": ["Toshkent", "Samarqand", "Buxoro", "Xiva", "Namangan", "Andijon", "Farg'ona", "Nukus", "Qarshi", "Termiz"],
        "regions": ["Toshkent shahri", "Toshkent viloyati", "Andijon viloyati", "Buxoro viloyati", "Farg'ona viloyati", "Jizzax viloyati",
                    "Namangan viloyati", "Navoiy viloyati", "Qashqadaryo viloyati", "Samarqand viloyati", "Sirdaryo viloyati",
                    "Surxondaryo viloyati", "Xorazm viloyati", "Qoraqalpog'iston Respublikasi"],
        "places": _p(("Registon maydoni", "Registan"), ("Shohizinda", "Shah-i-Zinda"), ("Go'ri Amir", "Gur-e-Amir"),
                     ("Poyi Kalon", "Po-i-Kalyan"), ("Ark qal'asi (Buxoro)", "Ark of Bukhara"), ("Ichan Qal'a (Xiva)", "Itchan Kala"),
                     ("Bibixonim masjidi", "Bibi-Khanym Mosque"), ("Toshkent teleminorasi", "Tashkent Television Tower")),
    },
    "KZ": {
        "cities": ["Astana", "Almaty", "Shymkent", "Karaganda", "Aktobe", "Atyrau", "Turkistan", "Aktau"],
        "regions": ["Abai", "Akmola", "Aktobe", "Almaty", "Atyrau", "East Kazakhstan", "Jambyl", "Jetisu", "Karaganda", "Kostanay", "Kyzylorda",
                    "Mangystau", "North Kazakhstan", "Pavlodar", "Turkistan", "Ulytau", "West Kazakhstan", "Astana (city)", "Almaty (city)", "Shymkent (city)"],
        "places": _p("Baiterek", "Khan Shatyr", "Charyn Canyon", "Big Almaty Lake", ("Yassaviy maqbarasi", "Mausoleum of Khoja Ahmed Yasawi"), "Baikonur Cosmodrome", "Medeu"),
    },
    "KG": {
        "cities": ["Bishkek", "Osh", "Jalal-Abad", "Karakol", "Naryn", "Talas", "Batken"],
        "regions": ["Batken", "Chuy", "Issyk-Kul", "Jalal-Abad", "Naryn", "Osh", "Talas", "Bishkek (city)", "Osh (city)"],
        "places": _p("Issyk-Kul", "Ala Archa National Park", "Burana Tower", "Song-Kul", "Sulayman Mountain", "Tash Rabat"),
    },
    "TJ": {
        "cities": ["Dushanbe", "Khujand", "Kulob", "Bokhtar", "Istaravshan", "Panjakent"],
        "regions": ["Sughd", "Khatlon", "Gorno-Badakhshan", "Districts of Republican Subordination", "Dushanbe (city)"],
        "places": _p("Fann Mountains", "Iskanderkul", "Ismoil Somoni Peak", "Pamir Highway", "Hisor Fortress"),
    },
    "TM": {
        "cities": ["Ashgabat", "Turkmenabat", "Dashoguz", "Mary", "Balkanabat", "Turkmenbashi"],
        "regions": ["Ahal", "Balkan", "Dashoguz", "Lebap", "Mary", "Ashgabat (city)"],
        "places": _p("Darvaza gas crater", "Merv", "Nisa, Turkmenistan", "Kunya-Urgench", "Ruhy Mosque"),
    },
    "AF": {
        "cities": ["Kabul", "Kandahar", "Herat", "Mazar-i-Sharif", "Jalalabad", "Kunduz"],
        "places": _p("Minaret of Jam", "Band-e Amir", "Blue Mosque, Mazar-i-Sharif", "Buddhas of Bamiyan", "Herat Citadel"),
    },
    "RU": {
        "cities": ["Moscow", "Saint Petersburg", "Novosibirsk", "Yekaterinburg", "Kazan", "Nizhny Novgorod", "Vladivostok", "Sochi"],
        "places": _p("Red Square", "Moscow Kremlin", "Hermitage Museum", "Lake Baikal", "Saint Basil's Cathedral", "Peterhof Palace", "Mount Elbrus"),
    },
    "TR": {
        "cities": ["Istanbul", "Ankara", "Izmir", "Bursa", "Antalya", "Konya", "Trabzon", "Gaziantep"],
        "regions": ["Marmara", "Aegean", "Mediterranean", "Black Sea", "Central Anatolia", "Eastern Anatolia", "Southeastern Anatolia"],
        "places": _p("Hagia Sophia", "Blue Mosque", "Cappadocia", "Pamukkale", "Ephesus", "Topkapi Palace", "Mount Ararat"),
    },
    "CN": {
        "cities": ["Beijing", "Shanghai", "Guangzhou", "Shenzhen", "Chengdu", "Xi'an", "Hong Kong", "Wuhan"],
        "places": _p("Great Wall of China", "Forbidden City", "Terracotta Army", "Potala Palace", "Li River", "Temple of Heaven", "The Bund"),
    },
    "IN": {
        "cities": ["New Delhi", "Mumbai", "Bengaluru", "Kolkata", "Chennai", "Hyderabad", "Jaipur", "Agra", "Varanasi"],
        "regions": ["Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh",
                    "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha",
                    "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"],
        "places": _p("Taj Mahal", "Red Fort", "India Gate", "Golden Temple", "Qutb Minar", "Hawa Mahal", "Ganges"),
    },
    "PK": {
        "cities": ["Islamabad", "Karachi", "Lahore", "Faisalabad", "Rawalpindi", "Peshawar"],
        "places": _p("Badshahi Mosque", "Faisal Mosque", "K2", "Lahore Fort", "Mohenjo-daro"),
    },
    "IR": {
        "cities": ["Tehran", "Isfahan", "Shiraz", "Mashhad", "Tabriz", "Yazd"],
        "places": _p("Persepolis", "Naqsh-e Jahan Square", "Azadi Tower", "Golestan Palace", "Mount Damavand"),
    },
    "US": {
        "cities": ["New York City", "Los Angeles", "Chicago", "Houston", "San Francisco", "Miami", "Washington, D.C.", "Las Vegas"],
        "regions": ["Alabama", "Alaska", "Arizona", "Arkansas", "California", "Colorado", "Connecticut", "Delaware", "Florida", "Georgia", "Hawaii",
                    "Idaho", "Illinois", "Indiana", "Iowa", "Kansas", "Kentucky", "Louisiana", "Maine", "Maryland", "Massachusetts", "Michigan",
                    "Minnesota", "Mississippi", "Missouri", "Montana", "Nebraska", "Nevada", "New Hampshire", "New Jersey", "New Mexico", "New York",
                    "North Carolina", "North Dakota", "Ohio", "Oklahoma", "Oregon", "Pennsylvania", "Rhode Island", "South Carolina", "South Dakota",
                    "Tennessee", "Texas", "Utah", "Vermont", "Virginia", "Washington", "West Virginia", "Wisconsin", "Wyoming"],
        "places": _p("Statue of Liberty", "Grand Canyon", "Golden Gate Bridge", "Yellowstone National Park", "Mount Rushmore", "Niagara Falls", "White House"),
    },
    "CA": {
        "cities": ["Ottawa", "Toronto", "Montreal", "Vancouver", "Calgary", "Quebec City"],
        "regions": ["Alberta", "British Columbia", "Manitoba", "New Brunswick", "Newfoundland and Labrador", "Nova Scotia", "Ontario",
                    "Prince Edward Island", "Quebec", "Saskatchewan", "Northwest Territories", "Nunavut", "Yukon"],
        "places": _p("CN Tower", "Niagara Falls", "Banff National Park", "Parliament Hill", "Lake Louise"),
    },
    "MX": {
        "cities": ["Mexico City", "Guadalajara", "Monterrey", "Cancún", "Puebla", "Tijuana"],
        "places": _p("Chichen Itza", "Teotihuacan", "Tulum", "Palacio de Bellas Artes", "Copper Canyon"),
    },
    "BR": {
        "cities": ["Brasília", "São Paulo", "Rio de Janeiro", "Salvador", "Manaus", "Recife"],
        "places": _p(("Christ the Redeemer", "Christ the Redeemer (statue)"), "Amazon rainforest", "Iguazu Falls", "Sugarloaf Mountain", "Copacabana, Rio de Janeiro"),
    },
    "JP": {
        "cities": ["Tokyo", "Osaka", "Kyoto", "Yokohama", "Nagoya", "Sapporo", "Hiroshima", "Fukuoka"],
        "regions": ["Hokkaido", "Tohoku", "Kanto", "Chubu", "Kansai", "Chugoku", "Shikoku", "Kyushu"],
        "places": _p("Mount Fuji", "Fushimi Inari-taisha", "Tokyo Skytree", "Kinkaku-ji", "Itsukushima Shrine", "Himeji Castle", "Senso-ji"),
    },
    "KR": {
        "cities": ["Seoul", "Busan", "Incheon", "Daegu", "Jeju City", "Gyeongju"],
        "places": _p("Gyeongbokgung", "N Seoul Tower", "Jeju Island", "Bulguksa", "Changdeokgung"),
    },
    "DE": {
        "cities": ["Berlin", "Munich", "Hamburg", "Frankfurt", "Cologne", "Dresden"],
        "regions": ["Baden-Württemberg", "Bavaria", "Berlin", "Brandenburg", "Bremen", "Hamburg", "Hesse", "Lower Saxony", "Mecklenburg-Vorpommern",
                    "North Rhine-Westphalia", "Rhineland-Palatinate", "Saarland", "Saxony", "Saxony-Anhalt", "Schleswig-Holstein", "Thuringia"],
        "places": _p("Brandenburg Gate", "Neuschwanstein Castle", "Cologne Cathedral", "Reichstag building", "Black Forest"),
    },
    "FR": {
        "cities": ["Paris", "Marseille", "Lyon", "Nice", "Bordeaux", "Toulouse"],
        "regions": ["Auvergne-Rhône-Alpes", "Bourgogne-Franche-Comté", "Brittany", "Centre-Val de Loire", "Corsica", "Grand Est", "Hauts-de-France",
                    "Île-de-France", "Normandy", "Nouvelle-Aquitaine", "Occitanie", "Pays de la Loire", "Provence-Alpes-Côte d'Azur"],
        "places": _p("Eiffel Tower", "Louvre", "Palace of Versailles", "Mont-Saint-Michel", "Notre-Dame de Paris", "Arc de Triomphe"),
    },
    "GB": {
        "cities": ["London", "Manchester", "Birmingham", "Edinburgh", "Glasgow", "Liverpool", "Cardiff"],
        "regions": ["England", "Scotland", "Wales", "Northern Ireland"],
        "places": _p("Big Ben", "Tower of London", "Buckingham Palace", "Stonehenge", "London Eye", "Edinburgh Castle"),
    },
    "IT": {
        "cities": ["Rome", "Milan", "Venice", "Florence", "Naples", "Turin"],
        "regions": ["Abruzzo", "Aosta Valley", "Apulia", "Basilicata", "Calabria", "Campania", "Emilia-Romagna", "Friuli Venezia Giulia", "Lazio",
                    "Liguria", "Lombardy", "Marche", "Molise", "Piedmont", "Sardinia", "Sicily", "Tuscany", "Trentino-Alto Adige", "Umbria", "Veneto"],
        "places": _p("Colosseum", "Leaning Tower of Pisa", "Trevi Fountain", "St. Peter's Basilica", "Grand Canal (Venice)", "Pompeii", "Milan Cathedral"),
    },
    "ES": {
        "cities": ["Madrid", "Barcelona", "Valencia", "Seville", "Granada", "Bilbao"],
        "regions": ["Andalusia", "Aragon", "Asturias", "Balearic Islands", "Basque Country", "Canary Islands", "Cantabria", "Castile and León",
                    "Castilla-La Mancha", "Catalonia", "Extremadura", "Galicia", "La Rioja", "Community of Madrid", "Murcia", "Navarre", "Valencian Community"],
        "places": _p("Sagrada Família", "Alhambra", "Park Güell", "Prado Museum", "Royal Palace of Madrid"),
    },
    "EG": {
        "cities": ["Cairo", "Alexandria", "Giza", "Luxor", "Aswan", "Sharm El Sheikh"],
        "places": _p("Great Pyramid of Giza", "Great Sphinx of Giza", "Karnak", "Valley of the Kings", "Abu Simbel temples", "Nile"),
    },
    "SA": {
        "cities": ["Riyadh", "Jeddah", "Mecca", "Medina", "Dammam"],
        "places": _p("Masjid al-Haram", "Prophet's Mosque", "Kaaba", "Hegra (Mada'in Salih)", "Kingdom Centre"),
    },
    "AE": {
        "cities": ["Abu Dhabi", "Dubai", "Sharjah", "Al Ain"],
        "regions": ["Abu Dhabi", "Dubai", "Sharjah", "Ajman", "Umm Al Quwain", "Ras Al Khaimah", "Fujairah"],
        "places": _p("Burj Khalifa", "Sheikh Zayed Grand Mosque", "Palm Jumeirah", "Louvre Abu Dhabi", "Burj Al Arab"),
    },
    "AU": {
        "cities": ["Canberra", "Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide"],
        "regions": ["New South Wales", "Victoria", "Queensland", "South Australia", "Western Australia", "Tasmania", "Northern Territory",
                    "Australian Capital Territory"],
        "places": _p("Sydney Opera House", "Uluru", "Great Barrier Reef", "Sydney Harbour Bridge", "Bondi Beach"),
    },
}
