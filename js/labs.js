/* Labotests, easter eggs (röntgen) en certificaten. */
/* ---------- LABOTESTS: één per onderdeel (type: choice | text | multi | passfail | order) ---------- */
const LABS = {
 cscbe: {type:"text", title:"Labotest: ontcijfer het begin van de flag",
   intro:"Zo zag ‘Hear no flag’ eruit: <code>CTD{COQ_…}</code>. Elke letter is verschoven volgens de rij van Fibonacci (0, 1, 1, 2, 3, 5, …). C-T-D werd zo C-S-C. De volgende drie letters <b>C O Q</b> zijn verschoven met <b>2, 3 en 5</b>. Wat is het eerste woord van de flag?",
   answer:"ALL", hint:"Schuif terug in het alfabet: C − 2 = A …", ok:"Juist! CSC{ALL_THAT_IS-GOLD…}. Zo vond ik de flag tijdens de CSCBE.", ach:"crypto"},
 grails: {type:"passfail", title:"Labotest: phishing of veilig?", labels:["Phishing","Veilig"],
   intro:"Dit is wat de app van Arctic Intelligence voor ouderen doet. Kun jij het ook?",
   items:[
     {q:"“Uw pakket kon niet geleverd worden. Betaal €1,99 binnen 24 uur via pakjesnel-levering.info.”", a:0, why:"Urgentie, een klein bedrag en een rare link: klassiek."},
     {q:"“Hoi! Herinnering: de les van morgen gaat door in lokaal CC713.”", a:1, why:"Geen link, geen vraag om gegevens."},
     {q:"“Uw rekening wordt geblokkeerd. Log meteen in via bankbelg-veilig-login.com.”", a:0, why:"Dreiging plus een nagemaakte domeinnaam (typosquatting)."}],
   ok:"Alle drie juist. Onze app legt dit in gewone taal uit aan mensen met weinig IT-kennis.", ach:"phish"},
 htf: {type:"multi", title:"Labotest: least privilege",
   intro:"In level 2 had de metrics-collector cluster-admin. Welke rechten heeft hij <b>echt</b> nodig? Duid alleen die aan.",
   items:[{q:"list nodes", a:true},{q:"list pods (alle namespaces)", a:true},{q:"GET /metrics", a:true},{q:"get secrets", a:false},{q:"write configmaps", a:false},{q:"cluster-admin (*)", a:false}],
   ok:"Precies wat ik deed: een nieuwe ClusterRole met enkel deze drie rechten. Het oude token gaf daarna ‘Unauthorized’.", ach:"leastpriv"},
 stage: {type:"passfail", title:"Labotest: mini-CIS-audit", labels:["FAIL","PASS"],
   intro:"Zo ziet mijn stage bij Resilix eruit: configuraties toetsen aan CIS-benchmarks. Slaagt elke control?",
   items:[
     {q:"Root-account zonder MFA", a:0, why:"MFA op het root-account is een van de eerste CIS-controls."},
     {q:"Audit-logging staat aan in alle regio’s", a:1, why:"Zonder logs geen onderzoek na een incident."},
     {q:"Storage bucket is publiek leesbaar", a:0, why:"Publieke buckets zijn een van de grootste bronnen van datalekken."},
     {q:"Wachtwoordbeleid: minstens 14 tekens", a:1, why:"Voldoet aan de aanbevolen lengte."}],
   ok:"Audit geslaagd! Dit is wat ik dagelijks doe, maar dan voor echte multi-cloudomgevingen.", ach:"cis"},
 gluo: {type:"order", title:"Labotest: zet de pipeline in volgorde",
   intro:"Bij Gluo gingen we in zes stappen van manueel naar multi-cloud. Klik de stappen in de juiste volgorde.",
   items:["Applicatie bouwen en delen (Docker)","Cloudomgeving manueel opzetten","Infrastructure as Code","Multi-cloud IaC","Pipeline voor de infrastructuur","Pipeline voor de applicatie"],
   ok:"Juist! Zo eindigde mijn team als tweede.", ach:"pipeline"},
 heart: {type:"choice", title:"Labotest: breng het diplomatisch",
   intro:"Een medestudent zegt: “Die deadline is belachelijk!” Hoe breng je dat naar de studentencommissie?",
   options:["“De studenten vinden die deadline belachelijk.”","“Meerdere studenten vragen of de deadline kan schuiven, omdat ze samenvalt met twee andere projecten.”","Niets zeggen, het is maar één persoon."], answer:1,
   ok:"Kritisch én diplomatisch, precies wat mijn Q-SCAN zegt.", ach:"empathy"},
 qscan: {type:"choice", title:"Labotest: ken je patiënt",
   intro:"Waar scoorde ik het hoogst in mijn Thalento Q-SCAN?",
   options:["Doen · Uitvoerend","Denken · Pragmaticus","Communiceren · Afstandelijk","Samenwerken · Meewerkend"], answer:2,
   ok:"90%! Het resultaat dat ik zelf niet zag aankomen.", ach:"patient"},
 sem: {type:"choice", title:"Labotest: welk seminarie?",
   intro:"In welk seminarie leerde ik dat authenticatie via sms vandaag eigenlijk onveilig is?",
   options:["Toreon: Ethical hacking","Secwise: Identity","Infofarm: CI/CD in AWS","Politie (RCCU)"], answer:1,
   ok:"Juist: identiteit is de nieuwe perimeter.", ach:"patient"},
 inno: {type:"choice", title:"Labotest: waar ging het verder?",
   intro:"Na de innovatieroute kwam ik bij een van de bedrijven terecht voor mijn stage. Welk?",
   options:["Fortinet","Resilix","Gluo","Brightest"], answer:1,
   ok:"Resilix! Daar doe ik nu risk assessment voor multi-cloud.", ach:"patient"},
};

