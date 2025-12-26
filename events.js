// Epochen-Struktur
var eras = [
    {
    id: 'fruehzeit',
    label: 'Frühzeit',
    colorClass: 'ancient',
    events: [ 
        {
            id: 115,
            content: 'Göbekli Tepe',
            start: new Date(-9500, 0, 1),
            eventTitle: 'Göbekli Tepe: monumentale Anlagen',
            eventDate: 'ca. 9500–9000 v. Chr.',
            eventDescription: 'Jäger-und-Sammler errichten monumentale Steinstrukturen mit reicher Symbolik. Der Fund stellt einfache Vorstellungen von „erst Landwirtschaft, dann Monumente“ in Frage.'
        },
        {
            id: 110,
            content: 'Landwirtschaft',
            start: new Date(-9000, 0, 1),
            eventTitle: 'Neolithische Revolution: Ackerbau & Viehzucht',
            eventDate: 'ca. 9000–8000 v. Chr.',
            eventDescription: 'Im „Fruchtbaren Halbmond“ beginnen Anbau und Domestikation systematisch. Sesshafte Dörfer, Vorräte und neue soziale Strukturen entstehen.'
        },
        {
            id: 117,
            content: 'Keramik & Vorrat',
            start: new Date(-7000, 0, 1),
            eventTitle: 'Keramik und Vorratshaltung werden verbreitet',
            eventDate: 'ca. 7000 v. Chr.',
            eventDescription: 'Tongefäße und Lagertechnik machen Nahrung planbarer und Krisen besser abfederbar. Das fördert größere Siedlungen und Arbeitsteilung.'
        },
        {
            id: 119,
            content: 'Metall: Kupfer',
            start: new Date(-5000, 0, 1),
            eventTitle: 'Kupferverarbeitung (Chalkolithikum)',
            eventDate: 'ca. 5000 v. Chr.',
            eventDescription: 'Metall wird zunächst als seltenes, wertvolles Material genutzt – für Schmuck, später auch Werkzeuge. Das ist ein technologischer Vorläufer der Bronzezeit.'
        },
        {
            id: 120,
            content: 'Bronzezeit',
            start: new Date(-3300, 0, 1),
            eventTitle: 'Beginn der Bronzezeit (regional unterschiedlich)',
            eventDate: 'ab ca. 3300 v. Chr.',
            eventDescription: 'Mit Bronze werden Werkzeuge und Waffen haltbarer und standardisierbarer. Handel, Spezialisierung und Hierarchien gewinnen in vielen Regionen an Dynamik.'
        },
        {
            id: 121,
            content: 'Schrift entsteht',
            start: new Date(-3200, 0, 1),
            eventTitle: 'Erste Schriftformen (Übergang zur Antike)',
            eventDate: 'ca. 3200 v. Chr.',
            eventDescription: 'Mit Schrift werden Verwaltung, Verträge und Wissen dauerhaft speicherbar. Das markiert den Übergang von Vorgeschichte zu „Geschichte“ im engeren Sinn.'
        },
        {
            id: 202,
            content: 'Stadtstaaten',
            start: new Date(-3000, 0, 1),
            eventTitle: 'Stadtstaaten und frühe Institutionen',
            eventDate: 'ca. 3000 v. Chr.',
            eventDescription: 'In Mesopotamien prägen große Städte mit Tempelwirtschaft und spezialisierten Berufen das Bild. Macht, Religion und Ökonomie verschränken sich – ein Muster, das viele frühe Kulturen teilen.'
        },
        {
            id: 203,
            content: 'Altes Reich (Ägypten)',
            start: new Date(-2686, 0, 1),
            eventTitle: 'Beginn des Alten Reiches in Ägypten („Pyramidenzeit“)',
            eventDate: 'ca. 2686 v. Chr.',
            eventDescription: 'Ägypten wird stark zentralisiert; Königtum und Verwaltung gewinnen enorme Stabilität. Monumentale Bauprojekte werden zum sichtbaren Ausdruck von Ordnung, Macht und Religion.'
        },
        {
            id: 205,
            content: 'Große Pyramide',
            start: new Date(-2550, 0, 1),
            eventTitle: 'Die Große Pyramide von Gizeh entsteht',
            eventDate: 'ca. 2600–2500 v. Chr.',
            eventDescription: 'Das Bauwerk wird zum ikonischen Symbol altägyptischer Hochkultur. Es zeigt, wie weit Organisation, Vermessung, Materiallogistik und Handwerk bereits entwickelt sind.'
        },
        {
            id: 209,
            content: 'Babylon wächst',
            start: new Date(-1900, 0, 1),
            eventTitle: 'Babylon wird zum Machtzentrum',
            eventDate: '2. Jahrtausend v. Chr.',
            eventDescription: 'Babylon entwickelt sich von einer Stadt zu einem politischen Kernraum Mesopotamiens. Diese Verschiebung zeigt, wie „Zentren“ in der Geschichte wandern: Macht hängt stark an Netzwerken, Ressourcen und Verwaltung.'
        },
        {
            id: 210,
            content: 'Codex Hammurabi',
            start: new Date(-1753, 0, 1),
            eventTitle: 'Codex Hammurabi – eines der bekanntesten Gesetzeswerke',
            eventDate: 'ca. 1755–1751 v. Chr.',
            eventDescription: 'Gesetze werden öffentlich formuliert und als Maßstab für Ordnung präsentiert. Das wirkt wie ein politisches Versprechen: Stabilität, Vorhersehbarkeit – und ein Staat, der Regeln durchsetzt.'
        },
        {
            id: 214,
            content: 'Alphabet',
            start: new Date(-1050, 0, 1),
            eventTitle: 'Alphabetische Schrift setzt sich im Mittelmeerraum durch',
            eventDate: 'spätes 2. / frühes 1. Jahrtausend v. Chr.',
            eventDescription: 'Alphabetische Systeme sind kompakter und leichter zu lernen als viele ältere Schriftsysteme. Das beschleunigt Verbreitung von Schriftlichkeit – und langfristig auch Verwaltung, Handel und Kulturtransfer.'
        },
        {
            id: 216,
            content: 'Assyrische Dominanz',
            start: new Date(-700, 0, 1),
            eventTitle: 'Assyrien dominiert den Vorderen Orient',
            eventDate: '8.–7. Jh. v. Chr.',
            eventDescription: 'Große Räume werden in ein imperial organisiertes System eingebunden. Das verändert Machtgleichgewichte dauerhaft: Wer Tribut zahlt, wer Handel kontrolliert, wer kulturellen Einfluss ausübt. Zerfällt ca. 100 Jahre später.'
        },
        {
            id: 218,
            content: 'Persische Expansion',
            start: new Date(-550, 0, 1),
            eventTitle: 'Persien steigt zur Großmacht auf (Achaimeniden)',
            eventDate: '6. Jh. v. Chr.',
            eventDescription: 'In Iran entsteht ein Reich, das weite Räume integrieren kann. Zentral wird die Kunst, Vielfalt zu verwalten: Regionen, Eliten und Religionen werden häufig nicht völlig gleichgeschaltet, sondern eingebunden.'
        },
        {
            id: 219,
            content: 'Babylon fällt',
            start: new Date(-539, 0, 1),
            eventTitle: 'Einnahme Babylons durch Kyros',
            eventDate: '539 v. Chr.',
            eventDescription: 'Kyros erobert Babylon und beendet damit die neubabylonische Herrschaft. Für die Region beginnt eine lange Phase persischer Dominanz – mit neuen Verwaltungsstrukturen und politischer Stabilisierung.'
        }
    ]},
    {
    id: 'antike',
    label: 'Antike',
    colorClass: 'ancient',
    events: [
        {
            id: 301,
            content: 'Griechische Polis-Welt',
            start: new Date(-800, 0, 1),
            eventTitle: 'Entstehung der Polis-Welt in Griechenland',
            eventDate: 'ab ca. 8. Jh. v. Chr.',
            eventDescription: 'In Griechenland bilden sich zahlreiche Stadtstaaten (Poleis) mit eigener Identität, Bürgergemeinschaft und politischer Ordnung. Diese kleinteilige, aber dynamische Struktur schafft ein Experimentierfeld für sehr unterschiedliche Regierungsformen – von Oligarchie bis frühe Demokratie – und wird zur Bühne der klassischen Antike.'
        },
        {
            id: 302,
            content: 'Homer & Mythen',
            start: new Date(-750, 0, 1),
            eventTitle: 'Epen wie Ilias und Odyssee prägen das Weltbild',
            eventDate: 'ca. 8. Jh. v. Chr.',
            eventDescription: 'Die homerischen Epen fassen ältere Sagenstoffe in einer literarischen Form zusammen und werden zu einem „gemeinsamen kulturellen Gedächtnis“ der Griechen. Sie prägen Vorstellungen von Ehre, Ruhm, Göttern und menschlicher Tragik – und beeinflussen europäische Literatur für Jahrtausende.'
        },
        {
            id: 303,
            content: 'Rom wird gegründet',
            start: new Date(-753, 0, 1),
            eventTitle: 'Legendäre Gründung Roms',
            eventDate: '753 v. Chr. (traditionelles Datum)',
            eventDescription: 'Die Gründung Roms wird später mythisch ausgeschmückt – etwa mit der Geschichte von Romulus und Remus. Historisch entwickelt sich aus einem lokalen Siedlungsgebiet am Tiber eine Stadt, die sich von Anfang an in einem Spannungsfeld aus etruskischem, latinischem und griechischem Einfluss formt.'
        },
        {
            id: 304,
            content: 'Frühe Demokratie Athen',
            start: new Date(-508, 0, 1),
            eventTitle: 'Reformen in Athen: frühe demokratische Ordnung',
            eventDate: 'spätes 6. / frühes 5. Jh. v. Chr.',
            eventDescription: 'Mit den Reformen von Kleisthenes und später Perikles wird Athen zu einem Symbol früher Demokratie: Bürger (allerdings nur männliche Vollbürger) entscheiden in Volksversammlungen über Krieg, Gesetze und Ämter. Diese politische Form schafft Raum für offene Debatten – und beeinflusst bis heute Vorstellungen von „Volksherrschaft“.'
        },
        {
            id: 305,
            content: 'Perserkriege',
            start: new Date(-490, 0, 1),
            eventTitle: 'Perserkriege: Griechen verteidigen ihre Autonomie',
            eventDate: 'ca. 499–448 v. Chr.',
            eventDescription: 'In den Perserkriegen stehen griechische Stadtstaaten dem mächtigen Perserreich gegenüber. Schlachten wie Marathon, Salamis und Plataiai zeigen, dass kleinere, gut koordinierte Gemeinschaften ihre Freiheit gegen eine Großmacht verteidigen können. Der Konflikt stärkt zugleich das Selbstverständnis der Griechen als eigenständige Kultur.'
        },
        {
            id: 306,
            content: 'Blütezeit Athen',
            start: new Date(-450, 0, 1),
            eventTitle: 'Athenische Blüte: Philosophie, Theater, Kunst',
            eventDate: 'ca. Mitte 5. Jh. v. Chr.',
            eventDescription: 'Nach den Perserkriegen erlebt Athen eine kulturelle Hochphase: Philosophie (etwa Sokrates), Tragödien und Komödien, Tempelbauten wie der Parthenon prägen das Bild der Stadt. Hier entstehen viele Ideen zu Ethik, Politik und Logik, die später als Fundament der „abendländischen“ Tradition wahrgenommen werden.'
        },
        {
            id: 307,
            content: 'Peloponnesischer Krieg',
            start: new Date(-431, 0, 1),
            eventTitle: 'Peloponnesischer Krieg schwächt Griechenland',
            eventDate: '431–404 v. Chr.',
            eventDescription: 'Der lange Konflikt zwischen Athen (und Verbündeten) und Sparta (mit seinem Bündnissystem) erschöpft Griechenland wirtschaftlich und politisch. Die innere Zerrissenheit der Polis-Welt öffnet später anderen Mächten, insbesondere Makedonien, den Weg zur Vorherrschaft.'
        },
        {
            id: 308,
            content: 'Aufstieg Makedoniens',
            start: new Date(-338, 0, 1),
            eventTitle: 'Makedonien besiegt die griechischen Stadtstaaten',
            eventDate: 'Schlacht von Chaironeia 338 v. Chr.',
            eventDescription: 'Unter Philipp II. wird Makedonien zur dominanten Macht in Griechenland. Die Schlacht von Chaironeia markiert das Ende der unabhängigen Polis-Politik in klassischer Form – und bereitet den Boden für die Eroberungszüge seines Sohnes Alexander.'
        },
        {
            id: 309,
            content: 'Alexanderzug',
            start: new Date(-334, 0, 1),
            eventTitle: 'Alexander der Große erobert ein Weltreich',
            eventDate: 'Feldzüge ca. 334–323 v. Chr.',
            eventDescription: 'Alexander besiegt das Perserreich und zieht mit seinen Truppen bis nach Ägypten, Persien und bis an den Indus. Das Reich zerfällt zwar nach seinem Tod, aber griechische Kultur, Sprache und Städte verbreiten sich weit über den Mittelmeerraum hinaus. Die hellenistische Welt entsteht.'
        },
        {
            id: 310,
            content: 'Hellenistische Reiche',
            start: new Date(-323, 0, 1),
            eventTitle: 'Hellenistische Reiche und Wissenszentren',
            eventDate: 'ab 323 v. Chr.',
            eventDescription: 'Aus Alexanders Reich gehen mehrere Nachfolgestaaten hervor (z. B. Ptolemäerreich in Ägypten, Seleukidenreich in Asien). In Städten wie Alexandria entstehen Bibliotheken und Forschungszentren, in denen Astronomie, Mathematik, Medizin und Philosophie vorangetrieben werden.'
        },
        {
            id: 311,
            content: 'Römische Republik',
            start: new Date(-509, 0, 1),
            eventTitle: 'Römische Republik ersetzt das Königtum',
            eventDate: 'ab 509 v. Chr. (traditionell)',
            eventDescription: 'Die Römer stürzen ihren letzten König und etablieren eine Republik mit komplexem System aus Senat, Volksversammlungen und Magistraten. Macht wird formal begrenzt und auf mehrere Ämter verteilt – gleichzeitig bleibt das System stark von Eliten und Patronage geprägt.'
        },
        {
            id: 312,
            content: 'Rom erobert Italien',
            start: new Date(-264, 0, 1),
            eventTitle: 'Rom kontrolliert die italienische Halbinsel',
            eventDate: 'spätes 4.–3. Jh. v. Chr.',
            eventDescription: 'Durch eine Reihe von Kriegen und Bündnissen setzt sich Rom gegenüber Nachbarn und Rivalen auf der italienischen Halbinsel durch. Damit schafft es die Basis für späteren Mittelmeer-Imperialismus: Wer Italien kontrolliert, verfügt über Menschen, Ressourcen und strategische Lage.'
        },
        {
            id: 313,
            content: 'Punische Kriege',
            start: new Date(-264, 0, 1),
            eventTitle: 'Punische Kriege: Rom vs. Karthago',
            eventDate: '264–146 v. Chr.',
            eventDescription: 'In drei Kriegen ringt Rom mit Karthago um die Vorherrschaft im westlichen Mittelmeer. Berühmte Episoden wie Hannibals Alpenüberquerung zeigen die Dimension dieser Auseinandersetzung. Am Ende wird Karthago zerstört – Rom wird zur unangefochtenen Großmacht des westlichen Mittelmeerraums.'
        },
        {
            id: 314,
            content: 'Römische Expansion',
            start: new Date(-160, 0, 1),
            eventTitle: 'Rom dominiert den Mittelmeerraum',
            eventDate: '2.–1. Jh. v. Chr.',
            eventDescription: 'Nach Siegen über Karthago und hellenistische Reiche kontrolliert Rom weite Teile Europas, Nordafrikas und Vorderasiens. Das Mittelmeer wird zum „mare nostrum“ – Roms Binnenmeer – und ein weit verzweigtes Netz von Straßen, Häfen und Provinzen verbindet das Imperium.'
        },
        {
            id: 315,
            content: 'Ende der Republik',
            start: new Date(-44, 2, 15), // Iden des März grob
            eventTitle: 'Machtkämpfe und Ende der Römischen Republik',
            eventDate: 'spätes 2.–1. Jh. v. Chr., Höhepunkt 44 v. Chr.',
            eventDescription: 'Innere Konflikte, Bürgerkriege und Machtkonzentration in Einzelfiguren wie Caesar zersetzen die republikanische Ordnung. Die Ermordung Caesars ist ein Symbol dafür, dass die alten Mechanismen der Machtbegrenzung nicht mehr funktionieren – der Weg zum Prinzipat/A Kaisertum ist bereitet.'
        },
        {
            id: 316,
            content: 'Römisches Kaiserreich',
            start: new Date(-27, 0, 1),
            eventTitle: 'Beginn des Prinzipats (Augustus)',
            eventDate: '27 v. Chr.',
            eventDescription: 'Mit Augustus entsteht eine neue Form römischer Herrschaft: formal bleiben republikanische Ämter bestehen, faktisch konzentriert sich Macht im Kaiseramt. Eine lange Phase relativer Stabilität („Pax Romana“) ermöglicht Infrastruktur, Handel und kulturellen Austausch im gesamten Reich.'
        },
        {
            id: 317,
            content: 'Christentum entsteht',
            start: new Date(100, 0, 1),
            eventTitle: 'Ursprünge des Christentums im Römischen Reich',
            eventDate: '1. Jh. n. Chr.',
            eventDescription: 'Aus einer jüdischen Reformbewegung im Osten des Reiches entwickelt sich eine neue Religion, die sich über städtische Netzwerke, Handelswege und Gemeinden ausbreitet. In einer Welt mit vielen Kulten bietet das Christentum eine universelle Heilsbotschaft – und legt damit den Grundstein für eine spätere Weltreligion.'
        },
        {
            id: 318,
            content: 'Konstantin & Mailänder Edikt',
            start: new Date(313, 0, 1),
            eventTitle: 'Christentum wird toleriert und später Staatsreligion',
            eventDate: '313 n. Chr. (Mailänder Edikt), 4. Jh. n. Chr.',
            eventDescription: 'Mit Konstantin und späteren Kaisern ändert sich die Stellung des Christentums grundlegend: Von verfolgter Minderheit zur staatlich anerkannten und schließlich bevorzugten Religion. Religion wird damit noch enger mit imperialer Politik verknüpft – mit langfristigen Folgen für Europa und den Mittelmeerraum.'
        },
        {
            id: 319,
            content: 'Teilung des Reiches',
            start: new Date(395, 0, 1),
            eventTitle: 'Teilung in West- und Ostrom',
            eventDate: '395 n. Chr.',
            eventDescription: 'Unter Theodosius wird das Reich dauerhaft in einen westlichen und einen östlichen Teil geteilt. Verwaltung, Ressourcen und Verteidigung werden schwieriger zu koordinieren – Ostrom (Byzanz) wird sich halten, der Westen ist deutlich verletzlicher.'
        },
        {
            id: 320,
            content: 'Ende Westroms',
            start: new Date(476, 0, 1),
            eventTitle: 'Absetzung des Romulus Augustulus',
            eventDate: '476 n. Chr.',
            eventDescription: 'Die Absetzung des letzten weströmischen Kaisers durch Odoaker markiert traditionell das Ende des Weströmischen Reiches. Politische Macht verschiebt sich zu germanischen Herrschern und regionalen Königreichen – während das Oströmische Reich (Byzanz) römische Strukturen weiterführt.'
        }
    ]},
    {
        id: 'mittelalter',
        label: 'Mittelalter',
        colorClass: 'medieval',
        events: [
        {
            id: 401,
            content: 'Islam in Iberien',
            start: new Date(711, 0, 1),
            eventTitle: 'Islamische Expansion nach Iberien (al-Andalus)',
            eventDate: '711–718 n. Chr.',
            eventDescription: 'Mit der Eroberung großer Teile der Iberischen Halbinsel entsteht al-Andalus. Für Europa bedeutet das über Jahrhunderte: militärische Rivalität, aber auch intensiver Austausch von Wissen, Handel und Kultur im Mittelmeerraum.'
        },
        {
            id: 402,
            content: 'Tours/Poitiers',
            start: new Date(732, 0, 1),
            eventTitle: 'Schlacht von Tours/Poitiers',
            eventDate: '732 n. Chr.',
            eventDescription: 'Die Schlacht wird in vielen Darstellungen als Schlüsselereignis gesehen, das den weiteren Vorstoß umayyadischer Kräfte nach Norden stoppte. Unabhängig von der Bewertung zeigt sie, wie stark das Frühmittelalter von Machtkämpfen an den Grenzen geprägt war.'
        },
        {
            id: 403,
            content: 'Kaiserkrönung',
            start: new Date(800, 0, 1),
            eventTitle: 'Kaiserkrönung Karls des Großen',
            eventDate: '800 n. Chr.',
            eventDescription: 'Mit der Krönung Karls durch Papst Leo III. wird die Idee eines „westlichen Kaisertums“ politisch neu belebt. Das prägt die mittelalterliche Ordnung: Königtum, Kirche und Legitimation werden eng miteinander verknüpft.'
        },
        {
            id: 404,
            content: 'Verdun',
            start: new Date(843, 0, 1),
            eventTitle: 'Vertrag von Verdun',
            eventDate: '843 n. Chr.',
            eventDescription: 'Das karolingische Großreich wird geteilt – ein entscheidender Schritt hin zu langfristig getrennten Machtzentren in West- und Ostfranken. Viele Historiker sehen darin einen frühen Baustein der späteren politischen Landkarte Westeuropas.'
        },
        {
            id: 405,
            content: 'Normannen 1066',
            start: new Date(1066, 0, 1),
            eventTitle: 'Normannische Eroberung Englands',
            eventDate: '1066 n. Chr.',
            eventDescription: 'Wilhelm von der Normandie erobert England nach dem Sieg bei Hastings. Das verändert Sprache, Adel, Verwaltung und die Verbindung Englands zum Kontinent nachhaltig.'
        },
        {
            id: 406,
            content: 'Kreuzzug',
            start: new Date(1095, 0, 1),
            eventTitle: 'Erster Kreuzzug und Eroberung Jerusalems',
            eventDate: '1095–1099 n. Chr.',
            eventDescription: 'Der Kreuzzug startet nach dem Aufruf 1095 und endet 1099 mit der Einnahme Jerusalems. Er steht für eine neue Dimension religiös legitimierter Gewaltpolitik und für dauerhafte Verflechtungen (und Feindschaften) zwischen Europa und dem östlichen Mittelmeerraum.'
        },
        {
            id: 407,
            content: 'Magna Carta',
            start: new Date(1215, 0, 1),
            eventTitle: 'Magna Carta',
            eventDate: '1215 n. Chr.',
            eventDescription: 'Die Magna Carta wird 1215 in England vereinbart und gilt als Meilenstein, weil sie königliche Machtansprüche begrenzt und Rechte/Verfahren schriftlich festhält. Sie wird später (teils rückblickend) zu einem wichtigen Symbol für Rechtsbindung von Herrschaft.'
        },
        {
            id: 408,
            content: 'Mongolen',
            start: new Date(1241, 0, 1),
            eventTitle: 'Mongolischer Vorstoß nach Mitteleuropa (Legnica)',
            eventDate: '1241 n. Chr.',
            eventDescription: 'Der mongolische Angriff erreicht Mitteleuropa; bei Legnica wird ein europäisches Heer geschlagen. Selbst ohne dauerhafte Besetzung bleibt der Schock groß und zeigt, wie verwundbar Europas politische Ordnung gegenüber externen Militärsystemen war.'
        },
        {
            id: 409,
            content: 'Hundertjähriger Krieg',
            start: new Date(1337, 0, 1),
            eventTitle: 'Hundertjähriger Krieg',
            eventDate: '1337–1453 n. Chr.',
            eventDescription: 'Der lange Konflikt zwischen England und Frankreich prägt Staatlichkeit, Identitäten und Militärentwicklung. Am Ende steht ein deutlich veränderter politischer Rahmen in Westeuropa.'
        },
        {
            id: 410,
            content: 'Schwarzer Tod',
            start: new Date(1347, 0, 1),
            eventTitle: 'Der Schwarze Tod in Europa',
            eventDate: '1347–1351 n. Chr.',
            eventDescription: 'Die Pestpandemie erschüttert Europa massiv und verändert Gesellschaft und Wirtschaft tiefgreifend. In vielen Regionen kippen Arbeitsmärkte, Abhängigkeiten und soziale Spannungen – ein Einschnitt, der das Spätmittelalter prägt.'
        },
        {
            id: 411,
            content: 'Konstantinopel fällt',
            start: new Date(1453, 0, 1),
            eventTitle: 'Fall von Konstantinopel',
            eventDate: '1453 n. Chr.',
            eventDescription: 'Mit der Eroberung Konstantinopels endet das Byzantinische Reich; das Ereignis gilt häufig als Markierung des Übergangs vom Mittelalter zur Frühen Neuzeit. Für Europa verschiebt sich das Machtgefüge im östlichen Mittelmeerraum dauerhaft.'
        },
        {
            id: 412,
            content: 'Bauernaufstand',
            start: new Date(1381, 0, 1),
            eventTitle: 'Bauernaufstand in England: Wat Tyler und die Krise der Feudalordnung',
            eventDate: '1381',
            eventDescription: 'Der Aufstand richtet sich gegen Abgabenlast und Herrschaftsstrukturen und erschüttert die politische Ordnung Englands. Auch wenn er niedergeschlagen wird, wird sichtbar, dass Zwangsarbeit und „gebundene“ Landbevölkerung in einer sich wandelnden Wirtschaft immer schwerer durchsetzbar sind.'
        },
        {
            id: 413,
            content: 'Ende Leibeigenschaft',
            start: new Date(1450, 0, 1),
            eventTitle: 'Ende der Leibeigenschaft in England: persönliche Unfreiheit verschwindet schrittweise',
            eventDate: 'ca. 1380–1450',
            eventDescription: 'In England nimmt die persönliche Unfreiheit im Spätmittelalter stark ab und verschwindet vielerorts bis etwa zur Mitte des 15. Jahrhunderts. Das verändert Arbeitsmärkte, Verhandlungsmacht und die soziale Struktur ländlicher Räume dauerhaft.'
        }
        ]},
    {
        id: 'renaissance',
        label: 'Renaissance',
        colorClass: 'renaissance',
        events: [
        {
            id: 501,
            content: 'Buchdruck',
            start: new Date(1450, 0, 1),
            eventTitle: 'Buchdruck mit beweglichen Lettern (Gutenberg)',
            eventDate: '1450er Jahre',
            eventDescription: 'In Mitteleuropa setzt sich der Druck mit beweglichen Lettern durch und macht Texte in großer Stückzahl reproduzierbar. Wissen wird günstiger, schneller verbreitet und schwerer zu kontrollieren – eine Grundvoraussetzung für Reformation, Wissenschaft und neue Formen öffentlicher Debatten.'
        },
        {
            id: 502,
            content: 'Entdeckung Amerika',
            start: new Date(1492, 9, 12),
            eventTitle: 'Kolumbus erreicht die Karibik',
            eventDate: '12. Oktober 1492',
            eventDescription: 'Kolumbus erreicht im Auftrag der spanischen Krone die Karibik und stößt damit eine neue Phase transatlantischer Expansion an. Europas Politik und Wirtschaft verschieben sich langfristig Richtung Atlantik – mit Kolonisierung, Gewalt, Migration und globalen Warenströmen.'
        },
        {
            id: 503,
            content: 'Reformation',
            start: new Date(1517, 9, 31),
            eventTitle: 'Luthers Thesen und der Beginn der Reformation',
            eventDate: '31. Oktober 1517',
            eventDescription: 'Luthers Kritik am Ablasswesen wird zum Auslöser einer breiten kirchlichen und politischen Konfliktdynamik. Europa spaltet sich konfessionell, Autorität wird neu verhandelt, und Religion bleibt für lange Zeit ein zentraler Faktor von Macht und Krieg.'
        },
        {
            id: 504,
            content: 'Kopernikus',
            start: new Date(1543, 0, 1),
            eventTitle: 'Kopernikus veröffentlicht „De revolutionibus“',
            eventDate: '1543',
            eventDescription: 'Kopernikus legt ein Modell vor, das die Sonne ins Zentrum rückt und das geozentrische Weltbild erschüttert. Das ist mehr als Astronomie: Es verändert, wie sicher „Wissen“ ist – und öffnet die Tür für moderne Naturwissenschaft, Messbarkeit und neue Autoritäten.'
        },
        {
            id: 505,
            content: 'Armada',
            start: new Date(1588, 7, 8),
            eventTitle: 'Die Spanische Armada scheitert',
            eventDate: '1588',
            eventDescription: 'Der spanische Invasionsversuch gegen England misslingt; die Armada wird entscheidend geschlagen und schwer beschädigt. Die Machtbalance im Atlantik verschiebt sich, und Englands maritime Rolle wächst – wichtig für Handel, Kolonialpolitik und späteren Aufstieg.'
        },
        {
            id: 506,
            content: 'Jamestown',
            start: new Date(1607, 4, 14),
            eventTitle: 'Jamestown: erste dauerhafte englische Siedlung in Nordamerika',
            eventDate: '14. Mai 1607',
            eventDescription: 'Mit Jamestown entsteht die erste dauerhaft bestehende englische Kolonie in Nordamerika. Damit beginnt ein politischer und wirtschaftlicher Raum, der später entscheidend für die europäische Weltordnung und die Geschichte der USA wird.'
        },
        {
            id: 507,
            content: 'Dreißigjähriger Krieg',
            start: new Date(1618, 0, 1),
            eventTitle: 'Beginn des Dreißigjährigen Krieges',
            eventDate: '1618',
            eventDescription: 'Ein Konflikt im Heiligen Römischen Reich eskaliert zu einem europäischen Großkrieg mit wechselnden Allianzen. Der Krieg verwüstet große Regionen, verschlingt Ressourcen und zeigt, wie eng Religion, Staatsinteressen und Machtpolitik miteinander verschränkt sind.'
        },
        {
            id: 509,
            content: 'Westfälischer Frieden',
            start: new Date(1648, 9, 24),
            eventTitle: 'Westfälischer Frieden',
            eventDate: '1648',
            eventDescription: 'Der Westfälische Frieden beendet den Dreißigjährigen Krieg und stabilisiert die europäische Ordnung neu. Territorien, Bündnisse und Souveränität werden wichtiger als universale religiöse Einheit – ein Schub in Richtung „Staatensystem“, wie Europa es später prägt.'
        },
        {
            id: 510,
            content: 'Glorious Revolution',
            start: new Date(1688, 10, 1),
            eventTitle: 'Glorious Revolution in England',
            eventDate: '1688/1689',
            eventDescription: 'In England wird Jakob II. abgesetzt und durch Wilhelm III. und Maria II. ersetzt. Die Macht des Parlaments wird dauerhaft gestärkt – entscheidend für Verfassungstradition, Finanzstaat, und die politische Stabilität, die spätere wirtschaftliche Dynamik begünstigt.'
        },
        {
            id: 511,
            content: 'Tordesillas',
            start: new Date(1494, 5, 7),
            eventTitle: 'Vertrag von Tordesillas: Spanien und Portugal teilen die „Neue Welt“',
            eventDate: '7. Juni 1494',
            eventDescription: 'Spanien und Portugal ziehen eine Demarkationslinie und beanspruchen damit Einflusszonen außerhalb Europas. Das prägt, warum Südamerika sprachlich und kulturell bis heute stark iberisch geprägt ist – und warum „Imperium“ zunehmend global gedacht wird.'
        },
        {
            id: 512,
            content: 'Aztekenreich fällt',
            start: new Date(1521, 7, 13),
            eventTitle: 'Eroberung Tenochtitlans (Aztekenreich)',
            eventDate: '13. August 1521',
            eventDescription: 'Mit dem Fall der aztekischen Hauptstadt wird Spaniens Macht in Mesoamerika dauerhaft verankert. Aus Eroberung wird Verwaltung: Tribute, Missionierung und Kolonialstrukturen entstehen – und der Atlantikraum wird zu einem politischen Kerngebiet Europas.'
        },
        {
            id: 513,
            content: 'Inka: Cajamarca',
            start: new Date(1532, 10, 16),
            eventTitle: 'Pizarro nimmt Atahualpa gefangen (Auftakt zur Inka-Eroberung)',
            eventDate: '16. November 1532',
            eventDescription: 'Die Gefangennahme Atahualpas ist der Wendepunkt, an dem aus Kontakt eine schnelle Machtübernahme wird. Für Spanien öffnet sich damit der Zugang zu den Anden – und damit zu Ressourcen, Arbeitskraftsystemen und einem riesigen kolonialen Raum in Südamerika.'
        },
        {
            id: 516,
            content: 'Versailles',
            start: new Date(1682, 4, 6),
            eventTitle: 'Versailles wird Machtzentrum: Frankreichs Absolutismus als System',
            eventDate: '6. Mai 1682',
            eventDescription: 'Mit Versailles als Regierungssitz wird Hofpolitik zur Technologie der Herrschaft: Nähe zum König entscheidet über Karriere, Geld und Einfluss. Frankreich setzt damit einen Maßstab für europäische Machtinszenierung – und für die Zentralisierung, die viele Nachbarn entweder nachahmen oder bekämpfen.'
        },
        {
            id: 518,
            content: 'Spanischer Erbfolgekrieg',
            start: new Date(1701, 0, 1),
            eventTitle: 'Spanischer Erbfolgekrieg: Europa ringt um Machtbalance',
            eventDate: '1701–1714',
            eventDescription: 'Der Konflikt zeigt, wie „Dynastie“ zur Geopolitik wird: Wer Spanien kontrolliert, beeinflusst Europa und Kolonialräume. Frankreich, Spanien, England, die Habsburger und andere Mächte kämpfen nicht nur um Thronfolgen, sondern um das Gleichgewicht eines ganzen Systems.'
        },
        {
            id: 519,
            content: 'Utrecht',
            start: new Date(1713, 3, 11),
            eventTitle: 'Frieden von Utrecht: Neuordnung von Spanien/Frankreich und Kolonialräumen',
            eventDate: '11. April 1713',
            eventDescription: 'Mit den Verträgen wird der Krieg politisch „eingefroren“: Spanien bleibt bourbonisch, aber die europäische Machtbalance wird abgesichert. Gleichzeitig werden koloniale Besitzfragen und Handelsrechte zur harten Währung – Außenpolitik wird immer stärker global.'
        },
        {
            id: 520,
            content: 'Ende des 7-jährigen Krieges',
            start: new Date(1763, 1, 10),
            eventTitle: 'Frieden von Paris: Ende des Siebenjährigen Krieges',
            eventDate: '10. Februar 1763',
            eventDescription: 'Frankreich, Großbritannien und Spanien ziehen nach einem global geführten Krieg neue Grenzen und Einflusszonen. Europa entscheidet – und Nordamerika/Karibik werden mitentschieden. Frankreich muss Großteile Nordamerikas aufgeben.'
        },
        {
            id: 522,
            content: 'USA: Unabhängigkeit',
            start: new Date(1776, 6, 4),
            eventTitle: 'Amerikanische Unabhängigkeitserklärung',
            eventDate: '4. Juli 1776',
            eventDescription: 'Die 13 Kolonien erklären sich von Großbritannien unabhängig und begründen eine neue politische Ordnung, die stark auf Rechten, Repräsentation und Verfassungsdenken basiert. Das wirkt wie ein politisches Signal über den Atlantik: Herrschaft braucht Begründung – und sie kann in Prinzipien gegossen werden.'
        },
        {
            id: 523,
            content: 'Franz. Revolution',
            start: new Date(1789, 6, 14),
            eventTitle: 'Sturm auf die Bastille',
            eventDate: '14. Juli 1789',
            eventDescription: 'In Paris kippt die Lage: Der Sturm auf die Bastille wird zum Symbol, dass die Straße Macht entfalten kann. Freiheit, Gleichheit, Rechte und politische Teilhabe werden etabliert. '
        },
        {
            id: 525,
            content: 'Napoleonische Kriege',
            start: new Date(1803, 4, 18),
            eventTitle: 'Beginn der napoleonischen Kriege',
            eventDate: '1803–1815',
            eventDescription: 'Napoleon setzt sich als neuer Konsul und später Keiser durch. Aus den Revolutionskriegen entsteht ein neuer, gigantischer Machtkampf um Europa. Napoleon verbindet Militärreform, Verwaltung und politische Neuordnung – und zwingt fast alle europäischen Staaten, sich zu modernisieren, zu verbünden oder zu zerbrechen.'
        },
        {
            id: 526,
            content: 'Wiener Kongress',
            start: new Date(1814, 8, 1),
            eventTitle: 'Wiener Kongress: Europa wird neu geordnet',
            eventDate: '1814–1815',
            eventDescription: 'Die Siegermächte versuchen, nach Jahren der Umwälzung Stabilität herzustellen: Grenzen werden verschoben, Dynastien restauriert, Machtbalance geplant. Gleichzeitig bleibt die revolutionäre Idee in der Welt – Ordnung wird gebaut, aber nicht mehr „unschuldig“.'
        },
        {
            id: 528,
            content: 'Galileos "Dialog"',
            start: new Date(1632, 0, 1),
            eventTitle: 'Galileo veröffentlicht den „Dialog“',
            eventDate: '1632',
            eventDescription: 'Galileo argumentiert öffentlich für das kopernikanische Weltbild und macht Beobachtung/Argumentation zu einer Machtfrage. Das Ereignis steht für den Bruch: Autorität allein reicht nicht mehr – wer überzeugen will, braucht Belege, Modelle und nachvollziehbare Argumente.'
        },
        {
            id: 529,
            content: 'Royal Society',
            start: new Date(1660, 10, 28),
            eventTitle: 'Royal Society: Wissenschaft wird institutionell',
            eventDate: '1660',
            eventDescription: 'In London entsteht mit der Royal Society eine dauerhafte Infrastruktur für Forschung: Austausch, Experimente, Reputation, Veröffentlichung. Das ist der Schritt von „Genies mit Ideen“ hin zu Wissenschaft als organisiertem System, das Wissen kontinuierlich produziert.'
        },
        {
            id: 530,
            content: 'Isaac Newton',
            start: new Date(1687, 6, 5),
            eventTitle: 'Newton veröffentlicht die „Principia“',
            eventDate: '1687',
            eventDescription: 'Newton bündelt Physik und Astronomie in einem mathematischen Rahmen (Bewegungsgesetze, Gravitation) und macht Natur berechenbar. Ab hier wird „Fortschritt“ technisch: Wenn Regeln bekannt sind, kann man planen, konstruieren, optimieren – die Denkweise hinter späterer Ingenieurs- und Industriewelt.'
        },
        {
            id: 532,
            content: 'Aufklärung publiziert',
            start: new Date(1751, 6, 1),
            eventTitle: 'Encyclopédie: Aufklärung wird zum Massenprojekt',
            eventDate: 'ab 1751',
            eventDescription: 'Mit der Encyclopédie wird Wissen gesammelt, standardisiert und in eine Form gebracht, die sich verbreiten lässt. In diesem Umfeld wirken dann auch die großen politischen Baupläne und Debatten: Gewaltenteilung (Montesquieu), Religionskritik und Öffentlichkeit (Voltaire), Volkssouveränität (Rousseau) und später die Zuspitzung „Sapere aude“ (Kant) – als intellektuelle Rampe zu Revolutionen und Verfassungsstaat.'
        },
        {
            id: 538,
            content: 'Sklavenhandel beginnt',
            start: new Date(1502, 0, 1),
            eventTitle: 'Beginn des transatlantischen Sklavenhandels',
            eventDate: 'ab 1502',
            eventDescription: 'Spanische Kolonien beginnen, versklavte Afrikaner in die Karibik zu bringen und als Arbeitskraft in einem kolonialen Produktionssystem einzusetzen. Daraus wächst eine atlantische Wirtschaftsordnung, die Europas Reichtum, Häfen, Versicherungen und Staatsfinanzen über Jahrhunderte mitprägt.'
        },
        {
            id: 539,
            content: 'Portugal in Indien',
            start: new Date(1510, 0, 1),
            eventTitle: 'Portugal erobert Goa: europäische Machtbasis in Asien',
            eventDate: '1510',
            eventDescription: 'Die Portugiesen erobern Goa und schaffen damit einen dauerhaften Stützpunkt im Indischen Ozean. So wird Expansion in Asien nicht nur Fahrt und Handel, sondern auch Verwaltung, Militär und langfristige Präsenz entlang der Seewege.'
        },
        {
            id: 540,
            content: 'Manila-Galeonen',
            start: new Date(1565, 0, 1),
            eventTitle: 'Manila–Acapulco: Pazifikhandel verbindet Amerika und Asien',
            eventDate: 'ab 1565',
            eventDescription: 'Mit der Manila-Galeonenroute entsteht eine regelmäßige Verbindung zwischen den Philippinen und Mexiko. Silber aus Amerika und Waren aus Asien werden in ein System gebracht, das Europas Kolonialreiche faktisch zu einem frühen globalen Handelsnetz zusammenschweißt.'
        },
        {
            id: 541,
            content: 'Sklavenhandel nach Nordamerika',
            start: new Date(1619, 7, 25),
            eventTitle: 'Erste Afrikaner in Virginia (Point Comfort)',
            eventDate: 'August 1619',
            eventDescription: 'In Virginia werden die ersten gefangenen Afrikaner an englische Kolonisten übergeben. Damit beginnt (in der englischen Welt) die Entwicklung hin zu einem dauerhaft rassifizierten Sklavereisystem, das die spätere Geschichte Nordamerikas und Europas Atlantikpolitik direkt beeinflusst.'
        },
    ]
    },
    {
        id: 'industrialisierung',
        label: 'Industrialisierung',
        colorClass: 'industrial',
        events: [
        {
            id: 601,
            content: 'Spinning Jenny',
            start: new Date(1764, 0, 1),
            eventTitle: 'Spinning Jenny: der textile Produktivitätssprung',
            eventDate: 'ab 1764',
            eventDescription: 'Mit der Spinning Jenny kann eine Person mehrere Fäden gleichzeitig spinnen – ein direkter Angriff auf die Engpässe der Textilproduktion. Hier kippt die Logik langsam: Nicht nur Handel und Kolonien zählen, sondern Maschinen, Energie und Skalierung.'
        },

        {
            id: 602,
            content: 'Sklavenhandel Verbot',
            start: new Date(1807, 2, 25),
            eventTitle: 'Großbritannien verbietet den Sklavenhandel',
            eventDate: '1807',
            eventDescription: 'Das britische Parlament verbietet den transatlantischen Sklavenhandel im Empire. Damit kippt ein zentraler Pfeiler der bisherigen Atlantikökonomie: Moral, Politik, Kriegsmacht (Marine) und Interessen beginnen, das System schrittweise zurückzudrängen.'
        },

        {
            id: 603,
            content: 'Corn Laws',
            start: new Date(1846, 5, 25),
            eventTitle: 'Corn Laws: Freihandel setzt sich in Großbritannien durch',
            eventDate: '1846',
            eventDescription: 'Mit der Aufhebung der Corn Laws wird Handelspolitik sichtbar zu einem Machtinstrument der Industriegesellschaft. Günstigere Lebensmittel entlasten Städte und Arbeiterhaushalte – und Großbritannien positioniert sich stärker als Drehscheibe eines globalen Handels- und Finanzsystems.'
        },

        {
            id: 604,
            content: 'Eisenbahn',
            start: new Date(1825, 8, 27),
            eventTitle: 'Eisenbahn: Transport wird billig, schnell und massenhaft',
            eventDate: '27. September 1825',
            eventDescription: 'Frühe Bahnlinien zeigen, dass Rohstoffe, Güter und Menschen in einer neuen Größenordnung beweglich werden. Das integriert Märkte, verändert Stadtwachstum und macht Logistik (später auch Militärlogistik) zu einem Schlüssel industrieller Macht.'
        },

        {
            id: 605,
            content: 'Reform Act',
            start: new Date(1832, 5, 7),
            eventTitle: 'Reform Act: Industrie- und Handelsstädte gewinnen politisches Gewicht',
            eventDate: '7. Juni 1832',
            eventDescription: 'Die Reform verschiebt Einfluss zugunsten urbaner Zentren, die vom Handel und von Industrie geprägt sind. Dadurch können Infrastruktur, Kredit, Verwaltung und Weltmarktpolitik leichter als nationale Strategie organisiert werden.'
        },

        {
            id: 606,
            content: 'Opiumkrieg',
            start: new Date(1839, 0, 1),
            eventTitle: 'Erster Opiumkrieg: Militär setzt Handelsordnung durch',
            eventDate: '1839–1842',
            eventDescription: 'Großbritannien nutzt industrielle Überlegenheit (Flotte, Waffen, Logistik), um chinesische Handelspolitik zu brechen. Das wird zum Muster einer Epoche: Weltmarktintegration entsteht nicht nur durch „Handel“, sondern durch Zwang, Verträge und Gewalt.'
        },

        {
            id: 607,
            content: 'Nanjing',
            start: new Date(1842, 7, 29),
            eventTitle: 'Vertrag von Nanjing: „ungleiche Verträge“ als imperiales Standardmodell',
            eventDate: '29. August 1842',
            eventDescription: 'Der Vertrag öffnet Häfen, etabliert Sonderrechte und verschiebt Souveränität zugunsten westlicher Mächte. Damit wird Handelspolitik direkt zu Geopolitik – und Recht zu einem Werkzeug der Macht.'
        },

        {
            id: 608,
            content: 'Telegraf',
            start: new Date(1844, 4, 24),
            eventTitle: 'Telegrafie: Information wird zur Echtzeit-Ressource',
            eventDate: '24. Mai 1844',
            eventDescription: 'Märkte, Diplomatie und Militär profitieren von schneller Koordination über große Entfernungen. Wer Kommunikationsnetze kontrolliert, kann Wirtschaft und Politik effizienter steuern – und Krisen verbreiten sich schneller.'
        },

        {
            id: 609,
            content: 'Manifest',
            start: new Date(1848, 1, 21),
            eventTitle: 'Kommunistisches Manifest: Industriegesellschaft wird ideologisch erklärbar',
            eventDate: '21. Februar 1848',
            eventDescription: 'Marx und Engels formulieren Kapitalismus als Systemkonflikt zwischen Klassen und machen soziale Frage politisch scharf. Das wirkt langfristig in Parteien, Gewerkschaften, Revolutionen – und später in die globale Systemkonkurrenz hinein.'
        },

        {
            id: 610,
            content: '1848 Revol.',
            start: new Date(1848, 2, 1),
            eventTitle: 'Revolutionen: Europa ringt um Nation, Verfassung und Teilhabe',
            eventDate: '1848/1849',
            eventDescription: 'Aufstände und Krisen reichen von Paris über Wien bis Berlin und setzen Monarchien unter Druck. Auch wo vieles scheitert, bleibt die politische Agenda dauerhaft verschoben: Staatlichkeit, Rechte und nationale Einheit werden neu verhandelt.'
        },

        {
            id: 611,
            content: 'Leibeigenschaft',
            start: new Date(1848, 0, 1),
            eventTitle: 'Bauernbefreiung: Leibeigenschaft und Frondienste werden in Mitteleuropa abgebaut',
            eventDate: 'um 1848',
            eventDescription: 'Im Umfeld der Revolutionen werden in Teilen Europas feudale Bindungen gelockert oder aufgehoben. Damit verschieben sich Arbeitsmärkte, Eigentumsstrukturen und Staatseinnahmen – die soziale Basis der Industriegesellschaft wird breiter, aber auch konfliktgeladener.'
        },

        {
            id: 612,
            content: 'Krimkrieg',
            start: new Date(1853, 9, 4),
            eventTitle: 'Krimkrieg: „moderne“ Logistik trifft auf alte Imperien',
            eventDate: '1853–1856',
            eventDescription: 'Frankreich und Großbritannien kämpfen gemeinsam mit dem Osmanischen Reich gegen Russland. Der Krieg zeigt, wie wichtig Versorgung, Kommunikation und Öffentlichkeit werden – und wie Industriekapazität militärische Stärke zunehmend bestimmt.'
        },

        {
            id: 613,
            content: 'Bessemer',
            start: new Date(1856, 0, 1),
            eventTitle: 'Bessemer-Verfahren: Stahl wird zur Massenware',
            eventDate: '1856',
            eventDescription: 'Günstiger Stahl ermöglicht Schienen, Brücken, Schiffbau und später eine neue Qualität von Waffenproduktion. Infrastruktur und Rüstung werden skalierbar – und damit auch die Macht, globale Räume zu kontrollieren.'
        },

        {
            id: 614,
            content: 'Darwin',
            start: new Date(1859, 10, 24),
            eventTitle: 'Darwin: Evolutionstheorie erschüttert das Weltbild',
            eventDate: '24. November 1859',
            eventDescription: 'Naturwissenschaft wird zu einem dominanten Deutungsrahmen moderner Gesellschaften. Das stärkt Forschung, Bildung und Technikglauben – und beeinflusst Debatten über Fortschritt, Mensch und Ordnung.'
        },

        {
            id: 615,
            content: 'Indien-Aufstand',
            start: new Date(1857, 4, 10),
            eventTitle: 'Indischer Aufstand: Das Empire wird zur direkten Kronherrschaft',
            eventDate: '1857–1858',
            eventDescription: 'Der Aufstand gegen die East India Company eskaliert zu einem imperialen Wendepunkt. Großbritannien reorganisiert Herrschaft und Militär, und Indien wird noch systematischer als Rohstoffquelle, Absatzmarkt und strategisches Zentrum eingebunden.'
        },

        {
            id: 616,
            content: 'Opiumkrieg II',
            start: new Date(1856, 0, 1),
            eventTitle: 'Zweiter Opiumkrieg: China wird tiefer in ein Zwangssystem von Handel und Verträgen gedrückt',
            eventDate: '1856–1860',
            eventDescription: 'Großbritannien und Frankreich setzen erneut militärisch Interessen durch. Die Folge ist eine weitere Schwächung staatlicher Souveränität und eine beschleunigte Öffnung von Häfen, Privilegien und Einflusszonen.'
        },

        {
            id: 617,
            content: 'Verbrenner',
            start: new Date(1860, 0, 23),
            eventTitle: 'Lenoir-Motor: der Verbrennungsmotor wird praktisch nutzbar',
            eventDate: '23. Januar 1860',
            eventDescription: 'Der Motor zeigt, dass Energie nicht nur aus Dampf kommen muss. Das öffnet langfristig den Weg zu Automobil, petrochemischer Industrie, neuer Mobilität – und einer Geopolitik, in der Öl eine strategische Rolle bekommt.'
        },

        {
            id: 618,
            content: 'Bürgerkrieg USA',
            start: new Date(1861, 3, 12),
            eventTitle: 'Amerikanischer Bürgerkrieg: Industrie wird zur Kriegsbasis',
            eventDate: '1861–1865',
            eventDescription: 'Eisenbahn, Waffenproduktion und Versorgung entscheiden über Durchhaltefähigkeit. Nach dem Krieg beschleunigen sich Industrialisierung und Staatskapazität – ein wichtiger Schritt auf dem Weg zur späteren Weltmachtrolle der USA.'
        },

        {
            id: 619,
            content: 'Leibeigenschaft RU',
            start: new Date(1861, 2, 3),
            eventTitle: 'Bauernbefreiung in Russland: Modernisierung trifft auf neue soziale Spannungen',
            eventDate: '3. März 1861',
            eventDescription: 'Mit der Aufhebung der Leibeigenschaft soll wirtschaftliche Entwicklung möglich werden. Gleichzeitig bleiben Landfragen, Schulden und Ungleichheit so konfliktgeladen, dass Reform und Repression dauerhaft nebeneinander stehen.'
        },

        {
            id: 620,
            content: 'Internationale',
            start: new Date(1864, 8, 28),
            eventTitle: 'Erste Internationale: Arbeiterbewegung wird grenzüberschreitend',
            eventDate: '28. September 1864',
            eventDescription: 'Industriegesellschaften produzieren nicht nur Wohlstand, sondern Massenkonflikte um Löhne, Rechte und politische Teilhabe. Die Organisierung über Grenzen hinweg macht Sozialpolitik und Parteienbildung zu strukturellen Machtfaktoren.'
        },

        {
            id: 621,
            content: 'Kabel',
            start: new Date(1866, 6, 27),
            eventTitle: 'Transatlantikkabel: Europa und Nordamerika werden „echtzeitnah“ verbunden',
            eventDate: '27. Juli 1866',
            eventDescription: 'Finanzmärkte, Diplomatie und Nachrichtenflüsse beschleunigen sich drastisch. Das stärkt globale Koordination – aber auch die Geschwindigkeit, mit der Krisen international durchschlagen.'
        },

        {
            id: 622,
            content: 'Meiji',
            start: new Date(1868, 0, 3),
            eventTitle: 'Meiji-Restauration: Japan industrialisiert sich als Staatsprojekt',
            eventDate: 'ab 1868',
            eventDescription: 'Japan baut Militär, Verwaltung und Industrie nach westlichen Vorbildern um. Damit entsteht ein neuer nicht-europäischer Machtpol, der zeigt, dass Industrialisierung ein direkter Machtmultiplikator ist.'
        },

        {
            id: 623,
            content: 'Suez',
            start: new Date(1869, 10, 17),
            eventTitle: 'Suezkanal: Seewege werden zur Geopolitik',
            eventDate: '17. November 1869',
            eventDescription: 'Die Route zwischen Europa und Südasien wird deutlich kürzer. Engpässe, Häfen und Nachschubstationen gewinnen strategische Bedeutung – imperiale Macht wird stärker über Infrastruktur organisiert.'
        },

        {
            id: 624,
            content: 'DE/FR Krieg',
            start: new Date(1870, 6, 19),
            eventTitle: 'Deutsch-Französischer Krieg: Reichsgründung verschiebt die Machtbalance',
            eventDate: '1870–1871',
            eventDescription: 'Der Krieg endet mit einer neuen Ordnung in Europa: Ein geeintes Deutschland tritt als Industrie- und Militärmacht auf. Bündnisse, Rüstung und Kolonialkonkurrenz werden in den folgenden Jahrzehnten deutlich schärfer.'
        },

        {
            id: 625,
            content: 'Telefon',
            start: new Date(1876, 2, 10),
            eventTitle: 'Telefon: Koordination von Unternehmen und Staat wird unmittelbarer',
            eventDate: '10. März 1876',
            eventDescription: 'Kommunikation wird schneller und weniger abhängig von physischer Post. Das begünstigt große Organisationen, komplexe Lieferketten und moderne Verwaltung – ein stiller, aber enormer Produktivitätsschub.'
        },

        {
            id: 626,
            content: 'Elektrisches Licht',
            start: new Date(1879, 9, 22),
            eventTitle: 'Elektrisches Licht: Städte und Fabriken lösen sich vom Tagesrhythmus',
            eventDate: '22. Oktober 1879',
            eventDescription: 'Beleuchtung verändert Arbeit, Sicherheit und urbanes Leben. Energieinfrastruktur wird zur kritischen Grundlage industrieller Macht – und zur Voraussetzung neuer Konsum- und Arbeitsformen.'
        },

        {
            id: 627,
            content: 'Berlin-Konferenz',
            start: new Date(1884, 10, 15),
            eventTitle: 'Berliner Konferenz: koloniale Aufteilung wird formalisiert',
            eventDate: '1884–1885',
            eventDescription: 'Europäische Mächte legen Regeln und Ansprüche für koloniale Expansion fest. Die Folge ist eine beschleunigte Besetzung, Grenzziehung und wirtschaftliche Einbindung Afrikas in europäische Industrie- und Finanzzentren.'
        },

        {
            id: 628,
            content: 'Kongo-Freistaat',
            start: new Date(1885, 1, 5),
            eventTitle: 'Kongo-Freistaat: imperiale Ausbeutung erreicht ein Extrem',
            eventDate: 'ab 1885',
            eventDescription: 'Rohstoffgewinnung wird mit einem System aus Zwang, Gewalt und Kontrolle organisiert. Das zeigt die dunkle Rückseite industrieller Nachfrage: globale Lieferketten können auf massiver Entrechtung beruhen.'
        },

        {
            id: 629,
            content: 'Automobil',
            start: new Date(1886, 0, 29),
            eventTitle: 'Benz patentiert das Automobil: Mobilität wird industriell',
            eventDate: '29. Januar 1886',
            eventDescription: 'Das Auto wird zur Blaupause einer neuen Mobilitätsordnung mit Straßenbau, Zulieferindustrien und veränderter Stadtgeografie. Langfristig wächst die strategische Rolle von Öl, Motorentechnik und globaler Logistik.'
        },

        {
            id: 630,
            content: 'Fashoda',
            start: new Date(1898, 8, 18),
            eventTitle: 'Fashoda-Krise: Imperien geraten an den Rand eines Krieges',
            eventDate: '18. September 1898',
            eventDescription: 'Frankreich und Großbritannien stoßen in Afrika direkt aufeinander und testen die Grenzen imperialer Expansion. Auch ohne Krieg wird klar: Kolonialpolitik wirkt zurück nach Europa und verschärft Rivalität und Bündniskalkül.'
        },

        {
            id: 631,
            content: 'Spanisch-USA',
            start: new Date(1898, 3, 21),
            eventTitle: 'Spanisch-Amerikanischer Krieg: USA treten als imperiale Macht auf',
            eventDate: 'ab 21. April 1898',
            eventDescription: 'Der Krieg markiert den Sprung der USA in eine globale Präsenz jenseits des Kontinents. Die Weltordnung wird stärker zu einem Wettbewerb mehrerer Industrie- und Seemächte.'
        },

        {
            id: 632,
            content: 'Boxeraufstand',
            start: new Date(1900, 5, 20),
            eventTitle: 'Boxeraufstand: internationale Intervention sichert Einfluss und Handel',
            eventDate: '1900',
            eventDescription: 'Eine Allianz mehrerer Mächte greift militärisch ein, um Privilegien und Präsenz abzusichern. Das zeigt, wie imperiale Ordnung zunehmend „multinational“ durchgesetzt wird, wenn Interessen übereinstimmen.'
        },

        {
            id: 633,
            content: 'Russland/Japan',
            start: new Date(1904, 1, 8),
            eventTitle: 'Russisch-Japanischer Krieg: ein Imperium verliert gegen einen neuen Machtstaat',
            eventDate: '1904–1905',
            eventDescription: 'Japans Sieg erschüttert die Annahme, dass moderne Militär- und Industriekraft europäisch bleiben müsse. Nationalbewegungen und Machtkalküle weltweit reagieren darauf – auch in kolonialen Räumen.'
        },

        {
            id: 634,
            content: 'Titanic',
            start: new Date(1912, 3, 15),
            eventTitle: 'Titanic: Technik, Prestige und Sicherheitsillusion',
            eventDate: '15. April 1912',
            eventDescription: 'Der Untergang wird zum Symbol dafür, dass technische Größe ohne Sicherheitskultur katastrophal enden kann. Internationale Regeln und Standards in der Seefahrt werden in der Folge sichtbarer und strenger.'
        },

        {
            id: 635,
            content: 'Fließband',
            start: new Date(1913, 11, 1),
            eventTitle: 'Fließband: Arbeit wird standardisiert, Konsum wird massentauglich',
            eventDate: 'ab Dezember 1913',
            eventDescription: 'Das bewegte Fließband senkt Produktionszeiten drastisch und verändert Qualifikation, Lohnsysteme und Arbeitsorganisation. Massenproduktion wird zur Grundlage moderner Konsumgesellschaften – und zur Basis gigantischer Rüstungskapazitäten im Krieg.'
        },

        {
            id: 636,
            content: 'Panamakanal',
            start: new Date(1914, 7, 15),
            eventTitle: 'Panamakanal: globale Seewege werden neu sortiert',
            eventDate: '15. August 1914',
            eventDescription: 'Der Kanal verkürzt Routen zwischen Atlantik und Pazifik und verändert Handel und Marineplanung. Infrastruktur wird zur strategischen Ressource, die Machtprojektion beschleunigt.'
        },

        {
            id: 637,
            content: '1. Weltkrieg',
            start: new Date(1914, 5, 28),
            eventTitle: 'Sarajevo: Bündnissysteme eskalieren zum Ersten Weltkrieg',
            eventDate: '28. Juni 1914 (Krieg ab Juli/August 1914)',
            eventDescription: 'Das Attentat löst eine Kettenreaktion aus, in der Österreich-Ungarn, Deutschland, Russland, Frankreich und Großbritannien in den Krieg rutschen. Der Konflikt wird zum industriellen Massenkrieg: Materialschlachten, Kriegswirtschaft, Propaganda und enorme Verluste prägen Europa.'
        },

        {
            id: 638,
            content: 'Marne',
            start: new Date(1914, 8, 6),
            eventTitle: 'Marne: Der Bewegungskrieg scheitert, der Stellungskrieg beginnt',
            eventDate: 'September 1914',
            eventDescription: 'Die Front stabilisiert sich in Frankreich und macht den Krieg zu einem Abnutzungskonflikt. Industrie, Nachschub, Artillerie und Menschenreserven werden wichtiger als „Genialität“ einzelner Feldzüge.'
        },

        {
            id: 639,
            content: 'Verdun & Somme',
            start: new Date(1916, 1, 21),
            eventTitle: 'Verdun: Symbol der Materialschlacht',
            eventDate: '1916',
            eventDescription: 'Die Kämpfe werden zum Inbegriff des Abnutzungskrieges zwischen Deutschland und Frankreich/England. Der Krieg wird noch stärker als Wettbewerb industrieller Kapazität, Organisation und Durchhaltefähigkeit sichtbar.'
        },
        {
            id: 641,
            content: 'USA Eintritt',
            start: new Date(1917, 3, 6),
            eventTitle: 'USA treten in den Krieg ein: Finanz- und Industriekraft verschiebt das Kräfteverhältnis',
            eventDate: '6. April 1917',
            eventDescription: 'Die USA bringen Kredite, Industrieproduktion und Truppen in einer neuen Größenordnung ein. Damit verschiebt sich der Schwerpunkt der Weltordnung weiter weg von Europa hin zu einer transatlantischen Machtkonstellation.'
        },

        {
            id: 642,
            content: 'Oktoberrevolution',
            start: new Date(1917, 10, 7),
            eventTitle: 'Oktoberrevolution: Bolschewiki übernehmen in Russland die Macht',
            eventDate: '7. November 1917',
            eventDescription: 'Die Revolution beendet die alte Herrschaftsordnung und schafft einen ideologischen Gegenpol zum liberalen Kapitalismus. Wladimir Iljitsch Lenin wird dadurch bald die Sowejtunion anführen.'
        },

        {
            id: 643,
            content: 'Novemberrevolution',
            start: new Date(1918, 10, 9),
            eventTitle: 'Novemberrevolution: Das Kaiserreich bricht zusammen, die Republik entsteht',
            eventDate: '9. November 1918',
            eventDescription: 'In Deutschland eskaliert der Umbruch nach Kriegsniederlage und Versorgungskrise: Monarchie und alte Autoritäten verlieren Legitimität. Die neue Ordnung startet unter dem Druck politischer Radikalisierung und massiver ökonomischer Krisen.'
        },

        {
            id: 644,
            content: 'Versailles',
            start: new Date(1918, 10, 11),
            eventTitle: 'Waffenstillstand und Versailles: Frieden, der neue Konflikte erzeugt',
            eventDate: '11. November 1918 / 28. Juni 1919',
            eventDescription: 'Der Krieg endet formal, aber Grenzfragen, Reparationen, Schulden und nationale Kränkungen destabilisieren die Zwischenkriegszeit. Der Frieden wird zur Grundlage für Radikalisierung, Revisionismus und eine fragile internationale Ordnung.'
        },

        {
            id: 645,
            content: 'Völkerbund',
            start: new Date(1920, 0, 10),
            eventTitle: 'Völkerbund: kollektive Sicherheit als Idee ohne harte Durchsetzung',
            eventDate: 'ab 10. Januar 1920',
            eventDescription: 'Eine internationale Institution soll Konflikte eindämmen und Kooperation stärken. In den zentralen Krisen der Zwischenkriegszeit zeigt sich jedoch, wie abhängig solche Regeln von Großmachtinteressen bleiben.'
        },

        {
            id: 646,
            content: 'Mussolini',
            start: new Date(1922, 9, 28),
            eventTitle: 'Marsch auf Rom: Mussolini etabliert den Faschismus in Italien',
            eventDate: '28. Oktober 1922',
            eventDescription: 'Die Machtübernahme verbindet Straßenmobilisierung, Gewalt und politische Deals mit Eliten. Italien wird zu einem frühen Modell autoritärer Massenpolitik, das in Europa als Option sichtbar wird.'
        },

        {
            id: 647,
            content: 'Hyperinflation',
            start: new Date(1923, 10, 15),
            eventTitle: 'Rentenmark: Die Hyperinflation in Deutschland wird gestoppt',
            eventDate: '15. November 1923',
            eventDescription: 'Die Währungskrise vernichtet Ersparnisse und erschüttert Vertrauen in Institutionen. Die Stabilisierung löst nicht alle politischen Folgen – Radikalisierung und Delegitimierung wirken weiter.'
        },

        {
            id: 648,
            content: 'Börsencrash',
            start: new Date(1929, 9, 29),
            eventTitle: 'Börsencrash: Die Weltwirtschaft rutscht in die Große Depression',
            eventDate: '29. Oktober 1929',
            eventDescription: 'Der Crash in den USA reißt Banken, Handel und Industrie international mit. Massenarbeitslosigkeit und politische Krisen beschleunigen den Aufstieg autoritärer Bewegungen und destabilisieren internationale Zusammenarbeit.'
        },

        {
            id: 649,
            content: 'Hitler',
            start: new Date(1933, 0, 30),
            eventTitle: 'Machtübernahme Hitlers: Deutschland wird zur Diktatur',
            eventDate: '30. Januar 1933',
            eventDescription: 'Der Staat wird Schritt für Schritt gleichgeschaltet, Opposition ausgeschaltet und Politik mit Propaganda und Gewalt durchorganisiert. Aufrüstung und Expansionspolitik werden zum zentralen Projekt – mit katastrophalen Folgen für Europa.'
        },

        {
            id: 650,
            content: 'Spanienkrieg',
            start: new Date(1936, 6, 17),
            eventTitle: 'Spanischer Bürgerkrieg: Francos Putsch spaltet Spanien und internationalisiert den Konflikt',
            eventDate: 'ab 17. Juli 1936',
            eventDescription: 'Der Militärputsch unter Franco führt zum Bürgerkrieg zwischen Republikanern und Nationalisten. Ausländische Unterstützung, Luftkrieg und Propaganda machen Spanien zum Vorfeld des kommenden Großkriegs in Europa.'
        },

        {
            id: 651,
            content: '2. Weltkrieg',
            start: new Date(1939, 8, 1),
            eventTitle: 'Überfall auf Polen: Beginn des Zweiten Weltkriegs in Europa',
            eventDate: '1. September 1939',
            eventDescription: 'Deutschland überfällt Polen und löst Kriegserklärungen der Westmächte aus. Der Krieg wird zu einem totalisierten industriellen Konflikt, in dem Produktion, Rohstoffe, Forschung und Mobilisierung ganzer Gesellschaften über Sieg oder Niederlage entscheiden.'
        },

        {
            id: 652,
            content: 'Barbarossa',
            start: new Date(1941, 5, 22),
            eventTitle: 'Unternehmen Barbarossa: Deutschland greift die Sowjetunion an',
            eventDate: '22. Juni 1941',
            eventDescription: 'Der Krieg im Osten wird als Vernichtungs- und Eroberungskrieg geführt und eskaliert die Gewalt in Europa massiv. Logistik, Rüstung und Menschenreserven bestimmen zunehmend den Kriegsverlauf.'
        },

        {
            id: 653,
            content: 'Pearl Harbor',
            start: new Date(1941, 11, 7),
            eventTitle: 'Pearl Harbor: Die USA treten in den Zweiten Weltkrieg ein',
            eventDate: '7. Dezember 1941',
            eventDescription: 'Der Angriff Japans macht den Krieg endgültig global und verbindet Atlantik und Pazifik. US-Industriekapazität und Ressourcen werden in der Folge zu einem entscheidenden strategischen Vorteil der Alliierten.'
        },

        {
            id: 654,
            content: 'Stalingrad',
            start: new Date(1942, 7, 23),
            eventTitle: 'Stalingrad: Der Krieg kippt an der Ostfront',
            eventDate: 'ab August 1942 / Kapitulation 1943',
            eventDescription: 'Die Schlacht wird zum Symbol der Material- und Abnutzungskriegslogik. Danach verschiebt sich das Kräfteverhältnis zunehmend gegen Deutschland, während die sowjetische Offensive langfristig Richtung Mitteleuropa drängt.'
        },

        {
            id: 655,
            content: 'D-Day',
            start: new Date(1944, 5, 6),
            eventTitle: 'D-Day: Die Westalliierten landen in der Normandie',
            eventDate: '6. Juni 1944',
            eventDescription: 'Die Landung eröffnet die zweite Front in Westeuropa. Luftüberlegenheit, Treibstoff, Logistik und industrielle Versorgung ermöglichen den Vormarsch bis nach Deutschland.'
        },

        {
            id: 656,
            content: 'Auschwitz',
            start: new Date(1945, 0, 27),
            eventTitle: 'Auschwitz: Befreiung macht das Ausmaß industrieller Vernichtung sichtbar',
            eventDate: '27. Januar 1945',
            eventDescription: 'Die Rote Armee erreicht Auschwitz und befreit die verbliebenen Häftlinge. Das Lager steht wie kaum ein anderer Ort für die Verbindung aus Bürokratie, Technik, Gewaltapparat und massenhafter Ermordung in der europäischen Katastrophe.'
        },

        {
            id: 657,
            content: 'Kapitulation',
            start: new Date(1945, 4, 8),
            eventTitle: 'Kapitulation Deutschlands: Der Krieg endet in Europa',
            eventDate: '8. Mai 1945',
            eventDescription: 'Europa ist wirtschaftlich, politisch und moralisch zerstört. Die Nachkriegsordnung verschiebt Machtzentren und leitet den Übergang in eine neue Welt ein, in der Institutionen, Sicherheit und Wirtschaftssysteme neu gebaut werden.'
        },

        {
            id: 658,
            content: 'Atombombe',
            start: new Date(1945, 7, 6),
            eventTitle: 'Hiroshima: Atombombe eröffnet das nukleare Zeitalter',
            eventDate: '6. August 1945',
            eventDescription: 'Der Abwurf zeigt eine neue Dimension von Zerstörungskraft und verändert Abschreckung und Weltpolitik dauerhaft. Japan kapituliert kurz darauf.'
        },
        {
        id: 660,
        content: 'Lenin/Stalin',
        start: new Date(1924, 0, 21),
        eventTitle: 'Lenins Tod: Machtkampf endet in Stalins Diktatur',
        eventDate: '21. Januar 1924 (Machtkonsolidierung bis Ende der 1920er)',
        eventDescription: 'Nach Lenins Tod beginnt ein Machtkampf in der sowjetischen Führung. Stalin nutzt seine Parteipositionen und Bündnisse, um Rivalen auszuschalten und die UdSSR in Richtung persönlicher Diktatur zu formen.'
    }]
    },
    {
        id: 'moderne',
        label: 'Moderne',
        colorClass: 'modern',
        events: [
            {
                id: 701,
                content: 'UNO',
                start: new Date(1945, 9, 24),
                eventTitle: 'Vereinte Nationen: Weltordnung als Institution',
                eventDate: '24. Oktober 1945',
                eventDescription: 'Mit der UNO entsteht eine Organisation, die internationale Konflikte, Sicherheit und Zusammenarbeit dauerhaft verhandeln soll. Nach dem Zweiten Weltkrieg wird „Weltpolitik“ stärker über Regeln, Diplomatie und internationale Legitimität organisiert.'
            },

            {
                id: 702,
                content: 'Nürnberg',
                start: new Date(1945, 10, 20),
                eventTitle: 'Nürnberger Prozesse: Verbrechen werden juristisch geahndet',
                eventDate: 'ab 20. November 1945',
                eventDescription: 'Führende Nationalsozialisten werden vor Gericht gestellt, statt nur politisch „besiegt“ zu sein. Das prägt die Idee, dass Kriegsverbrechen und Verbrechen gegen die Menschlichkeit strafrechtlich verfolgt werden können – auch gegen staatliche Eliten.'
            },

            {
                id: 703,
                content: 'Bretton Woods',
                start: new Date(1945, 0, 1),
                eventTitle: 'Weltbank & IWF: Wirtschaftsordnung wird global „gebaut“',
                eventDate: 'ab 1944/45',
                eventDescription: 'Aus dem Bretton-Woods-System entstehen Institutionen wie IWF und Weltbank, die Stabilität, Wiederaufbau und internationale Finanzregeln fördern sollen. Damit wird Geldpolitik und Kreditvergabe endgültig zu einem Werkzeug globaler Ordnungspolitik.'
            },

            {
                id: 704,
                content: 'Israel',
                start: new Date(1948, 4, 14),
                eventTitle: 'Gründung Israels: Staat entsteht im Kontext des Mandatsendes',
                eventDate: '14. Mai 1948',
                eventDescription: 'David Ben-Gurion proklamiert die „Erklärung über die Errichtung des Staates Israel“ am Ende des britischen Mandats. Das Ereignis ist direkt mit dem Krieg von 1948 verknüpft und wird zu einem Kernpunkt der Nahostkonflikte bis heute.'
            },

            {
                id: 705,
                content: 'Kalter Krieg',
                start: new Date(1947, 0, 1),
                eventTitle: 'Kalter Krieg: Systemkonflikt bestimmt die Weltpolitik',
                eventDate: 'ab 1947',
                eventDescription: 'Die Nachkriegsordnung kippt in eine Blockkonfrontation zwischen USA und UdSSR. Konflikte werden oft indirekt geführt: über Bündnisse, Aufrüstung, Propaganda, Stellvertreterkriege und Einflusszonen.'
            },
            {
                id: 707,
                content: 'Marshallplan',
                start: new Date(1947, 5, 5),
                eventTitle: 'Marshallplan: Wiederaufbau als geopolitische Stabilisierung',
                eventDate: 'ab 1947',
                eventDescription: 'US-Hilfen fördern wirtschaftliche Erholung in Westeuropa und binden Länder politisch an den Westen. Wohlstand wird Teil der Sicherheitsstrategie: Wachstum soll Extremismus und Instabilität verhindern.'
            },

            {
                id: 708,
                content: 'Berlin-Blockade',
                start: new Date(1948, 5, 24),
                eventTitle: 'Berlin-Blockade/Luftbrücke: Versorgung wird zur Machtdemonstration',
                eventDate: '1948–1949',
                eventDescription: 'Die Sowjetunion blockiert Landwege nach West-Berlin; die Westmächte reagieren mit der Luftbrücke und halten die Stadt durch massive Versorgung am Leben. Berlin wird damit früh zum Symbol, dass der Systemkonflikt auch ohne direkten Krieg eskalieren kann.'
            },

            {
                id: 709,
                content: 'Teilung DE',
                start: new Date(1949, 4, 23),
                eventTitle: 'Teilung Deutschlands: BRD und DDR entstehen als Gegensysteme',
                eventDate: '23. Mai 1949 / 7. Oktober 1949',
                eventDescription: 'Mit dem Grundgesetz entsteht die Bundesrepublik Deutschland (BRD) als parlamentarische Demokratie. Wenige Monate später wird die DDR im sowjetischen Einflussbereich gegründet – als sozialistischer Staat unter der dominierenden SED, was die deutsche Teilung politisch zementiert.'
            },

            {
                id: 710,
                content: 'NATO',
                start: new Date(1949, 3, 4),
                eventTitle: 'NATO: Sicherheit wird als Bündnis organisiert',
                eventDate: '4. April 1949',
                eventDescription: 'Die westlichen Staaten schaffen ein Militärbündnis mit Beistandslogik. Abschreckung und Bündnistreue werden zum Rahmen europäischer Sicherheitspolitik – und zur Antwort auf sowjetischen Einfluss.'
            },

            {
                id: 711,
                content: 'China 1949',
                start: new Date(1949, 9, 1),
                eventTitle: 'Volksrepublik China: Einparteienstaat unter Mao entsteht',
                eventDate: '1. Oktober 1949',
                eventDescription: 'Mao Zedong proklamiert die Volksrepublik nach dem Sieg der Kommunistischen Partei im Bürgerkrieg. China wird als „Volksdemokratie“ faktisch zu einem diktatorisch geführten Einparteienstaat – und langfristig zu einem der wichtigsten Machtpole der Moderne.'
            },

            {
                id: 712,
                content: 'Korea-Krieg',
                start: new Date(1950, 5, 25),
                eventTitle: 'Koreakrieg: Heißer Krieg im Kalten Krieg',
                eventDate: '1950–1953',
                eventDescription: 'Der Krieg zeigt, wie schnell regionale Konflikte zur Blockkonfrontation werden können. Er prägt militärische Planung, Rüstung und Sicherheitslogik weltweit und macht Asien zu einer zentralen Arena des Systemkonflikts.'
            },

            {
                id: 713,
                content: 'Stalin Tod',
                start: new Date(1953, 2, 5),
                eventTitle: 'Stalins Tod: Machtwechsel in der UdSSR',
                eventDate: '5. März 1953',
                eventDescription: 'Joseph Stalin stirbt nach jahrzehntelanger Herrschaft, Repression und totaler Kontrolle. Danach beginnt ein innerer Machtkampf, und die Sowjetunion bewegt sich schrittweise in Richtung „Entstalinisierung“, ohne den Systemkonflikt aufzugeben.'
            },

            {
                id: 714,
                content: 'EGKS',
                start: new Date(1951, 3, 18),
                eventTitle: 'EGKS: Kohle und Stahl werden europäisch verflochten',
                eventDate: '18. April 1951',
                eventDescription: 'Die Montanindustrie (Kohle/Stahl) – also die klassische Kriegsbasis – wird gemeinschaftlich organisiert. Das ist der Kerntrick der europäischen Integration: Rivalität abbauen, indem Schlüsselressourcen gemeinsam verwaltet werden.'
            },

            {
                id: 715,
                content: 'Warschauer Pakt',
                start: new Date(1955, 4, 14),
                eventTitle: 'Warschauer Pakt: Ostblock organisiert Militärbündnis',
                eventDate: '14. Mai 1955',
                eventDescription: 'Als Antwort auf die NATO entsteht ein formales Bündnissystem unter sowjetischer Führung. Europa ist damit nicht nur ideologisch, sondern militärisch dauerhaft in zwei Sicherheitsordnungen geteilt.'
            },

            {
                id: 716,
                content: 'Suezkrise',
                start: new Date(1956, 9, 29),
                eventTitle: 'Suezkrise: Nasser verstaatlicht den Kanal, Westmächte greifen an',
                eventDate: '1956',
                eventDescription: 'Ägyptens Präsident Gamal Abdel Nasser nationalisiert den Suezkanal (bis dahin stark britisch-französisch kontrolliert), was als Angriff auf Interessen und Prestige gilt. Israel sowie Großbritannien und Frankreich greifen militärisch an, ziehen jedoch unter massivem internationalem Druck (u.a. USA/UNO) wieder ab – ein sichtbares Signal für den Machtverlust alter Kolonialmächte.'
            },

            {
                id: 717,
                content: 'Sputnik',
                start: new Date(1957, 9, 4),
                eventTitle: 'Sputnik: Raumfahrt wird strategischer Wettbewerb',
                eventDate: '4. Oktober 1957',
                eventDescription: 'Der erste künstliche Satellit zeigt sowjetische technologische Leistungsfähigkeit. Raumfahrt wird damit zum Symbol für Wissenschaft, Militärpotenzial und Systemprestige – Bildung und Forschung werden „Sicherheitspolitik“.'
            },

            {
                id: 718,
                content: 'Kuba 1959',
                start: new Date(1959, 0, 1),
                eventTitle: 'Kubanische Revolution: Batista stürzt, Castro übernimmt',
                eventDate: '1. Januar 1959',
                eventDescription: 'Die Revolution stürzt die Diktatur von Fulgencio Batista; eine neue Regierung entsteht unter Führung von Fidel Castro. Kuba wird in den Folgejahren zum geopolitischen Brennpunkt im Machtbereich der USA und rückt politisch näher an die Sowjetunion.'
            },

            {
                id: 719,
                content: 'Mauerbau',
                start: new Date(1961, 7, 13),
                eventTitle: 'Berliner Mauer: Flucht wird gewaltsam gestoppt',
                eventDate: '13. August 1961',
                eventDescription: 'Die DDR schließt die Grenze in Berlin und baut die Mauer, um Abwanderung in den Westen zu verhindern. Damit wird die Teilung Deutschlands „betoniert“: Freiheit und Zwangssystem stehen sichtbar nebeneinander.'
            },

            {
                id: 720,
                content: 'Kubakrise',
                start: new Date(1962, 9, 16),
                eventTitle: 'Kubakrise: Nukleare Eskalation wird real',
                eventDate: 'Oktober 1962',
                eventDescription: 'Die Stationierung sowjetischer Raketen auf Kuba führt zu einer direkten Konfrontation mit den USA. Die Krise zeigt, wie nahe Abschreckung an Katastrophe liegt, und macht Krisenkommunikation sowie Rüstungskontrolle wichtiger.'
            },

            {
                id: 721,
                content: '1968',
                start: new Date(1968, 0, 1),
                eventTitle: '1968: Proteste verändern Gesellschaft und Kultur',
                eventDate: '1968',
                eventDescription: 'Studenten- und Protestbewegungen fordern Mitbestimmung, Bürgerrechte und gesellschaftliche Liberalisierung. Politik wird stärker öffentlich, medial und kulturell – Autorität muss sich zunehmend rechtfertigen.'
            },

            {
                id: 722,
                content: 'Mondlandung',
                start: new Date(1969, 6, 20),
                eventTitle: 'Apollo 11: Technik wird zum globalen Ereignis',
                eventDate: '20. Juli 1969',
                eventDescription: 'Die Mondlandung demonstriert Organisations- und Technologiekraft im Maßstab einer Supermacht. Sie steht für den Glauben an Machbarkeit – und dafür, wie eng Forschung, Industrie und Staat in der Moderne zusammenarbeiten.'
            },

            {
                id: 723,
                content: 'Bretton Woods Ende',
                start: new Date(1971, 7, 15),
                eventTitle: 'Ende fester Wechselkurse: Finanzwelt wird volatiler',
                eventDate: '1971',
                eventDescription: 'Die Nachkriegs-Währungsordnung verliert ihre feste Bindung, und Wechselkurse werden flexibler. Kapitalflüsse, Inflation und Schuldenkrisen werden damit stärker zu politischen und gesellschaftlichen Stressfaktoren.'
            },

            {
                id: 724,
                content: 'Ölkrise',
                start: new Date(1973, 9, 1),
                eventTitle: 'Ölkrise: Energieabhängigkeit wird sichtbar',
                eventDate: '1973',
                eventDescription: 'Ein Energiepreisschock trifft Industriegesellschaften im Kern: Produktion, Mobilität und Wachstum geraten unter Druck. Energie wird zur geopolitischen Machtressource – und zur Motivation für Effizienz, neue Technologien und neue Konfliktlinien.'
            },

            {
                id: 725,
                content: 'Iran 1979',
                start: new Date(1979, 1, 11),
                eventTitle: 'Iranische Revolution: Regimewechsel verändert den Nahen Osten',
                eventDate: '1979',
                eventDescription: 'Die Revolution stürzt die bisherige Monarchie und etabliert eine neue politische Ordnung, die Religion und Staat eng verbindet. Das verändert regionale Allianzen, Konflikte und die Rolle „antiwestlicher“ Ideologien massiv.'
            },

            {
                id: 726,
                content: 'Solidarność',
                start: new Date(1980, 7, 1),
                eventTitle: 'Solidarność: Opposition wird gesellschaftlich breit',
                eventDate: 'ab 1980',
                eventDescription: 'In Polen entsteht eine unabhängige Gewerkschaftsbewegung, die das System politisch herausfordert. Damit wird klar: Stabilität im Ostblock hängt nicht nur an Polizei und Militär, sondern an ökonomischer Leistungsfähigkeit und Legitimität.'
            },

            {
                id: 727,
                content: 'Gorbatschow',
                start: new Date(1985, 2, 11),
                eventTitle: 'Perestroika/Glasnost: Reform setzt Dynamiken frei',
                eventDate: 'ab 1985',
                eventDescription: 'Gorbatschow versucht Modernisierung durch Reformen und mehr Offenheit. Die Folge ist Kontrollverlust über öffentliche Debatten und Nationalbewegungen – ein Beschleuniger für den Zerfall der alten Ordnung.'
            },

            {
                id: 728,
                content: 'Tschernobyl',
                start: new Date(1986, 3, 26),
                eventTitle: 'Tschernobyl: Katastrophe untergräbt Vertrauen',
                eventDate: '26. April 1986',
                eventDescription: 'Der Reaktorunfall wird zu einem Symbol für Technikrisiko, Geheimhaltung und systemische Fehler. Das Ereignis verstärkt Zweifel an staatlicher Kompetenz und Transparenz – besonders im sowjetischen Machtbereich.'
            },

            {
                id: 729,
                content: 'Mauer fällt',
                start: new Date(1989, 10, 9),
                eventTitle: 'Fall der Berliner Mauer: Teilung bricht politisch zusammen',
                eventDate: '9. November 1989',
                eventDescription: 'Grenzen öffnen sich unter dem Druck von Protest, Fluchtbewegung und politischer Erosion. Das Ereignis wird zum emotionalen und geopolitischen Wendepunkt, der die europäische Ordnung neu sortiert.'
            },

            {
                id: 730,
                content: 'UdSSR Ende',
                start: new Date(1991, 11, 26),
                eventTitle: 'Sowjetunion: Zerfall beendet die Blockordnung',
                eventDate: '26. Dezember 1991',
                eventDescription: 'Mit dem Ende der UdSSR verschwindet der zentrale Gegenpol zur US-geführten Ordnung. Die 1990er beginnen als Phase neuer Möglichkeiten – aber auch neuer Konflikte und Unsicherheiten in der Sicherheitsarchitektur.'
            },

            {
                id: 731,
                content: 'EU Maastricht',
                start: new Date(1992, 1, 7),
                eventTitle: 'EU (Maastricht): Integration wird politischer',
                eventDate: '7. Februar 1992',
                eventDescription: 'Der Vertrag vertieft die europäische Integration und legt Grundlagen für gemeinsame Politikfelder und die Währungsunion. Europa versucht, Größe und Stabilität als Antwort auf Globalisierung und Machtverschiebungen zu organisieren.'
            },

            {
                id: 732,
                content: 'WTO',
                start: new Date(1995, 0, 1),
                eventTitle: 'WTO: Welthandel wird juristisch stärker geregelt',
                eventDate: '1. Januar 1995',
                eventDescription: 'Handelskonflikte werden stärker über Regeln, Schiedsverfahren und internationale Institutionen ausgetragen. Gleichzeitig wächst Kritik, weil Globalisierung Gewinner und Verlierer erzeugt und politische Handlungsspielräume einengt.'
            },

            {
                id: 733,
                content: 'Apartheid Ende',
                start: new Date(1994, 3, 27),
                eventTitle: 'Ende der Apartheid: Mandela wird demokratisch gewählt',
                eventDate: 'April/Mai 1994',
                eventDescription: 'In den ersten freien Wahlen, an denen alle Bevölkerungsgruppen teilnehmen können, wird Nelson Mandela Präsident. Damit endet die Apartheid als staatlich organisiertes System rassistischer Segregation, und Südafrika beginnt den Übergang zu einer demokratischen Ordnung.'
            },

            {
                id: 734,
                content: 'Euro',
                start: new Date(1999, 0, 1),
                eventTitle: 'Euro: Gemeinsame Währung bindet Europa enger',
                eventDate: 'ab 1999 (Bargeld 2002)',
                eventDescription: 'Eine gemeinsame Währung vertieft wirtschaftliche Verflechtung und senkt Transaktionskosten. Gleichzeitig steigen Abhängigkeiten: Krisen und Schuldenprobleme wirken schneller über Grenzen hinweg.'
            },

            {
                id: 735,
                content: '9/11',
                start: new Date(2001, 8, 11),
                eventTitle: '9/11: Terror verändert Sicherheitspolitik weltweit',
                eventDate: '11. September 2001',
                eventDescription: 'Die Anschläge verschieben Prioritäten hin zu Terrorbekämpfung, Interventionen und Überwachung. Außenpolitik wird stärker in Kategorien von Bedrohung, Prävention und „Sicherheitsstaat“ gedacht.'
            },

            {
                id: 736,
                content: 'Finanzkrise',
                start: new Date(2008, 8, 15),
                eventTitle: 'Finanzkrise: Bankenkrise wird Gesellschaftskrise',
                eventDate: '2008/2009',
                eventDescription: 'Banken, Staaten und Haushalte geraten in eine Kettenreaktion aus Kreditklemme, Rezession und Vertrauensverlust. Die Folgen prägen Politik langfristig: mehr Regulierung, aber auch Polarisierung und Misstrauen gegenüber Eliten.'
            },

            {
                id: 737,
                content: 'Arabischer Frühling',
                start: new Date(2011, 0, 1),
                eventTitle: 'Arabischer Frühling: Protestwellen und Umbrüche',
                eventDate: 'ab 2011',
                eventDescription: 'Massenproteste stürzen oder destabilisieren Regime und zeigen die Mobilisierungskraft sozialer Medien und sozialer Wut. In vielen Fällen folgen Instabilität, Bürgerkrieg oder neue Autoritarismen – mit Folgen für Migration, Sicherheit und Diplomatie.'
            },

            {
                id: 738,
                content: 'Paris Klima',
                start: new Date(2015, 11, 12),
                eventTitle: 'Paris-Abkommen: Klimaschutz wird globaler Vertrag',
                eventDate: '12. Dezember 2015',
                eventDescription: 'Das Abkommen setzt ein gemeinsames Ziel zur Begrenzung der Erderwärmung und verpflichtet Staaten zu nationalen Klimabeiträgen. Klima wird damit endgültig zu einem zentralen Feld von Wirtschaft, Technologie und internationaler Gerechtigkeit.'
            },

            {
                id: 739,
                content: 'Brexit',
                start: new Date(2016, 5, 23),
                eventTitle: 'Brexit: EU-Integration bekommt eine Gegenbewegung',
                eventDate: '23. Juni 2016',
                eventDescription: 'Das Referendum zeigt, dass wirtschaftliche Verflechtung und supranationale Politik auch Gegenreaktionen auslösen. Debatten über Souveränität, Migration und Identität prägen danach viele Demokratien.'
            },

            {
                id: 740,
                content: 'COVID-19',
                start: new Date(2020, 2, 1),
                eventTitle: 'COVID-19: Pandemie als globaler Stresstest',
                eventDate: 'ab 2020',
                eventDescription: 'Die Pandemie trifft Gesundheitssysteme, Lieferketten und Wirtschaft gleichzeitig. Staatliche Eingriffe, wissenschaftliche Expertise und gesellschaftliche Solidarität werden zu entscheidenden Faktoren moderner Krisenfähigkeit.'
            },

            {
                id: 741,
                content: 'Ukrainekrieg',
                start: new Date(2022, 1, 24),
                eventTitle: 'Angriff auf die Ukraine: Krieg verändert Europas Sicherheitsordnung',
                eventDate: '24. Februar 2022',
                eventDescription: 'Der Krieg führt zu Sanktionen, Aufrüstung und einer neuen Energie- und Sicherheitsstrategie in Europa. Die Moderne zeigt hier wieder ihre „harte“ Seite: Territorium, Abschreckung und Bündnisse werden existenziell.'
            },

            {
                id: 742,
                content: 'Generative KI',
                start: new Date(2022, 10, 30),
                eventTitle: 'Generative KI: Wissen und Arbeit werden neu sortiert',
                eventDate: 'seit Ende 2022',
                eventDescription: 'Sprach- und Bildmodelle werden massentauglich und verändern Lernen, Medien, Produktivität und Kreativarbeit. Gleichzeitig wachsen Risiken: Desinformation, Machtkonzentration, Urheberkonflikte und Abhängigkeit von wenigen Plattformen.'
            },
            {
            id: 744,
            content: 'Jugoslawienkriege',
            start: new Date(1991, 5, 25),
            eventTitle: 'Jugoslawienkriege: Zerfall des Staates und Kriege um Unabhängigkeit',
            eventDate: '1991–2001',
            eventDescription: 'In den 1990ern zerfällt Jugoslawien, als Teilrepubliken die Unabhängigkeit anstreben und daraus mehrere Kriege entstehen. Am Ende steht eine neue Landkarte mit mehreren unabhängigen Nachfolgestaaten.'
            },
            {
            id: 745,
            content: 'Südafrika Republik',
            start: new Date(1961, 4, 31),
            eventTitle: 'Südafrika wird Republik: Bruch mit der britischen Monarchie',
            eventDate: '31. Mai 1961',
            eventDescription: 'Südafrika wird zur Republik und verlässt damals das Commonwealth. Der Schritt steht für einen verfestigten Nationalstaat unter der Apartheid-Ordnung, die erst Jahrzehnte später endet.'
            },
            {
            id: 746,
            content: 'Mao stirbt',
            start: new Date(1976, 8, 9),
            eventTitle: 'Maos Tod: Ende einer Ära der radikalen Kampagnen',
            eventDate: '9. September 1976',
            eventDescription: 'Mao Zedong stirbt nach Jahrzehnten als dominierende Figur des chinesischen Einparteistaats. Danach wird der Weg frei für einen Kurswechsel weg von ideologischer Mobilisierung hin zu pragmatischerer Politik.'
            },
            {
            id: 747,
            content: 'Deng öffnet China',
            start: new Date(1978, 11, 18),
            eventTitle: 'Reform und Öffnung: China setzt auf Wachstum statt Klassenkampf',
            eventDate: 'ab 18. Dezember 1978',
            eventDescription: 'Auf dem 3. Plenum 1978 wird der Kurs „Reform and Opening Up“ eingeleitet und wirtschaftliche Entwicklung zur Priorität gemacht. Das startet Chinas langfristigen Aufstieg über Sonderzonen, Marktmechanismen und globale Einbindung.'
        }]
    }
];

// Flache Liste für vis.js erzeugen
var timelineEvents = [];
eras.forEach(function(era) {
    era.events.forEach(function(ev) {
        timelineEvents.push(Object.assign({}, ev, {
            eraId: era.id,
            eraLabel: era.label,
            className: era.colorClass
        }));
    });
});
