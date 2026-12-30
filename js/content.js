/* Inhoud van het portfolio: onderdelen, incidenten en eindtekst.
   Pas hier teksten aan. TODO("…") toont een oranje invulvak. */
const TODO = s => `<span class="todo">${s}</span>`;
const PIECES = [
 {key:"gluo", shape:"cloud", color:"#5b8cff", title:"Gluo: Multi-cloud", meta:"Seminarie · 4 maart 2025 · Corda Campus CC713 · Joris Jamers & Robin Milissen",
  cav:[450,98,30], pr:17, w:48, ch:[[450,98],[440,140],[482,155],[512,146]],
  body:`<p>In teams doorliepen we zes labs: van een applicatie in een Docker-container, manueel opgezet bij één cloudprovider, naar een volledig geautomatiseerde multi-cloudopstelling met CloudFormation, Bicep, Terraform en pipelines.</p>
  <p>Er werd een wedstrijd rond gemaakt: live kon je volgen welk team waar zat. Ik nam de meeste labs zelf op mij, en door één foutje eindigde ons team als <b>tweede</b>. Hier begon mijn interesse in cloud echt.</p>
  <ul><li>Docker: lokaal bouwen en draaien</li><li>Infrastructuur manueel opzetten</li><li>CloudFormation & Bicep</li><li>Terraform</li><li>Pipeline voor infrastructuur en applicatie</li></ul>`,
  tags:["multi-cloud","Terraform","Bicep","CloudFormation","2de plaats"]},
 {key:"heart", shape:"heart", color:"#ff6b8a", title:"Studentencommissie", meta:"Student engagement · 2 academiejaren",
  cav:[425,262,30], pr:17, w:50, ch:[[425,262],[388,300],[400,340],[362,372]],
  body:`<p>Twee jaar lang vroeg ik mijn medestudenten of er iets was dat ze graag aangekaart wilden zien in de vergaderingen, en zorgde ik ervoor dat die punten aan bod kwamen.</p><p>Het hart van de patiënt, want het gaat om empathie: opkomen voor anderen. Ook in groepswerk word ik vaak als bemiddelaar ingezet.</p>`,
  tags:["empathie","X-Factor","vertegenwoordiging"]},
 {key:"cscbe", shape:"flag", color:"#3ecf8e", title:"Cyber Security Challenge Belgium 2026", meta:"Innovatie · Online qualifiers · 27–28 februari 2026 · solo",
  cav:[565,378,28], pr:16, w:44, ch:[[565,378],[612,402],[578,432],[632,452]],
  body:`<p>De Cyber Security Challenge Belgium wil jonge cybersecuritytalenten ontdekken. Normaal spelen teams van maximaal vier studenten, maar dit jaar speelde <b>iedereen solo</b>. Daarom is dit het moeilijkste gaatje van de patiënt.</p>
  <p><b>Mijn doelen:</b> minstens de eenvoudige challenges oplossen, en kennis uit de lessen toepassen in de praktijk.</p>
  <p>Het was een wake-upcall: veel kennis moest ik opnieuw opfrissen. De eenvoudige challenges gingen vlot, aan de moeilijkere waagde ik me ook. Resultaat: <b>153ste plaats</b>, 3860 punten en 14 opgeloste challenges in web, pwn, cryptografie, reverse engineering en forensics.</p>
  <p><b>Favoriet:</b> bij ‘Hear no flag’ verschoof elke letter volgens de rij van Fibonacci. Verder: metadata in een foto, een gelekt bestand in Wireshark, XOR met een herhalende sleutel, wachtwoorden in HTML-commentaar, een buffer overflow en path traversal.</p>
  <p>Dag 2 had ik maar twee uur, want ik moest werken. ‘Second Serving’ kraakte ik nog net, maar toen was het scorebord al bevroren. 🥲</p>`,
  tags:["CTF","solo","153ste plaats","3860 punten"], selected:true},
 {key:"grails", shape:"globe", color:"#f5b546", title:"GRAILS @ IBA Kolding", meta:"Internationalisering · 18–22 mei 2026 · Denemarken · team Arctic Intelligence",
  cav:[592,250,28], pr:16, w:46, ch:[[592,250],[628,232],[640,205]],
  body:`<p><b>Global Responsible Artificial Intelligence League for Students:</b> in twee maanden werkten we in een internationaal team een ethisch AI-project uit.</p>
  <p>Ons idee: een AI-webapplicatie die mensen met weinig IT-kennis en ouderen leert phishing te herkennen. Je kunt er een mail of bericht uploaden, en in eenvoudige taal legt de app uit wat er mis is. Er is ook een browserextensie die, met toestemming, je mailbox controleert. De applicatie bouwde ik grotendeels zelf, met behulp van AI; Quynh Huong Vu deed de frontend en de pipeline.</p>
  <p>In Kolding leerden we de Deense cultuur kennen, net als die van de teams uit Nederland, Roemenië, Hongarije en het Verenigd Koninkrijk. Met een presentatie vol humor eindigden we <b>2de</b> in het algemeen klassement en wonnen we de prijs voor <b>Best Ethical Innovation</b>. Nu werk ik het verder uit tot een prototype voor mijn eigen familie.</p>
  <p><a href="https://github.com/KalenaVanDyckPXL/ArcticSecurityShield" target="_blank" rel="noopener">Code op GitHub →</a> · <a href="https://youtu.be/pO-DHnjD2dw" target="_blank" rel="noopener">Demo op YouTube →</a> · <a href="https://www.youtube.com/watch?v=ky42uXr1Stc" target="_blank" rel="noopener">Mijn vlog →</a></p>`,
  tags:["responsible AI","phishing","2de plaats","Best Ethical Innovation"], selected:true},
 {key:"stage", shape:"shield", color:"#36c5c0", title:"Stage bij Resilix", meta:"2026–2027 · risk assessment multi-cloud · CIS-benchmarks",
  cav:[725,262,26], pr:15, w:44, ch:[[725,262],[725,330],[745,380],[725,428]],
  body:`<p>Tijdens mijn stage bij Resilix voer ik risk assessments uit op multi-cloudomgevingen met CIS-benchmarktools. Mijn stage moest uitwijzen of ik voor cloud of voor security wil gaan. Het antwoord: allebei. Ik wil <b>cloud security engineer</b> worden.</p><p>Hier leerde ik ook om hulp en feedback te durven vragen: ik hou mijn begeleiders bijna dagelijks op de hoogte.</p>`,
  tags:["Resilix","CIS benchmarks","multi-cloud","risk assessment"]},
 {key:"htf", shape:"trophy", color:"#ffd166", title:"Hack The Future 2026", meta:"Extra · 24 november 2026 · Antwerpen · Kubernetes-challenge van Flowfactor · met Quynh Huong Vu",
  cav:[275,300,26], pr:15, w:44, ch:[[275,300],[255,350],[285,398],[265,440]],
  body:`<p>Een Kubernetes-omgeving debuggen in vier levels, en daarna onze oplossing presenteren aan de jury.</p>
  <p>Zonder veel overleg was ik al aan level 1 begonnen, tot mijn teamgenoot alles resette… inclusief mijn oplossing. Daarna werkten we met branches: ik nam level 2 en later ook level 4, zij level 3. Het moeilijkste was level 1: het controleerde op configuration drift, en bij elke afwijking werd de pipeline rood. We waren <b>het eerste team dat klaar was</b>.</p>
  <p>Bonus: uit interesse vond ik met Burp Suite een zwakke plek in het stemsysteem, en zo werden we publiekswinnaar. Bij Resilix zagen ze het als een trots momentje.</p>
  <p><a href="https://github.com/KalenaVanDyckPXL/CaKa" target="_blank" rel="noopener">Bekijk onze oplossing op GitHub →</a></p>`,
  tags:["Kubernetes","Git branches","config drift","publiekswinnaar"], selected:true},
 {key:"sem", shape:"bones", color:"#b18cff", title:"De ruggengraat: 8 seminaries", meta:"Seminaries · TS2 & TS3",
  cav:[495,330,24], pr:15, w:42, ch:[[495,330],[495,398],[468,438],[500,466]],
  body:`<ul>
  <li><b>Gluo: Multi-cloud</b> · 4/3/2025 · zie het brein</li>
  <li><b>Toreon: Ethical hacking</b> · 11/3/2025 · Robbe Van Roey over zijn start als ethical hacker, daarna CTF-flags zoeken in teams.</li>
  <li><b>Infofarm: CI/CD in AWS</b> · 18/3/2025 · met Terraform en GitHub Actions een webapp achter een load balancer uitrollen. Mijn eerste kennismaking met Terraform.</li>
  <li><b>Politie (RCCU)</b> · 1/4/2025 · digitaal onderzoek, zoals via Bluetooth in een autoradio achterhalen wie aan het stuur zat.</li>
  <li><b>Brightest: Pentesting</b> · 5/11/2025 · network hacking in zes stappen, van fysieke toegang tot domain admin.</li>
  <li><b>Secwise: Identity</b> · 12/11/2025 · identiteit als nieuwe perimeter (Zero Trust), MFA, en waarom sms-authenticatie onveilig is.</li>
  <li><b>Equans: Ethical hacking</b> · 26/11/2025 · wat pentesting is, met voorbeelden zoals SQL-injectie en XSS.</li>
  <li><b>Gluo: DevSecOps</b> · 3/12/2025 · veilige infrastructuur met Terraform, geharde Docker-images en scans met Trivy en Nikto.</li></ul>`,
  tags:["8/8 seminaries"]},
 {key:"qscan", shape:"mirror", color:"#9fb0cc", title:"Spiegel: wie ben ik?", meta:"Persoonlijke ontwikkeling · Q-SCAN, POP-sessies, Projectweek 2TIN",
  cav:[425,560,26], pr:15, w:46, ch:[[425,560],[400,610],[440,652]],
  body:`<p><b>Thalento Q-SCAN:</b> Afstandelijk 90% · Meewerkend 87% · Pragmaticus 66% · Uitvoerend 60%.</p>
  <p>Totaal niet competitief: ik deel liever mijn kennis met anderen dan over te komen alsof ik beter of slimmer ben. Openminded, en volgens anderen vooral stressbestendig en ‘vol verrassingen’.</p>
  <ul><li>Projectweek 2TIN · 10–14/2/2025</li><li>POP: Brein aan het werk! Niet storen! · 25/2/2025 · mijn focustrick: true crime op de achtergrond</li><li>POP: POPping · 24/3/2025</li><li>POP: My Team and I · 8/10/2025</li></ul>`,
  tags:["zelfkennis","teamrollen"]},
 {key:"inno", shape:"gear", color:"#7ee0c3", title:"Innovatieroute Security & Cloud", meta:"Innovatie · 2–9 oktober 2025 · Resilix & Fortinet",
  cav:[575,560,26], pr:15, w:44, ch:[[575,560],[605,605],[570,650]],
  body:`<p>De route die me richting cloud security duwde, met sessies van Resilix en Fortinet. Bij Resilix kwam ik later terecht voor mijn stage.</p>`,
  tags:["Resilix","Fortinet","cloud security"]},
];
const INCIDENTS = [
 ["KVD-001 · Eigen mening te weinig gedeeld","Status: in remediation. Bij de Sopra Steria Challenge verdedigde ik urenlang mijn idee, tot we beide ideeën combineerden."],
 ["KVD-002 · Vraagt zelden om hulp","Status: verbetert. Bij Resilix vraag ik nu bijna dagelijks feedback."],
 ["KVD-003 · ‘Weinig oog voor detail’","False positive! Deze patiënt let net op elk detail. Jij blijkbaar niet. 😉"],
 ["INCIDENT · Hand bibbert","Geen paniek: ‘alles komt goed’. Hoofd koel houden en opnieuw proberen."],
];
const ENDING = `<p>In 1TIN wilde ik applicaties ontwikkelen. Gaandeweg merkte ik dat Systemen & Netwerkbeheer me beter lag, en in 3SNB vond ik mijn plek in cloud en security. Mijn stage bij Resilix bevestigde het: ik wil <b>cloud security engineer</b> worden.</p><p>Over vijf jaar wil ik voor meerdere clouds meteen kunnen zeggen wat de best practices zijn. Tot dan blijf ik werken aan mijn eigen mening geven en sneller hulp vragen, met mijn motto in het achterhoofd: ‘alles komt goed’.</p>`;