/* ---------- RÖNTGEN: verborgen easter eggs ---------- */
const EGGS = [
 {x:368, y:448, title:"🐞 Bug gevonden: het stemsysteem", body:"Bij Hack The Future vond ik met Burp Suite uit interesse een zwakke plek in het stemsysteem. Bij Resilix zagen ze het als een trots momentje."},
 {x:610, y:520, title:"🎧 Focusmodus", body:"Mijn focustrick uit de POP-sessie ‘Brein aan het werk!’: true crime op de achtergrond."},
 {x:300, y:225, title:"🔌 Eén ding wist ik zeker…", body:"Ik begon als toekomstige ontwikkelaar en koos voor SNB. Maar één ding wist ik zeker: het netwerkstukje is het niet."},
];

/* ---------- CERTIFICATEN ---------- */
const ACH = {
 first:{t:"Eerste incisie", d:"Je eerste onderdeel veilig verwijderd."},
 crypto:{t:"Cryptograaf", d:"De Fibonacci-flag ontcijferd."},
 phish:{t:"Phishing-jager", d:"Alle berichten juist beoordeeld."},
 leastpriv:{t:"Least privilege", d:"Precies de juiste rechten gegeven."},
 cis:{t:"CIS-auditor", d:"De mini-audit foutloos afgerond."},
 pipeline:{t:"Pipeline-bouwer", d:"De zes stappen van Gluo in volgorde."},
 empathy:{t:"Diplomaat", d:"Kritiek diplomatisch overgebracht."},
 patient:{t:"Ken je patiënt", d:"Een vraag over Kalena juist beantwoord."},
 xray:{t:"Röntgenblik", d:"Alle verborgen easter eggs gevonden."},
 steady:{t:"IJzeren hand", d:"De operatie afgerond zonder één incident."},
 speed:{t:"Spoedarts", d:"De operatie afgerond in minder dan 3 minuten."},
 comeback:{t:"Alles komt goed", d:"Minstens 5 incidenten, maar toch tot het einde doorgezet."},
};
