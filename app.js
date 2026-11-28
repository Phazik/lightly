/* Lightly – App-Code. Bei Änderungen in sw.js die VERSION hochzählen. */
{
'use strict';
/* ================= Helfer ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ESC = {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'};
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
const nf = (n, d = 0) => (Number.isFinite(+n) ? +n : 0).toLocaleString('de-DE', {minimumFractionDigits: d, maximumFractionDigits: d});
const dv = v => v == null || v === '' || (typeof v === 'number' && !Number.isFinite(v)) ? '' : String(v).replace('.', ',');
const lit = ml => nf(ml / 1000, 2).replace(/,00$/, '').replace(/(,\d)0$/, '$1');
const nf1 = n => nf(n, Math.abs(n - Math.round(n)) < 0.05 ? 0 : 1);
const r1 = n => Math.round(n * 10) / 10;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const num = v => { const x = parseFloat(String(v ?? '').replace(',', '.')); return Number.isFinite(x) ? x : NaN; };
const pad = n => String(n).padStart(2, '0');
const iso = d => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const today = () => iso(new Date());
const pISO = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = pISO(s); d.setDate(d.getDate() + n); return iso(d); };
const dBetween = (a, b) => Math.round((pISO(b) - pISO(a)) / 864e5);
const newId = () => Math.random().toString(36).slice(2, 8) + Date.now().toString(36).slice(-5);
const clone = o => JSON.parse(JSON.stringify(o));
const WD = ['So','Mo','Di','Mi','Do','Fr','Sa'];
const MON = ['Jan.','Feb.','März','Apr.','Mai','Juni','Juli','Aug.','Sep.','Okt.','Nov.','Dez.'];
const MONL = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const dLabel = s => { const d = pISO(s); return d.getDate() + '. ' + MON[d.getMonth()] + (d.getFullYear() !== new Date().getFullYear() ? ' ' + d.getFullYear() : ''); };
const dShort = s => { const d = pISO(s); return d.getDate() + '.' + (d.getMonth() + 1) + '.'; };
const norm = s => String(s).toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'');
const ICON = {
  l: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  r: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  minus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 12h14"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  more: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5.5" cy="12" r="1.9"/><circle cx="12" cy="12" r="1.9"/><circle cx="18.5" cy="12" r="1.9"/></svg>',
  trash: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13"/></svg>',
  cloud: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 18.5h10.5a4 4 0 0 0 .4-8 6 6 0 0 0-11.6 1.4A3.3 3.3 0 0 0 7 18.5z"/></svg>',
  device: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6.5" y="3" width="11" height="18" rx="2.5"/><path d="M11 17.5h2"/></svg>',
  warn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg>',
  edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
  starf: '<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="M8.2 10.8l7.6-4.1M8.2 13.2l7.6 4.1"/></svg>',
  scan: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3.5 8V5.5a2 2 0 0 1 2-2H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16"/><path d="M7.5 8v8M10.5 8v8M13 8v8M16.5 8v8"/></svg>',
  glass: '<svg viewBox="0 0 40 48" aria-hidden="true"><path class="fill" d="M9.4 17h21.2l-2.3 25.2a2 2 0 0 1-2 1.8H13.7a2 2 0 0 1-2-1.8z"/><path class="out" d="M6 5h28l-3.4 37.3a2.4 2.4 0 0 1-2.4 2.2H11.8a2.4 2.4 0 0 1-2.4-2.2z"/></svg>'
};

/* ================= Lebensmittel-Datenbank =================
   Neue Einträge immer AM ENDE anhängen: die ID (b + laufende Nummer) wird in Einträgen gespeichert.
   Richtwerte je 100 g (bzw. 100 ml) – Name|kcal|Eiweiß|Kohlenhydrate|Fett|Portion|Portion in g */
const FOOD_RAW = `#Brot & Backwaren
Vollkornbrot|215|7|39|1.5|1 Scheibe|50
Roggenmischbrot|230|6.5|45|1.3|1 Scheibe|45
Dinkelbrot|235|8|43|2|1 Scheibe|50
Pumpernickel|190|5.5|37|1|1 Scheibe|40
Toastbrot|260|8|48|3.5|1 Scheibe|25
Vollkorntoast|245|9|41|4|1 Scheibe|28
Brötchen (Weizen)|270|9|53|1.5|1 Brötchen|55
Vollkornbrötchen|240|9|42|3|1 Brötchen|60
Laugenbrezel|275|8.5|54|2|1 Brezel|85
Croissant|410|8|45|21|1 Croissant|60
Baguette|260|8.5|52|1.5|1 Stück (10 cm)|50
Knäckebrot|350|9.5|65|1.8|1 Scheibe|10
Tortilla-Wrap|310|8.5|52|7.5|1 Wrap|60
Reiswaffel|385|8|80|3|1 Waffel|8
#Frühstück & Getreide
Haferflocken|372|13.5|59|7|1 Portion|50
Müsli (ohne Zuckerzusatz)|360|10|60|7|1 Portion|50
Knuspermüsli|450|8|63|17|1 Portion|50
Cornflakes|375|7.5|84|1|1 Portion|30
Chiasamen|490|21|4|31|1 EL|12
Leinsamen (geschrotet)|470|24|2|37|1 EL|10
Nuss-Nougat-Creme|540|6|57|31|1 Portion|15
Konfitüre / Marmelade|250|0.4|60|0.1|1 Portion|20
Honig|305|0.3|75|0|1 TL|10
Erdnussbutter|615|25|13|50|1 EL|15
Hummus|250|7|13|18|1 Portion|30
#Milchprodukte
Vollmilch 3,5 %|64|3.3|4.8|3.5|1 Glas|200
Fettarme Milch 1,5 %|47|3.4|4.9|1.5|1 Glas|200
Haferdrink|45|1|6.5|1.5|1 Glas|200
Sojadrink|39|3.3|2.5|1.8|1 Glas|200
Buttermilch|37|3.5|4|0.5|1 Glas|200
Naturjoghurt 3,5 %|65|4|4.5|3.5|1 Becher|150
Naturjoghurt 1,5 %|47|4.3|5|1.5|1 Becher|150
Griechischer Joghurt 10 %|123|4.5|4|10|1 Portion|150
Fruchtjoghurt|95|3.3|14.5|2.5|1 Becher|150
Skyr|63|11|4|0.2|1 Portion|150
Magerquark|67|12|4|0.3|1 Portion|150
Hüttenkäse / körniger Frischkäse|97|12.5|2.6|4.3|1 Becher|200
Schlagsahne 30 %|300|2.4|3.2|30|1 EL|15
Butter|741|0.7|0.6|82|1 Portion (aufs Brot)|10
Kakao (Trinkkakao mit Milch)|78|3.5|10.5|2.7|1 Tasse|250
Schokopudding|110|3|18|3|1 Becher|125
#Käse
Gouda|356|25|0|28|1 Scheibe|25
Emmentaler|380|28|0|30|1 Scheibe|25
Edamer 40 %|330|26|0|25|1 Scheibe|25
Camembert|290|20|0.1|23|1 Portion|30
Mozzarella|250|18.5|1|19|1 Kugel|125
Mozzarella light|165|19|1|9|1 Kugel|125
Feta / Hirtenkäse|265|16|1|22|1 Portion|50
Frischkäse (Doppelrahm)|240|5.5|3.5|22|1 Portion|20
Frischkäse light|135|8|4.5|9.5|1 Portion|20
Parmesan|400|35|0|29|1 EL gerieben|10
Harzer Käse|120|28|0|0.7|1 Portion|50
Halloumi|320|22|2|25|1 Portion|50
Schmelzkäse-Scheibe|280|14|5|22|1 Scheibe|20
#Eier
Ei (Größe M)|145|12.6|0.7|9.9|1 Ei|55
Spiegelei|190|13.5|0.8|14.8|1 Spiegelei|50
Rührei|170|11|1.5|13|1 Portion (2 Eier)|120
#Fleisch
Hähnchenbrust (roh)|105|23.5|0|1.2|1 Filet|150
Hähnchenbrust (gebraten)|155|30|0|3.5|1 Portion|130
Hähnchenschenkel (mit Haut, gegart)|230|24|0|15|1 Schenkel|150
Putenbrust (roh)|105|24|0|1|1 Portion|150
Rinderhackfleisch|220|19|0|16|1 Portion|125
Hackfleisch gemischt|260|18|0|21|1 Portion|125
Schweineschnitzel (roh)|110|22|0|2|1 Schnitzel|150
Schnitzel paniert (gebraten)|245|18|12|14|1 Schnitzel|150
Rindersteak (roh)|135|22|0|5|1 Steak|200
Schweinebraten|205|25|0|11.5|1 Portion|150
Gulasch|150|16|4|7.5|1 Portion|250
Frikadelle|250|14|9|18|1 Stück|80
Bratwurst|295|14|0.5|26|1 Bratwurst|100
#Wurst & Aufschnitt
Salami|390|22|0.5|33|1 Scheibe|10
Kochschinken|110|19.5|1|3|1 Scheibe|20
Putenbrust-Aufschnitt|100|21|1|1.5|1 Scheibe|15
Lyoner / Fleischwurst|280|12|1|25|1 Scheibe|20
Leberwurst|320|14|1.5|29|1 Portion|20
Wiener Würstchen|280|13|1|25|1 Würstchen|50
Leberkäse|295|12|1|27|1 Scheibe|100
Frühstücksspeck / Bacon|380|15|0.5|36|1 Scheibe|10
#Fisch
Lachs (roh)|205|20|0|13.5|1 Filet|125
Räucherlachs|180|20|0|11|1 Portion|50
Alaska-Seelachs|80|18|0|0.8|1 Filet|125
Thunfisch (Dose, naturell)|110|25|0|1|1 Dose (abgetropft)|140
Fischstäbchen (zubereitet)|210|13|17|9.5|1 Stück|30
Garnelen|90|20|0|1|1 Portion|100
Matjesfilet|260|16|0|22|1 Filet|50
#Gemüse & Hülsenfrüchte
Tomate|18|1|2.6|0.2|1 Tomate|80
Salatgurke|13|0.6|1.8|0.2|1 Portion|100
Paprika|31|1|6|0.3|1 Paprika|150
Möhre / Karotte|36|0.9|7|0.2|1 Möhre|80
Brokkoli|34|3.5|3|0.4|1 Portion|200
Blumenkohl|25|2|3|0.3|1 Portion|200
Zucchini|19|1.5|2.6|0.3|1 Zucchini|250
Aubergine|22|1.2|3|0.2|1 Portion|200
Spinat|23|2.9|1.4|0.4|1 Portion|200
Blattsalat|14|1.3|1.2|0.2|1 Portion|80
Eisbergsalat|14|0.9|2|0.1|1 Portion|80
Zwiebel|38|1.2|7.5|0.1|1 Zwiebel|80
Champignons|22|3.1|1|0.3|1 Portion|100
Mais (Dose)|85|2.9|15.5|1.2|1 Portion|100
Erbsen (TK)|75|5.5|10.5|0.5|1 Portion|150
Grüne Bohnen|28|2|4.5|0.2|1 Portion|150
Rotkohl|29|1.5|4.5|0.2|1 Portion|150
Sauerkraut|20|1.5|1.5|0.3|1 Portion|150
Kürbis|30|1.1|6|0.1|1 Portion|200
Avocado|160|2|3.6|15|½ Avocado|70
Süßkartoffel|86|1.6|17.5|0.1|1 Süßkartoffel|200
Kichererbsen (Dose)|120|7|16|2.5|1 Portion|100
Linsen (gekocht)|115|9|16|0.4|1 Portion|150
Kidneybohnen (Dose)|100|7|13|0.5|1 Portion|100
Tofu natur|125|13|1.5|7.5|1 Portion|100
#Obst
Apfel|54|0.3|12|0.2|1 Apfel|160
Banane|93|1.1|20|0.2|1 Banane|120
Orange|47|0.9|9|0.2|1 Orange|150
Mandarine / Clementine|50|0.7|10|0.3|1 Stück|60
Birne|55|0.4|12.5|0.2|1 Birne|160
Erdbeeren|32|0.8|5.5|0.4|1 Schale|150
Heidelbeeren|42|0.7|7.5|0.6|1 Schale|125
Himbeeren|36|1.3|5|0.3|1 Schale|125
Weintrauben|70|0.7|15.5|0.3|1 Portion|125
Kiwi|55|1|10|0.6|1 Kiwi|75
Mango|62|0.6|13|0.4|½ Mango|150
Ananas|55|0.5|12|0.2|1 Portion|150
Wassermelone|32|0.6|7.5|0.2|1 Stück|250
Pfirsich / Nektarine|44|0.8|9.5|0.2|1 Stück|130
Kirschen|63|1|13.5|0.3|1 Portion|150
Pflaume|47|0.6|10|0.2|1 Pflaume|35
Apfelmus|70|0.3|16|0.2|1 Portion|100
Rosinen|300|2.5|66|0.6|1 EL|15
Datteln (getrocknet)|290|2|66|0.5|1 Dattel|8
#Nüsse & Samen
Mandeln|600|24|6|52|1 Handvoll|25
Walnüsse|700|15|7|68|1 Handvoll|25
Haselnüsse|650|14|6|61|1 Handvoll|25
Cashewkerne|580|18|27|44|1 Handvoll|25
Erdnüsse (geröstet)|595|25|9|49|1 Handvoll|25
Sonnenblumenkerne|590|22|12|49|1 EL|10
Studentenfutter|470|13|35|30|1 Handvoll|30
#Beilagen
Nudeln (gekocht)|150|5.3|30|0.9|1 Portion|220
Nudeln (roh)|355|12.5|71|1.5|1 Portion|100
Vollkornnudeln (gekocht)|140|5.5|26|1.1|1 Portion|220
Reis (gekocht)|130|2.7|28.5|0.3|1 Portion|180
Reis (roh)|352|7|78|0.6|1 Portion|75
Vollkornreis (gekocht)|120|2.7|25|0.9|1 Portion|180
Kartoffeln (gekocht)|72|2|15.5|0.1|1 Kartoffel|100
Kartoffelpüree|100|2|13|4.5|1 Portion|200
Bratkartoffeln|145|2.5|18|7|1 Portion|200
Pommes frites (frittiert)|290|3.5|36|14.5|1 Portion|150
Ofen-Pommes|170|2.5|25|6.5|1 Portion|150
Couscous (gekocht)|112|3.8|22|0.2|1 Portion|150
Quinoa (gekocht)|120|4.4|19|1.9|1 Portion|150
Bulgur (gekocht)|85|3|16|0.2|1 Portion|150
Spätzle (gekocht)|155|5.5|28|2|1 Portion|200
Kartoffelknödel|105|2.5|22|0.5|1 Knödel|90
Semmelknödel|165|6|27|3.5|1 Knödel|90
Gnocchi|150|3.5|32|0.5|1 Portion|200
#Fette & Soßen
Olivenöl|900|0|0|100|1 EL|10
Rapsöl|900|0|0|100|1 EL|10
Margarine|720|0|0.5|80|1 Portion|10
Mayonnaise|700|1|1.5|77|1 EL|15
Ketchup|105|1.2|23|0.1|1 EL|15
Senf|85|6|5|4|1 TL|5
Pesto (Basilikum)|450|5|5|45|1 EL|15
Tomatensoße (Fertig)|55|1.6|8|1.5|1 Portion|125
Bratensoße|45|1.5|6|1.5|1 Portion|50
Salatdressing (Fertig)|200|1|10|17|1 EL|15
#Gerichte & Imbiss
Pizza Margherita|245|10|30|9|1 Pizza|350
Pizza Salami|270|11|29|12|1 Pizza|350
Döner Kebab|210|12|20|9|1 Döner|400
Currywurst mit Soße|245|9|10|19|1 Portion|200
Cheeseburger|265|14|27|11|1 Burger|115
Burger (groß)|235|12|20|12|1 Burger|220
Chicken Nuggets|260|15|18|14|1 Nugget|17
Lasagne|160|8|13|8.5|1 Portion|350
Spaghetti Bolognese|135|6.5|17|4.5|1 Teller|400
Kartoffelsalat mit Mayonnaise|165|1.8|13|12|1 Portion|200
Kartoffelsalat (Essig & Öl)|105|1.8|14|4.5|1 Portion|200
Nudelsalat mit Mayonnaise|220|4.5|20|13.5|1 Portion|200
Gemüsesuppe|40|1.5|6|1|1 Teller|300
Linseneintopf|95|5.5|10|3|1 Teller|350
Belegtes Brötchen (Käse)|270|12|33|10|1 Brötchen|100
Sushi (Maki)|150|5|30|1|1 Stück|25
Falafel|330|13|30|18|1 Bällchen|20
Pfannkuchen|210|7|26|8.5|1 Pfannkuchen|80
#Süßes & Snacks
Vollmilchschokolade|540|7|56|31|1 Reihe (¼ Tafel)|25
Zartbitterschokolade 70 %|570|9|34|42|1 Reihe (¼ Tafel)|25
Schokoriegel|470|6|62|22|1 Riegel|50
Müsliriegel|410|6|63|14|1 Riegel|25
Proteinriegel|360|32|30|12|1 Riegel|50
Gummibärchen|340|7|77|0.5|1 Handvoll|25
Kartoffelchips|540|6|50|34|1 Portion|30
Salzstangen|375|10|75|3|1 Portion|30
Butterkeks|440|8|74|12|1 Keks|5
Schoko-Kekse|490|6|64|23|1 Keks|12
Rührkuchen / Marmorkuchen|400|5.5|50|19|1 Stück|70
Apfelkuchen|230|3|32|9.5|1 Stück|120
Käsekuchen|240|7.5|24|12.5|1 Stück|120
Sahnetorte|290|4|28|18|1 Stück|120
Berliner / Krapfen|350|6|48|15|1 Stück|80
Speiseeis (Milcheis)|200|3.5|24|10|1 Kugel|50
Lebkuchen|380|5|70|8|1 Stück|40
Spekulatius|470|6|70|18|1 Keks|8
Weihnachtsplätzchen|480|6|60|24|1 Plätzchen|10
Christstollen|400|6|55|17|1 Scheibe|50
#Getränke
Wasser|0|0|0|0|1 Glas|250
Kaffee (schwarz)|2|0.2|0.3|0|1 Tasse|150
Cappuccino|32|1.7|2.5|1.7|1 Tasse|200
Latte macchiato|50|2.7|3.9|2.8|1 Glas|300
Tee (ungesüßt)|1|0|0.2|0|1 Tasse|250
Orangensaft|45|0.7|9.5|0.2|1 Glas|200
Apfelsaft|46|0.1|11|0.1|1 Glas|200
Apfelschorle|23|0|5.5|0|1 Glas|300
Smoothie|55|0.6|12|0.2|1 Flasche|250
Cola|42|0|10.6|0|1 Dose|330
Cola zero / Light|0.3|0|0|0|1 Dose|330
Limonade|38|0|9.5|0|1 Flasche|330
Eistee|28|0|7|0|1 Glas|330
Energy-Drink|45|0|11|0|1 Dose|250
Bier (Pils)|42|0.5|3|0|1 Flasche (0,5 l)|500
Alkoholfreies Bier|25|0.4|5.5|0|1 Flasche (0,5 l)|500
Radler|42|0.3|7|0|1 Flasche (0,5 l)|500
Weißwein (trocken)|72|0.1|0.5|0|1 Glas|200
Rotwein|70|0.1|0.5|0|1 Glas|200
Sekt|80|0.1|3|0|1 Glas|100
Glühwein|115|0|13.5|0|1 Tasse|200
Proteinpulver|380|75|8|6|1 Portion (Pulver)|30
#Brot & Backwaren
Mehrkornbrot|240|8.5|40|4|1 Scheibe|50
Roggenbrot|210|6|42|1.2|1 Scheibe|50
Weizenmischbrot|235|7.5|46|1.5|1 Scheibe|45
Sonnenblumenkernbrot|265|9|38|8|1 Scheibe|50
Eiweißbrot (Low Carb)|260|22|8|15|1 Scheibe|50
Ciabatta|255|8.5|49|2.5|1 Stück|80
Fladenbrot|265|8.5|52|2|1 Viertel|100
Pita-Brot|275|9|55|1.2|1 Stück|70
Bagel|265|10|50|1.7|1 Bagel|85
Laugenstange|270|8.5|53|2.5|1 Stange|80
Laugenbrötchen|275|8.5|54|2.5|1 Brötchen|70
Butterbrezel|330|8|45|13|1 Brezel|100
Mohnbrötchen|285|10|50|5|1 Brötchen|60
Sesambrötchen|290|10|50|6|1 Brötchen|60
Kürbiskernbrötchen|290|11|43|8|1 Brötchen|70
Rosinenbrötchen|285|7.5|52|5|1 Brötchen|60
Milchbrötchen|320|8.5|52|8.5|1 Brötchen|45
Brioche|360|8|50|14|1 Scheibe|35
Schokocroissant|420|7|48|22|1 Stück|70
Laugencroissant|400|8|44|21|1 Stück|80
Zwieback|395|10|74|5.5|1 Scheibe|10
Grissini|410|12|68|9|1 Stück|6
Maiswaffel|380|8|81|2.5|1 Waffel|7
#Kuchen & Gebäck
Streuselkuchen|370|6|52|15|1 Stück|80
Bienenstich|360|6|40|19|1 Stück|100
Donauwelle|360|5|40|20|1 Stück|100
Schwarzwälder Kirschtorte|260|4|26|15|1 Stück|130
Obstkuchen (Biskuit)|160|3|29|3|1 Stück|120
Erdbeerkuchen (Mürbeteig)|190|3|30|6|1 Stück|120
Pflaumenkuchen (Hefeteig)|190|3.5|32|5|1 Stück|120
Rhabarberkuchen|230|3.5|32|9.5|1 Stück|120
Mohnkuchen|340|8|40|16|1 Stück|100
Zitronenkuchen|400|5|51|19.5|1 Stück|70
Schokoladenkuchen|420|6|48|22|1 Stück|80
Frankfurter Kranz|340|4.5|36|20|1 Stück|110
Hefezopf|320|8|52|8.5|1 Scheibe|50
Nusszopf|390|7.5|46|19|1 Stück|80
Puddingplunder|330|5.5|40|16|1 Stück|100
Apfeltasche (Blätterteig)|300|3.5|33|17|1 Stück|110
Nussecke|490|7|45|31|1 Stück|80
Amerikaner|370|5|65|10|1 Stück|80
Muffin (Schoko)|420|5.5|50|22|1 Muffin|90
Muffin (Blaubeere)|360|5|48|16|1 Muffin|90
Brownie|430|5.5|52|22|1 Stück|50
Waffel (frisch gebacken)|310|6.5|36|15.5|1 Waffel|60
Crêpe mit Zucker|230|6|35|7|1 Crêpe|90
Windbeutel|330|5|20|26|1 Stück|70
Eclair|330|5|35|19|1 Stück|70
Kaiserschmarrn|240|7|32|9|1 Portion|250
Dampfnudel mit Vanillesoße|230|6|38|6|1 Stück|200
Germknödel mit Vanillesoße|240|6|40|6|1 Stück|250
Apfelstrudel|220|3|30|10|1 Stück|150
Baumkuchen|420|6|50|22|1 Stück|30
Cantuccini|430|10|65|14|1 Stück|8
Kokosmakrone|450|5|55|23|1 Stück|15
Vanillekipferl|520|6|56|30|1 Stück|8
Zimtstern|420|7|62|15|1 Stück|8
Dominostein|380|4|65|11|1 Stück|10
Printen|380|5|76|6|1 Stück|20
Marzipan|480|8|57|25|1 Stück|20
Spritzgebäck|500|6|60|26|1 Stück|8
Churros|400|5|45|22|1 Portion|100
#Frühstück & Getreide
Porridge (mit Milch)|105|4.5|15|3|1 Schale|250
Overnight Oats|120|5|16|3.5|1 Glas|250
Granola|460|9|60|20|1 Portion|50
Haferkleie|360|15|50|7|1 EL|10
Puffreis|380|7|84|1|1 Portion|30
Frühstücksflocken (gezuckert)|385|7|83|2.5|1 Portion|30
Mandelmus|620|22|7|54|1 EL|15
Ahornsirup|260|0|67|0|1 EL|20
Agavendicksaft|310|0|76|0|1 EL|20
Zuckerrübensirup|300|1|75|0|1 TL|10
Pflaumenmus|200|0.6|48|0.2|1 Portion|20
Fruchtaufstrich (zuckerreduziert)|150|0.4|36|0.1|1 Portion|20
#Milchprodukte
Magermilch 0,1 %|35|3.4|4.9|0.1|1 Glas|200
Laktosefreie Milch 1,5 %|46|3.4|4.7|1.5|1 Glas|200
Mandeldrink (ungesüßt)|15|0.5|0.3|1.2|1 Glas|200
Reisdrink|50|0.1|10|1|1 Glas|200
Kefir|62|3.4|4.5|3.5|1 Glas|200
Ayran|35|1.7|2|2.2|1 Glas|250
Magerjoghurt 0,1 %|37|4.5|4.5|0.1|1 Becher|150
Sojajoghurt natur|50|4|2|2.5|1 Becher|150
Vanillejoghurt|100|3.5|14|3.2|1 Becher|150
High-Protein-Joghurt|60|10|4|0.3|1 Becher|200
Proteinpudding|75|10|6|1.2|1 Becher|200
Speisequark 20 %|110|12|3.5|5|1 Portion|150
Speisequark 40 %|160|11|3|11.5|1 Portion|150
Kräuterquark|140|8|4|10|1 Portion|50
Crème fraîche|290|2.5|3|30|1 EL|15
Saure Sahne 10 %|115|3|4|10|1 EL|15
Schmand 24 %|240|2.5|3.5|24|1 EL|15
Kaffeesahne 10 %|120|3|4|10|1 Portion|10
Kondensmilch 7,5 %|135|6.5|10|7.5|1 Portion|10
Sprühsahne|260|2|11|23|1 Portion|10
Milchreis|115|3.3|19|2.8|1 Becher|200
Grießbrei|105|3.6|15|3.2|1 Portion|200
Vanillepudding|105|3|17|3|1 Becher|125
Rote Grütze|110|0.5|26|0.3|1 Portion|150
Milchshake|110|3.3|16|3.5|1 Becher|300
#Käse
Tilsiter 45 %|350|26|0|27.5|1 Scheibe|25
Butterkäse|340|21|0|28.5|1 Scheibe|25
Bergkäse|400|29|0|32|1 Scheibe|25
Brie|340|20|0|28.5|1 Portion|30
Cheddar|405|25|1|33.5|1 Scheibe|25
Ziegenkäse (Rolle)|290|18|1|24|1 Portion|30
Grana Padano|390|33|0|28.5|1 EL gerieben|10
Reibekäse (Pizzakäse)|330|24|0|26|1 Portion|30
Blauschimmelkäse|360|21|0|30.5|1 Portion|30
Raclettekäse|350|23|0|28.5|1 Scheibe|30
Käse light 16 % (Scheiben)|255|30|0|15|1 Scheibe|25
Ricotta|150|9|3|11|1 Portion|50
Mascarpone|430|4.5|4|44|1 EL|15
Burrata|260|15|1.5|21.5|1 Kugel|125
Grillkäse|300|20|1|24|1 Stück|80
Obatzda|300|13|3|26|1 Portion|50
#Eier
Ei (Größe L)|145|12.6|0.7|9.9|1 Ei|62
Eiklar|48|11|0.7|0.2|1 Eiklar|33
Eigelb|330|16|0.3|29|1 Eigelb|17
Omelett (2 Eier)|165|11|1.2|13|1 Omelett|130
Eiersalat|240|8|3|22|1 Portion|80
#Fleisch
Hähnchenkeule (gegrillt)|215|25|0|12.5|1 Keule|200
Halbes Hähnchen (Grill)|220|24|0|13.5|1 halbes Hähnchen|380
Chicken Wings|250|20|3|17.5|1 Wing|35
Hähnchen-Geschnetzeltes (gebraten)|165|28|1|5.5|1 Portion|150
Putenschnitzel (gebraten)|140|27|0|3.5|1 Schnitzel|150
Schweinefilet (roh)|115|21|0|3.5|1 Portion|150
Schweinekotelett (gebraten)|230|28|0|13|1 Kotelett|180
Nackensteak (gegrillt)|250|25|0|16.5|1 Steak|150
Schweinebauch (gegart)|380|16|0|35|1 Scheibe|100
Spareribs|290|19|5|21.5|1 Portion|250
Kasseler|150|22|0.5|6.5|1 Scheibe|120
Rinderfilet (roh)|120|21|0|4|1 Steak|180
Rindergeschnetzeltes (gebraten)|165|26|1|6.5|1 Portion|150
Tatar (mageres Rinderhack)|120|21|0|4|1 Portion|125
Lammkotelett (gebraten)|270|25|0|19|1 Kotelett|80
Leber (gebraten)|150|23|5|4.5|1 Portion|125
Hackbraten|220|15|6|15|1 Scheibe|150
Cevapcici|260|17|2|20.5|1 Stück|30
Gyros (Fleisch)|220|21|2|14.5|1 Portion|200
Pulled Pork|200|22|6|9.5|1 Portion|150
Nürnberger Rostbratwürstchen|320|14|1|29|1 Würstchen|25
Weißwurst|270|11|0.5|25|1 Wurst|80
Bockwurst|260|13|0.5|23|1 Wurst|90
Geflügelwürstchen|220|14|1|18|1 Würstchen|50
Schinkenwürfel|260|18|0.5|21|1 Portion|50
Speckwürfel|330|16|0.5|30|1 EL|15
#Wurst & Aufschnitt
Lachsschinken|110|21|1|2.5|1 Scheibe|10
Roher Schinken (Schwarzwälder)|245|26|0.5|15.5|1 Scheibe|10
Serrano-Schinken|240|30|0|13.5|1 Scheibe|10
Bierschinken|190|17|1|13|1 Scheibe|20
Mortadella|300|15|1|26.5|1 Scheibe|15
Cervelatwurst|370|20|0.5|32|1 Scheibe|10
Teewurst|360|13|0.5|34|1 Portion|20
Mettwurst|300|16|1|26|1 Portion|30
Blutwurst|330|14|1|30|1 Scheibe|30
Corned Beef|135|22|0.5|5|1 Scheibe|20
Roastbeef (Aufschnitt)|125|22|0.5|4|1 Scheibe|20
Hähnchenbrust-Aufschnitt|105|21|1.5|1.5|1 Scheibe|15
Geflügel-Lyoner|210|13|1|17|1 Scheibe|20
Sülze|110|14|1|5.5|1 Scheibe|50
Veganer Aufschnitt|200|14|6|13|1 Scheibe|15
Vegane Würstchen|230|15|6|16|1 Würstchen|50
#Fisch
Forelle (geräuchert)|140|22|0|5.5|1 Filet|100
Makrele (geräuchert)|300|19|0|25|1 Filet|125
Hering in Tomatensoße|190|14|4|13|1 Dose|200
Bismarckhering|190|15|3|13|1 Filet|80
Brathering|200|16|4|13|1 Stück|100
Thunfisch in Öl (abgetropft)|200|25|0|11|1 Dose|140
Sardinen in Öl (abgetropft)|220|24|0|14|1 Dose|90
Lachs (gebraten)|230|24|0|15|1 Filet|125
Kabeljau / Dorsch|80|18|0|0.7|1 Filet|150
Rotbarsch|105|18|0|3.6|1 Filet|150
Zander|85|19|0|0.9|1 Filet|150
Pangasius|90|15|0|3|1 Filet|150
Fischfilet paniert (gebraten)|200|13|14|10|1 Filet|125
Backfisch (Imbiss)|230|12|17|13|1 Stück|200
Schlemmerfilet (Bordelaise)|150|11|4|10|½ Packung|200
Nordseekrabben|95|19|0.5|1.5|1 Portion|50
Tintenfischringe (frittiert)|230|12|17|13|1 Portion|150
Fischfrikadelle|190|12|11|11|1 Stück|80
Surimi|95|8|14|0.8|1 Stück|15
Sushi (Nigiri, Lachs)|165|7|27|3|1 Stück|35
Sushi (California Roll)|150|5|25|3.5|1 Stück|30
#Gemüse & Hülsenfrüchte
Rosenkohl|43|4.5|3.3|0.3|1 Portion|150
Spargel (weiß)|20|2|2|0.1|1 Portion|250
Spargel (grün)|22|2.5|2|0.2|1 Portion|200
Kohlrabi|25|2|3.7|0.1|1 Kohlrabi|250
Fenchel|25|1.2|3|0.2|1 Knolle|250
Rote Bete (gekocht)|43|1.5|8.5|0.1|1 Knolle|100
Lauch / Porree|28|2|3.2|0.3|1 Stange|200
Weißkohl|25|1.4|4.2|0.2|1 Portion|150
Wirsing|27|3|2.4|0.4|1 Portion|150
Grünkohl (gekocht)|35|3|2.5|0.9|1 Portion|200
Chinakohl|13|1.2|1.2|0.3|1 Portion|100
Pak Choi|13|1.5|1.2|0.2|1 Portion|150
Radieschen|15|1|2.1|0.1|1 Bund|100
Rettich|15|1|2.4|0.2|1 Portion|100
Knollensellerie|20|1.5|2.3|0.3|1 Portion|100
Staudensellerie|16|1.2|2.2|0.2|1 Stange|50
Rucola|25|2.6|2|0.7|1 Portion|50
Feldsalat|15|1.8|0.8|0.4|1 Portion|50
Cherrytomaten|20|1|3|0.2|1 Handvoll|100
Getrocknete Tomaten (in Öl)|210|5|12|15|1 EL|15
Oliven (grün)|140|1.3|1|14.5|1 Portion|30
Oliven (schwarz)|180|1.6|1.5|18.5|1 Portion|30
Gewürzgurke|20|0.5|3.5|0.2|1 Gurke|50
Maiskolben (gekocht)|95|3.3|17|1.4|1 Kolben|150
Pfifferlinge|20|1.6|2|0.5|1 Portion|100
Kräuterseitlinge|35|2.5|4|0.5|1 Portion|100
Peperoni|30|1|5|0.3|1 Stück|20
Knoblauch|140|6|28|0.1|1 Zehe|4
Ingwer|80|1.8|16|0.8|1 Stück|10
Zuckerschoten|40|3|5|0.2|1 Portion|100
Edamame|120|11|7|5|1 Portion|100
Dicke Bohnen|70|6|9|0.4|1 Portion|150
Weiße Bohnen (Dose)|90|6.5|12|0.5|1 Portion|100
Rote Linsen (gekocht)|110|8|17|0.4|1 Portion|150
Linsen (trocken)|330|24|50|1.5|1 Portion|60
Kichererbsen (trocken)|340|19|44|6|1 Portion|60
Tempeh|190|19|7|10|1 Portion|100
Räuchertofu|160|16|2|10|1 Portion|100
Seitan|135|25|5|1.5|1 Portion|100
Sojagranulat (trocken)|330|50|14|1.5|1 Portion|30
Gemüsemischung (TK, ungewürzt)|45|2.5|6|0.5|1 Portion|200
Ratatouille|60|1.5|6|3|1 Portion|250
Ofengemüse|75|1.5|8|4|1 Portion|300
#Salate
Gemischter Salat (mit Dressing)|70|1.5|4|5.5|1 Portion|200
Griechischer Salat|110|4|4|8.5|1 Portion|250
Caesar Salad|150|8|6|10.5|1 Portion|250
Salat mit Hähnchenstreifen|90|10|3|4|1 Portion|300
Thunfischsalat (mit Ei)|120|11|3|7|1 Portion|300
Tomatensalat (mit Öl)|60|1|3|5|1 Portion|150
Gurkensalat (mit Joghurt)|40|1.5|3.5|2|1 Portion|150
Krautsalat (Essig & Öl)|50|1.2|7|1.8|1 Portion|100
Krautsalat (mit Mayonnaise)|120|1|8|9.5|1 Portion|100
Couscous-Salat|150|4|20|6|1 Portion|200
Bulgursalat / Taboulé|130|3|17|5.5|1 Portion|200
Wurstsalat|230|11|2.5|19.5|1 Portion|200
Fleischsalat|300|7|4|28.5|1 Portion|50
Heringssalat|190|7|9|14|1 Portion|100
Waldorfsalat|200|3|8|17|1 Portion|100
#Obst
Grapefruit|38|0.6|8|0.1|½ Grapefruit|150
Feige (frisch)|65|1.3|13|0.4|1 Feige|50
Feigen (getrocknet)|250|3.5|55|1.3|1 Feige|20
Aprikose|45|0.9|8.5|0.1|1 Aprikose|50
Aprikosen (getrocknet)|250|3.5|52|0.5|1 Stück|8
Pflaumen (getrocknet)|240|2.3|50|0.5|1 Stück|8
Johannisbeeren|45|1.1|7.3|0.2|1 Schale|125
Brombeeren|43|1.2|6.2|1|1 Schale|125
Stachelbeeren|45|0.8|8.5|0.2|1 Schale|125
Granatapfel|80|1.7|15|1.2|½ Granatapfel|130
Papaya|40|0.5|9|0.1|1 Portion|150
Honigmelone|55|0.9|12.4|0.1|1 Stück|200
Litschi|70|0.9|16|0.3|1 Portion|100
Physalis|55|1.9|11|0.7|1 Portion|50
Kaki / Sharonfrucht|70|0.6|16|0.3|1 Frucht|200
Rhabarber|15|0.6|1.4|0.1|1 Stange|100
Zitronensaft|25|0.4|6|0.2|1 EL|10
Kokosnuss (Fruchtfleisch)|360|3.5|5|36|1 Stück|40
Obstsalat|60|0.7|13|0.3|1 Schale|200
Quetschie (Fruchtmus)|65|0.4|15|0.2|1 Beutel|90
Ananas (Dose, im Saft)|60|0.4|14|0.1|1 Portion|150
Pfirsiche (Dose, gezuckert)|70|0.4|16.5|0.1|1 Portion|150
Mandarinen (Dose)|60|0.6|14|0.1|1 Portion|150
Cranberries (getrocknet)|330|0.1|80|1.4|1 EL|15
Bananenchips|520|2.3|58|31|1 Handvoll|25
Trockenobst-Mischung|270|2.5|60|0.8|1 Handvoll|30
#Nüsse & Samen
Pistazien|590|21|18|47|1 Handvoll|25
Paranüsse|690|14|4|67|1 Handvoll|25
Macadamianüsse|740|8|5|76|1 Handvoll|25
Pekannüsse|720|9|4.5|72|1 Handvoll|25
Pinienkerne|680|14|4|68|1 EL|10
Kürbiskerne|580|30|5|49|1 EL|10
Sesam|600|18|10|52|1 EL|10
Nussmix|620|20|12|54|1 Handvoll|30
Kokosraspeln|640|6|7|62|1 EL|7
Tahin (Sesammus)|620|20|10|55|1 EL|15
Hanfsamen (geschält)|580|31|4|49|1 EL|10
Gebrannte Mandeln|500|12|55|26|1 Tüte|100
#Beilagen
Basmatireis (gekocht)|125|2.7|27.5|0.3|1 Portion|180
Wildreis-Mischung (gekocht)|115|3|24|0.5|1 Portion|180
Risotto|150|3.5|22|5|1 Portion|300
Gebratener Reis|165|4|25|5.5|1 Portion|300
Glasnudeln (gekocht)|85|0.1|21|0|1 Portion|150
Reisnudeln (gekocht)|110|1.8|24|0.4|1 Portion|200
Mie-Nudeln (gekocht)|140|4.5|27|1.5|1 Portion|200
Eiernudeln (gekocht)|150|5.5|27|2|1 Portion|220
Tortellini (gefüllt, gekocht)|180|7|26|5|1 Portion|200
Ravioli (Dose)|90|3|12|3|½ Dose|400
Schupfnudeln|170|4|33|2|1 Portion|200
Kroketten (gebacken)|190|3|24|9|1 Stück|20
Kartoffelpuffer / Rösti|190|3|21|10.5|1 Stück|80
Kartoffelgratin|130|3.5|10|8.5|1 Portion|250
Kartoffelecken (Wedges)|170|2.5|24|7|1 Portion|150
Süßkartoffel-Pommes|200|2|28|9|1 Portion|150
Ofenkartoffel mit Kräuterquark|110|4|14|4|1 Portion|350
Polenta (gekocht)|75|1.7|16|0.4|1 Portion|200
Hirse (gekocht)|120|3.5|23|1|1 Portion|150
#Fette & Soßen
Sonnenblumenöl|900|0|0|100|1 EL|10
Leinöl|900|0|0|100|1 EL|10
Kokosöl|900|0|0|100|1 EL|10
Butterschmalz|900|0|0|100|1 EL|10
Halbfettbutter|360|0.5|1|40|1 Portion|10
Kräuterbutter|680|1|2|75|1 Scheibe|10
Kokosmilch|180|1.8|3|18|1 Portion|100
Kokosmilch light|70|0.7|2|6.5|1 Portion|100
Salatcreme / Mayonnaise light|300|1|14|26.5|1 EL|15
Remoulade|520|1|6|54|1 EL|15
Aioli|650|1|3|71|1 EL|15
Sauce Hollandaise|480|1.5|4|51|1 Portion|50
Sauce Hollandaise light|180|1|6|17|1 Portion|50
Béchamelsoße|110|3|8|7.5|1 Portion|100
Rahmsoße|130|1.5|5|11.5|1 Portion|80
Pilzrahmsoße|100|1.5|5|8|1 Portion|100
Currysoße|110|1.2|20|2.5|1 Portion|50
Barbecuesoße|150|1|35|0.5|1 EL|15
Cocktailsoße|380|1|15|35|1 EL|15
Knoblauchsoße|330|1.5|5|34|1 Portion|30
Tzatziki|120|4|4|9.5|1 Portion|50
Guacamole|160|2|4|15|1 Portion|50
Salsa (Tomate)|35|1.5|6|0.3|1 Portion|30
Pesto rosso|380|5|8|36|1 EL|15
Sojasoße|60|8|5.5|0.5|1 EL|15
Balsamico-Essig|95|0.5|22|0|1 EL|15
Senf (süß)|125|4|20|3.5|1 TL|5
Meerrettich|65|2.5|11|0.6|1 TL|5
Gemüsebrühe (zubereitet)|5|0.3|0.6|0.2|1 Tasse|250
#Backzutaten
Zucker|400|0|100|0|1 TL|5
Puderzucker|400|0|100|0|1 TL|5
Weizenmehl Type 405|345|10|71|1|1 EL|10
Vollkornmehl|320|12|60|2|1 EL|10
Speisestärke|350|0.4|86|0.1|1 EL|10
Paniermehl|360|11|72|2|1 EL|10
Kakaopulver (ungesüßt)|360|20|11|21|1 TL|5
Schokoladenstreusel|480|4|70|20|1 TL|5
#Hausmannskost
Rinderroulade (mit Soße)|150|17|3|8|1 Roulade|200
Sauerbraten (mit Soße)|140|18|6|4.5|1 Portion|200
Königsberger Klopse (mit Soße)|160|10|6|10.5|1 Portion|250
Kohlrouladen (mit Soße)|110|7|5|7|1 Roulade|250
Gefüllte Paprika|110|7|7|6|1 Paprika|300
Hühnerfrikassee|120|11|4|6.5|1 Portion|300
Jägerschnitzel (mit Soße)|180|15|7|10|1 Portion|250
Paprikaschnitzel (mit Soße)|170|14|8|9|1 Portion|250
Cordon bleu|260|19|10|16|1 Stück|180
Wiener Schnitzel (Kalb)|230|20|11|12|1 Schnitzel|150
Hähnchenschnitzel (paniert)|220|20|12|10|1 Schnitzel|150
Eisbein|260|20|0|20|1 Portion|300
Schweinshaxe|240|23|0|16.5|1 Portion|400
Kasseler mit Sauerkraut|110|12|2.5|6|1 Portion|350
Bratkartoffeln mit Spiegelei|160|5.5|13|9.5|1 Portion|300
Strammer Max|210|11|16|11|1 Portion|200
Kartoffelpuffer mit Apfelmus|160|2.5|22|7|1 Portion|300
Pellkartoffeln mit Quark|90|5.5|12|2.3|1 Portion|400
Käsespätzle|210|9|20|10.5|1 Portion|350
Maultaschen|190|8|22|7.5|1 Stück|80
Schupfnudeln mit Sauerkraut|140|4|20|5|1 Portion|350
Labskaus|110|7|10|4.5|1 Portion|350
Grünkohl mit Pinkel|170|8|5|13|1 Portion|400
Himmel und Erde|130|5|14|6|1 Portion|350
Linsen mit Spätzle|150|7|21|4|1 Portion|400
Senfeier mit Kartoffeln|120|5|11|6.5|1 Portion|350
Geschnetzeltes Zürcher Art|150|13|3|9.5|1 Portion|250
Rahmgeschnetzeltes (Hähnchen)|140|14|3|8|1 Portion|250
Nudelauflauf|170|8|17|7.5|1 Portion|350
Kartoffelauflauf|130|5|11|7.5|1 Portion|350
Gemüseauflauf (mit Käse)|100|5|6|6|1 Portion|350
Moussaka|140|7|8|9|1 Portion|350
Chili con Carne|110|8|8|5|1 Teller|350
Chili sin Carne|80|4|11|2|1 Teller|350
Hähnchen-Curry mit Reis|140|7.5|18|4|1 Teller|400
Pfannengemüse mit Hähnchen|90|9|5|3.5|1 Portion|350
Shakshuka|95|6|4|6|1 Portion|300
Quiche Lorraine|280|9|17|19.5|1 Stück|150
Flammkuchen|250|8|26|12.5|1 Flammkuchen|300
Zwiebelkuchen|240|6|20|15|1 Stück|150
Spaghetti Carbonara|190|8|20|8.5|1 Teller|350
Spaghetti Aglio e Olio|200|5|28|7.5|1 Teller|300
Spaghetti mit Tomatensoße|120|4|22|1.8|1 Teller|400
Nudeln mit Pesto|230|6.5|28|10|1 Teller|300
Nudeln mit Schinken-Sahne-Soße|190|7.5|20|9|1 Teller|350
Tortellini alla panna|200|7|20|10|1 Teller|350
Cannelloni (Spinat-Ricotta)|150|6.5|14|7.5|1 Portion|350
Paella|150|9|18|4.5|1 Teller|350
#Suppen & Eintöpfe
Kartoffelsuppe|70|2|9|2.8|1 Teller|350
Kartoffelsuppe mit Würstchen|100|4|8|5.5|1 Teller|400
Erbsensuppe|90|5.5|10|3|1 Teller|400
Bohneneintopf|80|4.5|9|2.8|1 Teller|400
Gulaschsuppe|70|5|4|3.8|1 Teller|350
Hühnersuppe (mit Nudeln)|45|3.5|4.5|1.4|1 Teller|350
Rinderbrühe mit Einlage|35|2.5|3.5|1.2|1 Teller|350
Tomatensuppe|50|1|7|2|1 Teller|300
Tomatencremesuppe|75|1.3|7|4.5|1 Teller|300
Kürbissuppe|55|1|6|3|1 Teller|300
Brokkolicremesuppe|60|2|5|3.5|1 Teller|300
Champignoncremesuppe|60|1.5|5|3.8|1 Teller|300
Spargelcremesuppe|55|1|5|3.5|1 Teller|300
Zwiebelsuppe (überbacken)|95|4|8|5|1 Teller|350
Rote Linsensuppe|70|4|10|1.5|1 Teller|350
Minestrone|45|2|6|1.4|1 Teller|350
Soljanka|70|5|4|3.8|1 Teller|350
Hochzeitssuppe|40|3|2.5|1.8|1 Teller|350
Gemüseeintopf mit Fleisch|80|5|7|3.5|1 Teller|400
Flädlesuppe|45|2|5|1.8|1 Teller|350
Instant-Nudelsuppe (zubereitet)|70|1.7|9|3|1 Schale|350
#Imbiss & Restaurant
Pommes rot-weiß|290|3|33|16|1 Portion|200
Currywurst mit Pommes|260|7|25|14.5|1 Portion|400
Bratwurst im Brötchen|285|11|21|17.5|1 Stück|150
Frikadellenbrötchen|250|11|25|11.5|1 Stück|150
Leberkäsbrötchen|275|11|23|15|1 Stück|170
Fischbrötchen (Matjes)|230|10|18|13|1 Stück|150
Fischbrötchen (Backfisch)|250|10|25|12|1 Stück|170
Dürüm Döner|200|11|21|8|1 Dürüm|450
Dönerteller mit Pommes|180|10|15|9|1 Teller|550
Gyros-Teller (mit Pommes & Tzatziki)|190|10|14|10.5|1 Teller|550
Gyros Pita|220|11|21|10|1 Pita|350
Falafel im Brot|230|7|28|10|1 Stück|350
Lahmacun|200|9|27|6|1 Stück|250
Börek (Käse)|300|9|28|17|1 Stück|200
Hamburger|245|12|28|9|1 Burger|110
Chicken-Burger|250|11|25|12|1 Burger|200
Veggie-Burger|230|9|27|9.5|1 Burger|200
Hot Dog|260|10|25|13|1 Hot Dog|130
Wrap mit Hähnchen|190|11|20|7|1 Wrap|250
Sandwich (Thunfisch)|230|11|25|9.5|1 Sandwich|200
Club-Sandwich|240|12|20|12.5|1 Sandwich|250
Panini (Tomate-Mozzarella)|250|10|28|10.5|1 Panini|200
Belegtes Brötchen (Schinken)|230|11|30|7|1 Brötchen|100
Belegtes Brötchen (Salami)|300|11|28|16|1 Brötchen|100
Schinken-Käse-Toast|260|14|24|12|1 Toast|130
Pizza Funghi|220|9|28|7.5|1 Pizza|350
Pizza Hawaii|230|10|29|8|1 Pizza|350
Pizza Thunfisch|230|11|27|8.5|1 Pizza|350
Pizza Quattro Formaggi|270|12|27|12.5|1 Pizza|350
Calzone|240|11|26|10|1 Calzone|400
Burrito|180|8|22|6.5|1 Burrito|300
Tacos (Rind)|210|10|18|11|1 Taco|100
Quesadilla|280|12|25|14.5|1 Stück|150
Nachos mit Käse|330|7|35|18|1 Portion|150
Gebratene Nudeln mit Hähnchen|150|8|19|4.5|1 Portion|400
Gebratene Nudeln mit Gemüse|130|4|20|4|1 Portion|400
Knusprige Ente mit Reis|200|9|18|10|1 Teller|450
Hähnchen süß-sauer mit Reis|150|7|23|3.5|1 Teller|450
Frühlingsrolle (frittiert)|230|5|23|13|1 Stück|60
Sommerrolle|110|5|17|2.5|1 Stück|80
Pad Thai|170|8|22|5.5|1 Portion|400
Thai-Curry mit Hähnchen (ohne Reis)|130|8|5|8.5|1 Portion|300
Ramen|80|4.5|10|2.5|1 Schale|500
Poke Bowl (Lachs)|140|7|18|4.5|1 Bowl|400
#Süßes & Snacks
Weiße Schokolade|550|6|58|32|1 Reihe (¼ Tafel)|25
Pralinen|500|5|50|31|1 Praline|12
Kinderschokolade|560|9|53|35|1 Riegel|12.5
Schokokuss|380|3.5|70|9.5|1 Stück|20
Lakritz|350|3|78|0.5|1 Handvoll|25
Bonbons|390|0|97|0.2|1 Bonbon|5
Popcorn (süß)|480|5|72|19|1 Portion|30
Popcorn (salzig)|500|8|55|28|1 Portion|30
Erdnussflips|540|13|47|33|1 Portion|30
Tortilla-Chips|490|7|60|24|1 Portion|30
Gemüsechips|500|5|50|30|1 Portion|30
Cracker|480|9|65|20|1 Portion|30
Reiscracker|390|7|83|3|1 Portion|30
Haferkekse|460|7|65|18|1 Keks|15
Doppelkekse (Schoko)|480|5|68|21|1 Keks|11
Schokowaffeln|520|6|60|28|1 Waffel|10
Löffelbiskuits|380|8|78|4|1 Stück|6
Vollkornkekse|460|7|65|19|1 Keks|15
Reiswaffel mit Schokolade|480|7|62|22|1 Waffel|15
Energy Balls|420|9|50|20|1 Kugel|20
Wassereis|80|0|20|0|1 Stück|60
Softeis|160|3.5|22|6.5|1 Portion|100
Sahneeis|230|3.5|24|13.5|1 Kugel|50
Eis am Stiel (Schokoüberzug)|300|3.5|28|19.5|1 Stück|80
Frozen Joghurt|130|3.5|22|3|1 Portion|150
Sorbet|120|0.3|30|0.1|1 Kugel|50
Tiramisu|280|5|25|17.5|1 Portion|150
Panna Cotta|230|3|20|15.5|1 Portion|120
Mousse au Chocolat|280|5|25|18|1 Portion|100
Crème brûlée|280|4|20|20.5|1 Portion|120
Quarkspeise mit Früchten|110|7|14|2.5|1 Portion|200
Götterspeise|70|1.5|16|0|1 Portion|150
#Getränke
Espresso|2|0.1|0.3|0|1 Tasse|30
Kaffee mit Milch|10|0.6|0.9|0.5|1 Tasse|200
Milchkaffee|45|2.4|3.5|2.4|1 Tasse|250
Flat White|55|3|4|3|1 Tasse|180
Latte macchiato (Haferdrink)|45|0.8|6.5|1.5|1 Glas|300
Chai Latte|70|2.5|11|1.8|1 Tasse|300
Heiße Schokolade mit Sahne|110|3.5|13|5|1 Tasse|300
Eiskaffee|130|2.5|15|7|1 Glas|300
Multivitaminsaft|50|0.3|11.5|0.1|1 Glas|200
Traubensaft|70|0.2|16.5|0|1 Glas|200
Tomatensaft|17|0.8|3|0.1|1 Glas|200
Gemüsesaft|25|1|4.5|0.1|1 Glas|200
Saftschorle|25|0.1|6|0|1 Glas|300
Kokoswasser|20|0.2|4.5|0.1|1 Glas|250
Spezi / Cola-Mix|42|0|10.5|0|1 Flasche|500
Ginger Ale|35|0|9|0|1 Glas|200
Tonic Water|35|0|8.5|0|1 Glas|200
Limonade zuckerfrei|1|0|0.1|0|1 Flasche|500
Malzbier|45|0.4|10.5|0|1 Flasche|330
Isotonisches Sportgetränk|25|0|6|0|1 Flasche|500
Proteinshake (mit Milch 1,5 %)|75|10|5|1.6|1 Shake|300
Grüner Smoothie|45|0.8|9|0.3|1 Flasche|250
Weizenbier|44|0.5|3|0|1 Glas (0,5 l)|500
Weizenbier alkoholfrei|25|0.5|5.5|0|1 Glas (0,5 l)|500
Helles / Export|44|0.5|3.2|0|1 Flasche (0,5 l)|500
Kölsch|40|0.4|2.6|0|1 Glas (0,2 l)|200
Altbier|43|0.5|3|0|1 Glas (0,25 l)|250
Cider|45|0|4.5|0|1 Flasche|330
Roséwein|72|0.1|2|0|1 Glas|200
Weißwein (lieblich)|85|0.1|5|0|1 Glas|200
Weinschorle|38|0|1|0|1 Glas|250
Wein alkoholfrei|25|0|5.5|0|1 Glas|200
Prosecco|75|0.1|2|0|1 Glas|100
Sekt alkoholfrei|30|0|7|0|1 Glas|100
Aperol Spritz|85|0|9|0|1 Glas|200
Hugo|75|0|8|0|1 Glas|200
Caipirinha|105|0|11|0|1 Glas|180
Schnaps (40 %)|230|0|0|0|1 Schnapsglas (2 cl)|20
Eierlikör|280|4|25|7|1 Glas (2 cl)|20`;
const FOODS = []; const FOOD_BY = {};
{
  let cat = '';
  for (const ln of FOOD_RAW.split('\n')) {
    const l = ln.trim(); if (!l) continue;
    if (l[0] === '#') { cat = l.slice(1); continue; }
    const [n, k, p, c, f, pn, pg] = l.split('|');
    const o = {id: 'b' + FOODS.length, n, k: +k, p: +p, c: +c, f: +f, pn, pg: +pg, cat, u: cat === 'Getränke' ? 'ml' : 'g'};
    o._s = norm(n); o._c = norm(cat);
    FOODS.push(o); FOOD_BY[o.id] = o; FOOD_BY['n:' + n] = o;
  }
}
const MEALS = [{k:'f', n:'Frühstück'}, {k:'m', n:'Mittagessen'}, {k:'a', n:'Abendessen'}, {k:'s', n:'Snacks'}];
const mealName = k => (MEALS.find(m => m.k === k) || MEALS[3]).n;
const PALS = [
  [1.2, 'Kaum aktiv', 'überwiegend sitzend oder liegend, kaum Bewegung'],
  [1.4, 'Wenig aktiv', 'Bürojob, in der Freizeit wenig Bewegung'],
  [1.6, 'Mäßig aktiv', 'sitzend mit etwas Gehen und Stehen, oder 2–3× Sport pro Woche'],
  [1.8, 'Aktiv', 'überwiegend stehend oder gehend, z. B. Verkauf, Pflege, Handwerk'],
  [2.0, 'Sehr aktiv', 'körperlich anstrengende Arbeit oder tägliches Training'],
  [2.2, 'Extrem aktiv', 'Leistungssport oder schwere körperliche Arbeit']];
const FORMULAS = {
  mifflin: {n: 'Mifflin-St Jeor', t: 'empfohlen', d: 'Gilt als genaueste Standardformel für Erwachsene, auch bei Übergewicht.', f: 'Männer: 10 × kg + 6,25 × cm − 5 × Alter + 5 · Frauen: … − 161'},
  harris: {n: 'Harris-Benedict', t: 'Klassiker', d: 'Überarbeitete Fassung von 1984. Liegt meist etwas über Mifflin.', f: 'Männer: 88,36 + 13,40 × kg + 4,80 × cm − 5,68 × Alter · Frauen: 447,59 + 9,25 × kg + 3,10 × cm − 4,33 × Alter'},
  who: {n: 'WHO / FAO', t: 'ohne Größe', d: 'Rechnet nur mit Gewicht, Alter und Geschlecht (Altersgruppen).', f: 'z. B. Männer 30–60 J.: 11,6 × kg + 879 · Frauen 30–60 J.: 8,7 × kg + 829'},
  katch: {n: 'Katch-McArdle', t: 'mit Körperfett', d: 'Rechnet mit der fettfreien Masse. Am genauesten, wenn der Körperfettanteil bekannt ist.', f: '370 + 21,6 × fettfreie Masse (kg)'},
  faust: {n: 'Faustformel', t: 'Überschlag', d: '1 kcal je kg Körpergewicht und Stunde, bei Frauen 0,9 kcal. Nur grobe Orientierung.', f: 'Männer: 24 × kg · Frauen: 21,6 × kg'}
};
const ACTS = [
  ['Spazierengehen', 3.0], ['Zügiges Gehen (5–6 km/h)', 4.3], ['Wandern', 6.0], ['Joggen (ca. 8 km/h)', 8.3], ['Laufen (ca. 10 km/h)', 9.8],
  ['Radfahren gemütlich', 4.0], ['Radfahren zügig', 8.0], ['Schwimmen', 6.0], ['Krafttraining', 5.0], ['Fitnesskurs / Aerobic', 6.5],
  ['Yoga / Pilates', 3.0], ['Tanzen', 5.0], ['Fußball', 7.0], ['Tennis', 7.3], ['Inlineskaten', 7.5], ['Skifahren', 7.0],
  ['Gartenarbeit', 4.0], ['Hausputz', 3.3], ['Treppensteigen', 8.0], ['Schneeschippen', 6.0]];

/* ================= Zustand & Speicher ================= */
const KEY = 'leichter.v1'; // interner Name bleibt (App hieß früher „Leichter“), damit vorhandene Daten erhalten bleiben
const blank = () => ({v: 1, active: null, profiles: [], weights: {}, days: {}, foods: [], tpl: [], fav: [], lastBackup: 0, updatedAt: 0});
let S = blank();
let localOK = true;
/* Gespeicherte/importierte Daten streng prüfen: nur bekannte Felder, richtige Typen, sinnvolle Bereiche.
   Schützt vor kaputten oder manipulierten Sicherungsdateien. */
const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
const str = (v, max) => (typeof v === 'string' || typeof v === 'number' ? String(v) : '').slice(0, max);
const fin = (v, lo, hi, d = 0) => { const x = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? +v : NaN; return Number.isFinite(x) ? clamp(x, lo, hi) : d; };
const RX_ID = /^[a-z0-9:_-]{1,40}$/i, RX_DATE = /^\d{4}-\d{2}-\d{2}$/;
const okId = v => typeof v === 'string' && RX_ID.test(v), okDate = v => typeof v === 'string' && RX_DATE.test(v);
function cleanEntry(e) {
  if (!isObj(e)) return null;
  const per = isObj(e.per) ? {k: fin(e.per.k, 0, 950), p: fin(e.per.p, 0, 100), c: fin(e.per.c, 0, 100), f: fin(e.per.f, 0, 100)} : null;
  if (per) { const pf = fin(e.per.fb, 0, 100, null), ps = fin(e.per.su, 0, 100, null); if (pf != null) per.fb = pf; if (ps != null) per.su = ps; }
  const g = e.g == null || e.g === '' ? null : fin(e.g, 0, 20000);
  return {id: okId(e.id) ? e.id : newId(), m: ['f', 'm', 'a', 's', 'rec'].includes(e.m) ? e.m : 's', n: str(e.n, 80) || 'Eintrag', g: per ? g : null, u: e.u === 'ml' ? 'ml' : 'g',
    pn: str(e.pn, 40), pg: fin(e.pg, 0, 5000), per: g == null ? null : per, fid: e.fid == null ? null : str(e.fid, 40),
    k: fin(e.k, 0, 20000), p: fin(e.p, 0, 2000), c: fin(e.c, 0, 2000), f: fin(e.f, 0, 2000),
    ...(fin(e.fb, 0, 2000, null) != null ? {fb: fin(e.fb, 0, 2000)} : {}), ...(fin(e.su, 0, 2000, null) != null ? {su: fin(e.su, 0, 2000)} : {})};
}
const cleanEntries = (a, max) => Array.isArray(a) ? a.slice(0, max).map(cleanEntry).filter(Boolean) : [];
function cleanProfile(p) {
  if (!isObj(p) || !okId(p.id)) return null;
  const y = new Date().getFullYear();
  const name = str(p.name, 30).trim(), by = Math.round(fin(p.by, 1900, y, NaN)), height = fin(p.height, 100, 230, NaN);
  if (!name || !Number.isFinite(by) || !Number.isFinite(height)) return null;
  const tk = fin(p.targetKg, 30, 300, NaN), bf = fin(p.bf, 3, 70, NaN), water = fin(p.water, 0, 5000, 0);
  return {id: p.id, name, sex: ['m', 'w', 'd'].includes(p.sex) ? p.sex : 'd', by, height,
    pal: PALS.some(x => x[0] === +p.pal) ? +p.pal : 1.4, goal: ['lose', 'keep', 'gain'].includes(p.goal) ? p.goal : 'keep',
    pace: [0.25, 0.5, 0.75, 1].includes(+p.pace) ? +p.pace : 0.5, targetKg: Number.isFinite(tk) ? tk : null,
    formula: FORMULAS[p.formula] ? p.formula : 'mifflin', bf: Number.isFinite(bf) ? bf : null, water: water > 0 ? water : null,
    credit: [0, 0.5, 1].includes(+p.credit) ? +p.credit : 0.5, glass: fin(p.glass, 50, 1000, 250), kg0: fin(p.kg0, 30, 300, 70),
    created: okDate(p.created) ? p.created : today(), adaptive: p.adaptive !== false, ...(okDate(p.dietStart) ? {dietStart: p.dietStart} : {})};
}
function cleanFood(f) {
  if (!isObj(f) || !okId(f.id)) return null;
  const n = str(f.n, 80).trim(); if (!n) return null;
  const o = {id: f.id, n, k: fin(f.k, 0, 950), p: fin(f.p, 0, 100), c: fin(f.c, 0, 100), f: fin(f.f, 0, 100), u: f.u === 'ml' ? 'ml' : 'g', pn: str(f.pn, 40), pg: fin(f.pg, 0, 5000)};
  if (fin(f.fb, 0, 100, null) != null) o.fb = fin(f.fb, 0, 100);
  if (fin(f.su, 0, 100, null) != null) o.su = fin(f.su, 0, 100);
  if (isEAN(str(f.ean, 14))) o.ean = String(f.ean);
  if (f.src === 'off') o.src = 'off';
  if (f.fixed) o.fixed = true;
  if (isObj(f.rec)) o.rec = {items: cleanEntries(f.rec.items, 100), portions: Math.round(fin(f.rec.portions, 1, 50, 1)), cooked: f.rec.cooked == null ? null : fin(f.rec.cooked, 1, 50000, null)};
  return o;
}
function sanitize(o) {
  if (!isObj(o) || !Array.isArray(o.profiles)) return null;
  const b = blank();
  const seen = new Set();
  b.profiles = o.profiles.slice(0, 20).map(cleanProfile).filter(p => p && !seen.has(p.id) && seen.add(p.id));
  for (const p of b.profiles) {
    const ws = isObj(o.weights) && Array.isArray(o.weights[p.id]) ? o.weights[p.id] : [];
    b.weights[p.id] = ws.filter(w => isObj(w) && okDate(w.d)).slice(-5000).map(w => { const x = {d: w.d, kg: fin(w.kg, 30, 300, NaN)}; const wa = fin(w.waist, 40, 250, NaN); if (Number.isFinite(wa)) x.waist = wa; return x; }).filter(w => Number.isFinite(w.kg));
    const D = isObj(o.days) && isObj(o.days[p.id]) ? o.days[p.id] : {};
    const out = {};
    for (const [d, day] of Object.entries(D)) {
      if (!okDate(d) || !isObj(day)) continue;
      const nd = {e: cleanEntries(day.e, 300), w: Math.round(fin(day.w, 0, 40)), a: Array.isArray(day.a) ? day.a.slice(0, 50).filter(isObj).map(a => ({id: okId(a.id) ? a.id : newId(), n: str(a.n, 60) || 'Aktivität', min: a.min == null ? null : Math.round(fin(a.min, 0, 1440)), k: Math.round(fin(a.k, 0, 5000))})) : []};
      if (day.x) nd.x = true;
      out[d] = nd;
    }
    b.days[p.id] = out;
  }
  b.foods = Array.isArray(o.foods) ? o.foods.slice(0, 3000).map(cleanFood).filter(Boolean) : [];
  b.tpl = Array.isArray(o.tpl) ? o.tpl.slice(0, 200).filter(t => isObj(t) && okId(t.id)).map(t => ({id: t.id, n: str(t.n, 40) || 'Vorlage', items: cleanEntries(t.items, 50)})) : [];
  b.fav = Array.isArray(o.fav) ? o.fav.slice(0, 100).filter(isObj).map(f => ({n: str(f.n, 80).trim(), k: fin(f.k, 0, 950), p: fin(f.p, 0, 100), c: fin(f.c, 0, 100), f: fin(f.f, 0, 100), fb: fin(f.fb, 0, 100, null), su: fin(f.su, 0, 100, null), u: f.u === 'ml' ? 'ml' : 'g', pn: str(f.pn, 40), pg: fin(f.pg, 0, 5000), g: fin(f.g, 1, 5000, 100), fid: f.fid == null ? null : str(f.fid, 40)})).filter(f => f.n) : [];
  b.active = b.profiles.some(p => p.id === o.active) ? o.active : b.profiles[0]?.id || null;
  b.lastBackup = fin(o.lastBackup, 0, 1e14); b.updatedAt = fin(o.updatedAt, 0, 1e14);
  return b;
}
function loadLocal() {
  try { const t = localStorage.getItem(KEY); return t ? sanitize(JSON.parse(t)) : null; }
  catch (e) { localOK = false; return null; }
}
/* Speicher: IndexedDB (praktisch unbegrenzt). Fallback localStorage (~5 MB), falls IndexedDB fehlt.
   Beim ersten Start mit dieser Version werden vorhandene localStorage-Daten übernommen. */
const IDB = {db: null, ok: false, dirty: false, busy: false};
function idbOpen() {
  return new Promise((res, rej) => {
    if (!window.indexedDB) return rej(new Error('no indexedDB'));
    const r = indexedDB.open('lightly', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('kv');
    r.onsuccess = () => res(r.result);
    r.onerror = () => rej(r.error);
    r.onblocked = () => rej(new Error('blocked'));
  });
}
const idbGet = k => new Promise((res, rej) => { const q = IDB.db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
const idbPut = (k, v) => new Promise((res, rej) => {
  let tx; try { tx = IDB.db.transaction('kv', 'readwrite', {durability: 'strict'}); } catch (e) { tx = IDB.db.transaction('kv', 'readwrite'); }
  tx.objectStore('kv').put(v, k); tx.oncomplete = () => res(); tx.onerror = () => rej(tx.error); tx.onabort = () => rej(tx.error);
});
async function loadStore() {
  try {
    IDB.db = await idbOpen(); IDB.ok = true;
    const v = await idbGet('state');
    const s = v ? sanitize(v) : null;
    if (s) { S = s; return; }
    const loc = loadLocal();
    if (loc) {
      S = loc; await idbPut('state', S);
      try { localStorage.removeItem(KEY); } catch (e) {}
    }
  } catch (e) {
    IDB.ok = false;
    const loc = loadLocal(); if (loc) S = loc;
  }
}
const mb = b => b < 1e6 ? nf(Math.max(1, Math.round(b / 1e3))) + ' KB' : b < 1e9 ? nf(b / 1e6, 1) + ' MB' : nf(b / 1e9, 1) + ' GB';
async function fillStoreInfo() {
  const el = $('#storeinfo'); if (!el) return;
  const data = new Blob([JSON.stringify(S)]).size;
  let txt = `<b>Speicher:</b> Deine Daten belegen ${mb(data)}`;
  try {
    if (IDB.ok && navigator.storage && navigator.storage.estimate) {
      const est = await navigator.storage.estimate();
      if (est.quota) txt += ` – Platz ist für über ${est.quota / Math.max(data, 1) > 1000 ? '1.000' : nf(Math.floor(est.quota / Math.max(data, 1)))}-mal so viel.`;
    } else if (!IDB.ok) txt += ` von etwa 5 MB (${nf(Math.round(data / 5e6 * 100))} % belegt).`;
    else txt += '.';
    if (navigator.storage && navigator.storage.persisted) txt += (await navigator.storage.persisted()) ? ' Vor automatischem Löschen geschützt.' : ' Tipp: App auf dem Startbildschirm installieren – dann schützt Android die Daten besser vor automatischem Löschen.';
  } catch (e) { txt += '.'; }
  if ($('#storeinfo')) $('#storeinfo').innerHTML = txt;
}
async function idbFlush() {
  IDB.busy = true;
  while (IDB.dirty) {
    IDB.dirty = false;
    try { await idbPut('state', S); if (!localOK) { localOK = true; renderStat(); } }
    catch (e) { localOK = false; renderStat(); break; }
  }
  IDB.busy = false;
}
function saveLocal() {
  if (IDB.ok) { IDB.dirty = true; if (!IDB.busy) idbFlush(); return; }
  try { localStorage.setItem(KEY, JSON.stringify(S)); localOK = true; }
  catch (e) { localOK = false; }
}
const monthKey = (pid, date) => 'd-' + pid + '-' + date.slice(0, 7);
const cloud = {on: false, db: null, uid: null, dirty: new Set(), known: new Set(), timer: 0, busy: false, again: false, state: 'local'};
function allKeys() {
  const ks = new Set(['core']);
  for (const [pid, days] of Object.entries(S.days)) for (const d of Object.keys(days)) ks.add(monthKey(pid, d));
  return ks;
}
function commit(keys = []) {
  S.updatedAt = Date.now();
  saveLocal();
  if (cloud.on) { cloud.dirty.add('core'); keys.forEach(k => cloud.dirty.add(k)); scheduleFlush(); }
  render();
}
function scheduleFlush(ms = 1200) { if (!cloud.on) return; clearTimeout(cloud.timer); cloud.timer = setTimeout(flush, ms); }
function docBody(k) {
  if (k === 'core') return {updatedAt: S.updatedAt, s: {v: S.v, active: S.active, profiles: S.profiles, weights: S.weights, foods: S.foods, tpl: S.tpl, fav: S.fav}};
  const m = /^d-([a-z0-9]+)-(\d{4}-\d{2})$/.exec(k); if (!m) return null;
  const days = S.days[m[1]]; if (!days || !S.profiles.find(p => p.id === m[1])) return null;
  const out = {};
  for (const [d, v] of Object.entries(days)) if (d.startsWith(m[2]) && ((v.e && v.e.length) || v.w || (v.a && v.a.length))) out[d] = v;
  return Object.keys(out).length ? {updatedAt: S.updatedAt, days: out} : null;
}
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function flush() {
  if (!cloud.on) return;
  if (cloud.busy) { cloud.again = true; return; }
  cloud.busy = true; setCloud('saving');
  let failed = false;
  while (cloud.dirty.size) {
    const k = cloud.dirty.values().next().value;
    cloud.dirty.delete(k);
    const ref = cloud.db.doc('data/users/' + cloud.uid + '/' + k);
    const body = docBody(k);
    const run = () => body ? ref.set(body) : ref.delete();
    try {
      try { await run(); }
      catch (e) { if (e && (e.code === 'unavailable' || e.code === 'resource_exhausted')) { await sleep(800 + Math.random() * 1200); await run(); } else throw e; }
      if (body) cloud.known.add(k); else cloud.known.delete(k);
    } catch (e) {
      const code = e && e.code;
      if (code === 'invalid_argument' || code === 'revoked' || code === 'not_granted' || code === 'capability_disabled') {
        cloud.on = false; cloud.dirty.clear(); setCloud('readonly'); cloud.busy = false; return;
      }
      cloud.dirty.add(k); failed = true; setCloud(code === 'quota_exceeded' ? 'full' : 'error'); break;
    }
  }
  cloud.busy = false;
  if (!failed) setCloud('cloud');
  if (cloud.again) { cloud.again = false; scheduleFlush(300); }
}
function setCloud(st) { cloud.state = st; renderStat(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && cloud.on && cloud.dirty.size) { clearTimeout(cloud.timer); flush(); } });

async function initCloud() {
  let settled = false;
  const fallback = setTimeout(() => { if (!UI.booted) { UI.booted = true; render(); } }, 10000);
  const done = () => { settled = true; clearTimeout(fallback); if (!UI.booted) UI.booted = true; render(); };
  try {
    const [db, user] = await Promise.all([claude.use('db'), claude.use('user')]);
    if (!db || !user) { setCloud(localOK ? 'local' : 'nostore'); return done(); }
    const id = await user.id();
    if (!id) { setCloud('local'); return done(); }
    cloud.db = db; cloud.uid = id;
    const snap = await db.collection('data/users/' + id).get();
    const docs = {};
    for (const d of snap.docs) if (d.exists) { docs[d.id] = d.data(); cloud.known.add(d.id); }
    const core = docs.core;
    const localHas = S.profiles.length > 0;
    if (core && core.s) {
      const remote = sanitize(clone(core.s)) || blank();
      remote.updatedAt = core.updatedAt || 0;
      remote.days = {};
      for (const [k, v] of Object.entries(docs)) {
        const m = /^d-([a-z0-9]+)-(\d{4}-\d{2})$/.exec(k);
        if (m && v && v.days) { remote.days[m[1]] = remote.days[m[1]] || {}; Object.assign(remote.days[m[1]], clone(v.days)); }
      }
      cloud.on = true;
      if (!localHas || remote.updatedAt >= (S.updatedAt || 0)) { S = remote; saveLocal(); setCloud('cloud'); }
      else { for (const k of allKeys()) cloud.dirty.add(k); for (const k of cloud.known) cloud.dirty.add(k); setCloud('cloud'); scheduleFlush(200); }
    } else {
      cloud.on = true; setCloud('cloud');
      if (localHas) { for (const k of allKeys()) cloud.dirty.add(k); scheduleFlush(200); }
    }
  } catch (e) {
    setCloud(localOK ? 'local' : 'nostore');
  }
  done();
}
async function initExtras() {
  try {
    const s = await claude.use('sample');
    if (s) {
      UI.sample = s;
      try { const lim = await s.limits(); UI.img = lim && lim.images ? lim.images : null; } catch (e) { UI.img = null; }
    }
  } catch (e) {}
  try { UI.dl = await claude.use('downloads'); } catch (e) {}
}

/* ================= Ansicht (pro Gerät) ================= */
const VIEWPREF = {zoom: '1', theme: 'auto'};
try { Object.assign(VIEWPREF, JSON.parse(localStorage.getItem('leichter.view') || '{}')); } catch (e) {}
function applyView() {
  const r = document.documentElement;
  r.style.zoom = VIEWPREF.zoom === '1' ? '' : VIEWPREF.zoom;
  if (VIEWPREF.theme === 'auto') r.removeAttribute('data-theme'); else r.setAttribute('data-theme', VIEWPREF.theme);
  const dark = VIEWPREF.theme === 'dark' || (VIEWPREF.theme === 'auto' && matchMedia('(prefers-color-scheme: dark)').matches);
  const m = document.querySelector('meta[name=theme-color]'); if (m) m.content = dark ? '#123a27' : '#1d5a3c';
}
applyView();

/* ================= Domänen-Logik ================= */
const act = () => S.profiles.find(p => p.id === S.active) || null;
const ageOf = p => new Date().getFullYear() - p.by;
const weightsOf = pid => (S.weights[pid] || []).slice().sort((a, b) => a.d < b.d ? -1 : 1);
function weightAt(pid, date) {
  const w = weightsOf(pid); if (!w.length) return null;
  let r = w[0].kg; for (const x of w) { if (x.d <= date) r = x.kg; else break; } return r;
}
const kgOf = (p, date = today()) => weightAt(p.id, date) ?? p.kg0;
function bmrAll(p, kg) {
  const a = ageOf(p), h = p.height, s = p.sex;
  const mix = (m, w) => s === 'm' ? m : s === 'w' ? w : (m + w) / 2;
  const whoM = a < 18 ? 17.5 * kg + 651 : a < 30 ? 15.3 * kg + 679 : a < 60 ? 11.6 * kg + 879 : 13.5 * kg + 487;
  const whoW = a < 18 ? 12.2 * kg + 746 : a < 30 ? 14.7 * kg + 496 : a < 60 ? 8.7 * kg + 829 : 10.5 * kg + 596;
  const o = {
    mifflin: mix(10 * kg + 6.25 * h - 5 * a + 5, 10 * kg + 6.25 * h - 5 * a - 161),
    harris: mix(88.362 + 13.397 * kg + 4.799 * h - 5.677 * a, 447.593 + 9.247 * kg + 3.098 * h - 4.330 * a),
    who: mix(whoM, whoW),
    katch: p.bf > 0 ? 370 + 21.6 * kg * (1 - p.bf / 100) : null,
    faust: mix(24 * kg, 21.6 * kg)
  };
  return o;
}
function navyBF(sex, h, waist, neck, hip) {
  const m = () => waist > neck ? 495 / (1.0324 - 0.19077 * Math.log10(waist - neck) + 0.15456 * Math.log10(h)) - 450 : NaN;
  const w = () => waist + hip > neck && hip > 0 ? 495 / (1.29579 - 0.35004 * Math.log10(waist + hip - neck) + 0.221 * Math.log10(h)) - 450 : NaN;
  return sex === 'm' ? m() : sex === 'w' ? w() : (m() + w()) / 2;
}
function bmiCat(b) {
  if (b < 18.5) return 'Untergewicht'; if (b < 25) return 'Normalgewicht'; if (b < 30) return 'Übergewicht';
  if (b < 35) return 'Adipositas Grad I'; if (b < 40) return 'Adipositas Grad II'; return 'Adipositas Grad III';
}
function planFor(p, date = today()) {
  const kg = kgOf(p, date);
  const age = ageOf(p), minor = age < 18;
  const bmrs = bmrAll(p, kg);
  const fk = bmrs[p.formula] ? p.formula : 'mifflin';
  const bmr = bmrs[fk], tdeeF = bmr * p.pal;
  // Lernender Bedarf: Korrektur aus echten Daten (gegessen vs. Gewichtstrend)
  const ad = p.adaptive === false ? null : adaptive(p);
  const adj = ad && ad.ok ? ad.adj : 0;
  const tdee = tdeeF + adj;
  const hm = p.height / 100, bmi = kg / (hm * hm);
  const goal = minor && p.goal !== 'keep' ? 'keep' : p.goal;
  let pace = p.pace || 0.5;
  if (goal === 'lose' && pace > 0.75 && bmi < 30) pace = 0.75;
  if (goal === 'gain' && pace > 0.5) pace = 0.5;
  const delta = goal === 'lose' ? -pace * 1100 : goal === 'gain' ? pace * 1100 : 0;
  let target = tdee + delta;
  const floor = Math.max(p.sex === 'm' ? 1500 : p.sex === 'w' ? 1200 : 1350, bmr);
  let clamped = false;
  if (goal === 'lose' && target < floor) { target = floor; clamped = true; }
  target = Math.round(target / 10) * 10;
  const effPace = goal === 'keep' ? 0 : Math.max(0, Math.abs(tdee - target) * 7 / 7700);
  const refKg = Math.min(kg, 25 * hm * hm);
  const prot = Math.round((goal === 'keep' ? 1.2 : 1.6) * refKg);
  const fat = Math.round(target * 0.3 / 9);
  const carb = Math.max(0, Math.round((target - prot * 4 - fat * 9) / 4));
  const water = p.water || clamp(Math.round(kg * 30 / 250) * 250, 1500, 3000);
  return {kg, age, minor, bmrs, fk, bmr, tdee, tdeeF, ad, adj, bmi, goal, pace, delta, target, floor, clamped, effPace, prot, fat, carb, water};
}
/* Lernender Bedarf
   Energiebilanz: tatsächlicher Verbrauch = Ø gegessen − (Gewichtsänderung pro Tag × 7.700 kcal).
   Nur vollständig erfasste Tage der letzten 4 Wochen (ohne heute), Gewichtstrend per linearer Regression.
   Je mehr Daten, desto stärker ersetzt der gemessene Wert die Formel (max. 90 %). */
const ADAPT = {key: '', map: {}};
const AD_NEED = {days: 10, weighs: 3, span: 10};
function adaptive(p) {
  const ck = S.updatedAt + '|' + today();
  if (ADAPT.key !== ck) { ADAPT.key = ck; ADAPT.map = {}; }
  if (ADAPT.map[p.id]) return ADAPT.map[p.id];
  const end = addDays(today(), -1);
  // Diätbeginn: In den ersten 14 Tagen verliert der Körper v. a. Wasser und Glykogen (1–2 kg).
  // Würde das mitgezählt, wäre der gemessene Verbrauch um mehrere hundert kcal zu hoch → diese Phase auslassen.
  const dietStart = p.goal === 'lose' ? (p.dietStart || p.created || null) : null;
  const settle = dietStart ? addDays(dietStart, 14) : null;
  let start = addDays(end, -27);
  if (settle && settle > start) start = settle;
  const days = Math.max(0, dBetween(start, end) + 1);
  const D = S.days[p.id] || {};
  const kgNow = kgOf(p);
  const bm = bmrAll(p, kgNow); const fk = bm[p.formula] ? p.formula : 'mifflin';
  const formula = bm[fk] * p.pal;
  let n = 0, sumK = 0, sumCr = 0, skipped = 0;
  for (let i = 0; i < days; i++) {
    const d = addDays(start, i), day = D[d];
    if (!day || !day.e || !day.e.length) continue;
    const k = totals(day.e).k;
    if (day.x || k < Math.max(800, bm[fk] * 0.55)) { skipped++; continue; }
    n++; sumK += k; sumCr += sportCredit(p, day);
  }
  const wFrom = settle && settle > addDays(start, -3) ? settle : addDays(start, -3);
  const ws = weightsOf(p.id).filter(x => x.d >= wFrom && x.d <= today());
  const span = ws.length > 1 ? dBetween(ws[0].d, ws[ws.length - 1].d) : 0;
  const r = {ok: false, n, skipped, weighs: ws.length, span, formula, settle: settle && settle > today() ? settle : null, need: {days: Math.max(0, AD_NEED.days - n), weighs: Math.max(0, AD_NEED.weighs - ws.length), span: Math.max(0, AD_NEED.span - span)}};
  if (n >= AD_NEED.days && ws.length >= AD_NEED.weighs && span >= AD_NEED.span) {
    const xs = ws.map(x => dBetween(ws[0].d, x.d)), ys = ws.map(x => x.kg);
    const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
    let sxy = 0, sxx = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
    const slope = sxx ? sxy / sxx : 0; // kg pro Tag
    const avgK = sumK / n, avgCr = sumCr / n;
    const measured = avgK - slope * 7700 - avgCr; // Verbrauch ohne gutgeschriebenen Sport
    const w = Math.min(0.9, clamp((n - 7) / 14, 0, 1) * clamp((span - 7) / 14, 0, 1) * clamp((ws.length - 2) / 6, 0, 1) * 0.9 + 0.1);
    Object.assign(r, {slope, avgK, avgCr, measured, w});
    if (measured < formula * 0.65 || measured > formula * 1.35) { r.implausible = true; }
    else { r.ok = true; r.adj = Math.round(w * (measured - formula) / 10) * 10; r.used = formula + r.adj; }
  }
  ADAPT.map[p.id] = r;
  return r;
}
function getDay(pid, date) {
  const D = S.days[pid] || (S.days[pid] = {});
  return D[date] || (D[date] = {e: [], w: 0, a: []});
}
const peekDay = (pid, date) => (S.days[pid] && S.days[pid][date]) || {e: [], w: 0, a: []};
function totals(es) {
  const t = {k: 0, p: 0, c: 0, f: 0, fb: 0, su: 0, fbK: 0, suK: 0};
  for (const e of es) {
    t.k += e.k || 0; t.p += e.p || 0; t.c += e.c || 0; t.f += e.f || 0;
    if (e.fb != null) { t.fb += e.fb; t.fbK += e.k || 0; }
    if (e.su != null) { t.su += e.su; t.suK += e.k || 0; }
  }
  return t;
}
const known = v => v != null && v !== '' && Number.isFinite(+v);
function mkEntry(food, g, m) {
  const x = g / 100;
  const e = {id: newId(), m, n: food.n, g: r1(g), u: food.u || 'g', pn: food.pn || '', pg: food.pg || 0,
    per: {k: food.k, p: food.p, c: food.c, f: food.f}, fid: food.id || null,
    k: Math.round(food.k * x), p: r1(food.p * x), c: r1(food.c * x), f: r1(food.f * x)};
  if (known(food.fb)) { e.per.fb = +food.fb; e.fb = r1(food.fb * x); }
  if (known(food.su)) { e.per.su = +food.su; e.su = r1(food.su * x); }
  return e;
}
function amountLabel(e) {
  if (e.g == null) return '';
  const u = e.u || 'g';
  if (e.pg && e.pn) { const q = e.g / e.pg; if (Math.abs(q - Math.round(q * 4) / 4) < 0.01 && q <= 10 && q !== 1) return nf(Math.round(q * 4) / 4, q % 1 ? 2 : 0).replace(/,50$/, ',5').replace(/,00$/, '') + ' × ' + e.pn.replace(/^1 /, ''); if (Math.abs(q - 1) < 0.01) return e.pn; }
  return nf1(e.g) + ' ' + u;
}
const sportCredit = (p, day) => Math.round(day.a.reduce((s, a) => s + (a.k || 0), 0) * (p.credit ?? 0.5));
function streak(pid) {
  let d = today(), n = 0;
  if (!peekDay(pid, d).e.length) d = addDays(d, -1);
  while (peekDay(pid, d).e.length) { n++; d = addDays(d, -1); if (n > 3650) break; }
  return n;
}
/* Synonyme: regionale Begriffe und Oberbegriffe (Schlüssel und Werte in norm()-Schreibweise) */
const SYN = (() => {
  const m = {};
  const add = (keys, vals) => keys.split(' ').forEach(k => { m[k] = [...new Set([...(m[k] || []), ...vals.split(' ')])]; });
  add('semmel semmeln schrippe schrippen weck wecken weckle rundstueck', 'broetchen');
  add('paradeiser', 'tomate');
  add('erdapfel erdaepfel grumbeere', 'kartoffel');
  add('topfen', 'quark');
  add('obers schlagobers rahm', 'sahne rahm');
  add('karfiol', 'blumenkohl');
  add('marille marillen', 'aprikose');
  add('ribisel', 'johannisbeer');
  add('kohlsprossen', 'rosenkohl');
  add('fisolen', 'bohnen');
  add('rotkraut blaukraut', 'rotkohl');
  add('weisskraut', 'weisskohl');
  add('mohrruebe mohrrueben gelbe', 'moehre');
  add('rueben', 'moehre ruebe');
  add('apfelsine apfelsinen', 'orange');
  add('aepfel', 'apfel');
  add('eier', 'eier spiegelei ruehrei omelett'); m.eier.push('ei (');
  add('blaubeere blaubeeren', 'heidelbeer blaubeer');
  add('bulette buletten fleischpflanzerl fleischlaberl fleischkuechle', 'frikadelle');
  add('fleischkaese', 'leberkaese');
  add('eierkuchen palatschinke palatschinken', 'pfannkuchen crepe');
  add('fritten', 'pommes');
  add('chicken', 'haehnchen chicken');
  add('haehnchen', 'chicken huhn huehner gefluegel');
  add('huhn hendl haendl', 'haehnchen huehner huhn');
  add('truthahn', 'pute');
  add('pasta', 'nudeln spaghetti penne tortellini lasagne ravioli cannelloni gnocchi');
  add('nudeln', 'pasta spaghetti spaetzle tortellini ravioli');
  add('hackfleisch', 'hack tatar frikadelle');
  add('wurst wuerstchen', 'wurst wuerstchen');
  add('yoghurt jogurt', 'joghurt');
  add('mineralwasser sprudel sprudelwasser', 'wasser');
  add('kaffee', 'kaffee espresso cappuccino latte milchkaffee flat');
  add('saft', 'saft schorle');
  add('schoki schokolade', 'schokolade schoko');
  add('kuchen', 'kuchen torte strudel muffin brownie');
  add('keks kekse', 'keks biskuit plaetzchen');
  add('plaetzchen', 'plaetzchen keks kipferl zimtstern spritzgebaeck');
  add('muesli', 'muesli granola flocken');
  add('haferbrei', 'porridge');
  add('bier', 'bier pils helles koelsch altbier radler weizen');
  add('sekt', 'sekt prosecco');
  add('schnaps wodka korn rum gin whisky likoer', 'schnaps likoer');
  add('doener', 'doener duerum gyros');
  add('fisch', 'fisch lachs seelachs kabeljau dorsch thunfisch forelle hering makrele zander rotbarsch pangasius matjes sardinen');
  add('suppe', 'suppe eintopf bruehe');
  add('eintopf', 'eintopf suppe');
  add('sauce', 'sosse sauce');
  add('nuesse', 'nuss nuesse mandel cashew pistazie erdnuss');
  add('kloss kloesse', 'knoedel');
  add('pilz pilze champignon champignons', 'champignon pilz pfifferling seitling');
  return m;
})();
const alts = t => {
  const a = [t, ...(SYN[t] || [])];
  if (t.length >= 4) for (const k in SYN) if (k !== t && k.startsWith(t)) a.push(...SYN[k]);
  // einfache Mehrzahl: Rouladen → Roulade, Tomaten → Tomate, Kartoffeln → Kartoffel
  if (t.length >= 5) for (const suf of ['en', 'n', 'e', 's']) if (t.endsWith(suf)) a.push(t.slice(0, -suf.length));
  return a;
};
function searchFoods(q) {
  const toks = norm(q).split(/[\s,]+/).filter(Boolean);
  if (!toks.length) return [];
  const tAlts = toks.map(alts);
  const own = S.foods.map(f => ({...f, own: true, _s: norm(f.n), _c: f.rec ? 'eigene rezept' : 'eigene'}));
  const out = [];
  for (const f of own.concat(FOODS)) {
    const hay = f._s + ' ' + f._c;
    if (!tAlts.every(as => as.some(a => hay.includes(a)))) continue;
    const t0 = tAlts[0].find(a => f._s.includes(a)) || toks[0];
    let sc = f._s.startsWith(t0) ? 0 : (' ' + f._s).includes(' ' + t0) || f._s.includes('/ ' + t0) || f._s.includes('(' + t0) ? 1 : f._s.includes(t0) ? 2 : 3;
    if (!(toks[0].startsWith(t0) || t0.startsWith(toks[0]))) sc += 0.3; // Treffer über Synonym leicht nach hinten (Mehrzahl nicht)
    if ((f._s + ' ').startsWith(toks[0] + ' ')) sc -= 0.4; // ganzes Wort genau wie eingetippt (z. B. „Kartoffeln (gekocht)“) zuerst
    if (f.own) sc -= 0.5;
    out.push([sc, f._s.length, f]);
  }
  return out.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 40).map(x => x[2]);
}
function recentFoods(pid) {
  const map = new Map();
  const D = S.days[pid] || {};
  const dates = Object.keys(D).sort().reverse().slice(0, 45);
  dates.forEach((d, i) => {
    for (const e of D[d].e) {
      if (!e.per || e.g == null) continue;
      const key = norm(e.n);
      const cur = map.get(key);
      if (cur) cur.cnt++;
      else map.set(key, {cnt: 1, rank: i, e});
    }
  });
  return [...map.values()].sort((a, b) => b.cnt - a.cnt || a.rank - b.rank).slice(0, 40)
    .map(({e}) => ({id: 'e:' + e.id, n: e.n, k: e.per.k, p: e.per.p, c: e.per.c, f: e.per.f, fb: e.per.fb, su: e.per.su, pn: e.pn, pg: e.pg, u: e.u || 'g', lastG: e.g}));
}
function findFood(fid) {
  if (!fid) return null;
  if (FOOD_BY[fid]) return FOOD_BY[fid];
  const own = S.foods.find(f => f.id === fid); if (own) return {...own, own: true};
  if (UI.tmp[fid]) return UI.tmp[fid];
  return null;
}

/* ================= Open Food Facts (Produktdatenbank) =================
   Daten: Open Food Facts, Lizenz ODbL – https://world.openfoodfacts.org */
const OFF_FIELDS = 'code,product_name,product_name_de,generic_name_de,brands,quantity,nutriments,serving_size,serving_quantity,product_quantity';
const OFF = {cache: {}, timer: 0, ctl: null};
const isEAN = s => /^\d{8,14}$/.test(String(s).trim());
const offOK = () => !window.claude;
function offToFood(p) {
  if (!p) return null;
  const nu = p.nutriments || {};
  const val = k => { const v = num(nu[k]); return Number.isFinite(v) && v >= 0 ? v : NaN; };
  let k = val('energy-kcal_100g');
  if (!Number.isFinite(k)) { const kj = val('energy-kj_100g'); const e = val('energy_100g'); k = Number.isFinite(kj) ? kj / 4.184 : Number.isFinite(e) ? e / 4.184 : NaN; }
  if (!Number.isFinite(k) || k > 950) return null;
  // Plausibilität: kcal müssen grob zu Eiweiß/Kohlenhydraten/Fett passen (Tippfehler in der Datenbank aussortieren)
  const mp = val('proteins_100g'), mc = val('carbohydrates_100g'), mf = val('fat_100g');
  if ([mp, mc, mf].every(Number.isFinite)) {
    if (mp + mc + mf > 105) return null;
    const calc = 4 * mp + 4 * mc + 9 * mf;
    if (calc > 20 && (k > calc * 1.5 + 40 || k < calc * 0.6 - 40)) return null;
  }
  const pick = v => typeof v === 'string' ? v : v && typeof v === 'object' ? (v.de || v.main || Object.values(v)[0] || '') : '';
  let name = (pick(p.product_name_de) || pick(p.product_name) || pick(p.generic_name_de) || '').replace(/\s+/g, ' ').trim();
  let brand = Array.isArray(p.brands) ? p.brands[0] : String(p.brands || '').split(',')[0];
  brand = String(brand || '').replace(/^[a-z]{2}:/, '').trim();
  if (!name) name = brand ? brand + ' Produkt' : 'Produkt ' + p.code;
  const n = (brand && !norm(name).includes(norm(brand)) ? name + ' · ' + brand : name).slice(0, 70);
  const liquid = /\d\s*(ml|cl|l)\b/i.test(String(p.quantity || '')) || /\d\s*(ml|cl)\b/i.test(String(p.serving_size || ''));
  const sq = num(p.serving_quantity), pq = num(p.product_quantity);
  let pn = '', pg = 0;
  if (sq > 0 && sq <= 2000) { pn = '1 Portion'; pg = r1(sq); }
  else if (pq > 0 && pq <= 500) { pn = '1 Packung'; pg = r1(pq); }
  const z = x => Number.isFinite(val(x)) ? r1(val(x)) : 0;
  const f = {id: 'o' + p.code, ean: String(p.code), src: 'off', off: true, n, k: Math.round(k), p: z('proteins_100g'), c: z('carbohydrates_100g'), f: z('fat_100g'), pn, pg, u: liquid ? 'ml' : 'g', cat: 'Produkte'};
  const fbv = val('fiber_100g'), suv = val('sugars_100g');
  if (Number.isFinite(fbv) && fbv <= 100) f.fb = r1(fbv);
  if (Number.isFinite(suv) && suv <= 100) f.su = r1(suv);
  f._s = norm(n); f._c = 'produkte';
  return f;
}
async function offFetch(url, signal) {
  const r = await fetch(url, {signal, headers: {Accept: 'application/json'}});
  if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; }
  return r.json();
}
async function offProduct(code, signal) {
  let d;
  try { d = await offFetch('https://world.openfoodfacts.org/api/v2/product/' + encodeURIComponent(code) + '.json?lc=de&fields=' + OFF_FIELDS, signal); }
  catch (e) { if (e && e.status === 404) return {found: false}; throw e; }
  if (!d || d.status === 0 || !d.product) return {found: false};
  const p = {...d.product, code: d.product.code || code};
  return {found: true, food: offToFood(p), raw: p};
}
async function offSearch(q, signal) {
  const uniq = arr => { const seen = new Set(); return arr.filter(f => { if (!f) return false; const k = norm(f.n) + '|' + f.k; if (seen.has(k)) return false; seen.add(k); return true; }); };
  // 1. Klassische Suche (deutsche Produkte, nach Beliebtheit) – ist manchmal überlastet
  try {
    const u = 'https://de.openfoodfacts.org/cgi/search.pl?' + new URLSearchParams({search_terms: q, search_simple: 1, action: 'process', json: 1, page_size: 30, sort_by: 'unique_scans_n', tagtype_0: 'countries', tag_contains_0: 'contains', tag_0: 'germany', lc: 'de', fields: OFF_FIELDS});
    const tctl = new AbortController(); const to = setTimeout(() => tctl.abort(), 5000);
    const fwd = () => tctl.abort(); if (signal) signal.addEventListener('abort', fwd);
    let d; try { d = await offFetch(u, tctl.signal); } finally { clearTimeout(to); if (signal) signal.removeEventListener('abort', fwd); }
    const out = uniq((d.products || []).map(offToFood));
    if (out.length) return out.slice(0, 25);
  } catch (e) { if (signal && signal.aborted) throw e; }
  // 2. Schnelle Suche (deutsche Produkte); fehlende Nährwerte über die Produkt-Schnittstelle nachladen
  const terms = q.replace(/["\\:()[\]{}^~*?!+\-]/g, ' ').trim();
  const u2 = 'https://search.openfoodfacts.org/search?' + new URLSearchParams({q: terms + ' countries:"en:germany"', page_size: 14, langs: 'de', fields: OFF_FIELDS});
  const d2 = await offFetch(u2, signal);
  const hits = d2.hits || [];
  const full = new Array(hits.length).fill(null);
  let next = 0;
  const worker = async () => {
    while (next < hits.length) {
      const i = next++; const h = hits[i];
      if (h.nutriments && h.nutriments['energy-kcal_100g'] != null) { full[i] = offToFood(h); continue; }
      try { full[i] = (await offProduct(h.code, signal)).food; }
      catch (e) { if (signal && signal.aborted) throw e; try { await sleep(400); full[i] = (await offProduct(h.code, signal)).food; } catch (e2) { if (signal && signal.aborted) throw e2; } }
    }
  };
  await Promise.all([worker(), worker(), worker(), worker()]);
  return uniq(full).slice(0, 25);
}
function keepFood(food) {
  // Produkte aus Open Food Facts beim ersten Eintragen lokal speichern → offline wieder auffindbar
  if (!food || food.src !== 'off' || !food.ean) return;
  if (S.foods.some(x => x.ean === food.ean)) return;
  const {id, ean, src, n, k, p, c, f, u, pn, pg, fb, su} = food;
  S.foods.unshift({id, ean, src, n, k, p, c, f, u, pn, pg, ...(known(fb) ? {fb} : {}), ...(known(su) ? {su} : {})});
}

/* ================= UI-Zustand ================= */
const UI = {view: 'heute', date: today(), range: 90, booted: false, sample: null, img: null, dl: null, tmp: {}, add: null, fd: null, ai: null, histAll: false, navy: false};
const VIEWS = ['heute', 'verlauf', 'bedarf', 'profil'];
const app = $('#app');

function render() {
  if (!UI.booted) { app.innerHTML = '<div class="loading">Lade deine Daten …</div>'; return; }
  const p = act();
  $('#tabs').hidden = !p; $('#who').hidden = !p;
  document.body.classList.toggle('noapp', !p);
  renderStat();
  if (!p) { app.innerHTML = vOnboard(); return; }
  $('#who').innerHTML = `<span class="av">${esc((p.name || '?').trim().charAt(0).toUpperCase())}</span><span>${esc(p.name)}</span>`;
  $('#who').setAttribute('aria-label', 'Person wechseln, aktiv: ' + p.name);
  for (const b of $$('#tabs button')) b.setAttribute('aria-current', b.dataset.v === UI.view ? 'page' : 'false');
  if (UI.view === 'heute') app.innerHTML = vHeute(p);
  else if (UI.view === 'verlauf') { app.innerHTML = vVerlauf(p); mountChart(); }
  else if (UI.view === 'bedarf') app.innerHTML = vBedarf(p);
  else { app.innerHTML = vProfil(p); fillStoreInfo(); }
}
function renderStat() {
  const el = $('#stat'); if (!el) return;
  const m = {
    local: [ICON.device, 'Gerät', 'Daten liegen in diesem Browser'],
    cloud: [ICON.cloud, 'Gesichert', 'Mit deinem Claude-Konto synchronisiert'],
    saving: [ICON.cloud, 'Speichert …', 'Speichert in deinem Claude-Konto'],
    error: [ICON.warn, 'Offline', 'Cloud gerade nicht erreichbar – Daten liegen im Browser'],
    full: [ICON.warn, 'Speicher voll', 'Cloud-Speicher voll'],
    readonly: [ICON.device, 'Gerät', 'Keine Schreibrechte in der Cloud – Daten liegen im Browser'],
    nostore: [ICON.warn, 'Nicht gespeichert', 'Dieser Browser erlaubt kein Speichern']
  }[cloud.state === 'local' && !localOK ? 'nostore' : cloud.state] || [ICON.device, 'Gerät', ''];
  el.innerHTML = m[0] + '<span>' + m[1] + '</span>';
  el.title = m[2]; el.setAttribute('aria-label', 'Speicherstatus: ' + m[2]);
  el.hidden = !act();
}

/* ---------- Onboarding & Profilformular ---------- */
function profileForm(p = {}, id = 'pform') {
  const y = new Date().getFullYear();
  const sex = p.sex || 'w';
  return `<form id="${id}" class="stack" style="padding:0" novalidate>
    <label class="f">Name<input name="name" type="text" autocomplete="given-name" required maxlength="30" value="${esc(p.name || '')}" placeholder="z. B. Mama"></label>
    <div class="f" style="display:grid;gap:5px;font-size:14px;font-weight:650;color:var(--mute)">Geschlecht (für die Formeln)
      <div class="seg" data-seg="sex">${[['w','weiblich'],['m','männlich'],['d','divers']].map(([v, t]) => `<button type="button" data-act="seg" data-v="${v}" aria-pressed="${sex === v}">${t}</button>`).join('')}</div>
      <input type="hidden" name="sex" value="${esc(sex)}">
    </div>
    <div class="grid3">
      <label class="f">Geburtsjahr<input name="by" type="number" inputmode="numeric" min="1920" max="${y - 5}" value="${esc(p.by || '')}" placeholder="${y - 40}"></label>
      <label class="f">Größe (cm)<input name="height" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(p.height))}" placeholder="170"></label>
      <label class="f">Gewicht (kg)<input name="kg" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(p.kg))}" placeholder="75"></label>
    </div>
    <label class="f">Aktivität im Alltag<select name="pal">${PALS.map(([v, t, d]) => `<option value="${v}" ${(p.pal || 1.4) === v ? 'selected' : ''}>${t} – ${d}</option>`).join('')}</select></label>
    <div class="grid2">
      <label class="f">Ziel<select name="goal"><option value="lose">Abnehmen</option><option value="keep">Gewicht halten</option><option value="gain">Zunehmen</option></select></label>
      <label class="f">Zielgewicht (kg)<input name="targetKg" type="text" inputmode="decimal" autocomplete="off" placeholder="optional"></label>
    </div>
    <p class="err" id="${id}-err" role="alert"></p>
    <button class="btn pri full" type="submit">${p.id ? 'Speichern' : 'Los geht’s'}</button>
  </form>`;
}
function vOnboard() {
  return `<section class="band sub"><div class="wrap welcome">
      <h1>Kalorien zählen ohne Abo.</h1>
      <p>Lege dein Profil an – Lightly berechnet deinen Tagesbedarf mit mehreren Formeln und zählt mit, was du isst. Jede Person in der Familie bekommt ein eigenes Profil.</p>
    </div></section>
    <div class="wrap stack">
      <div class="card"><h2>Wer fängt an?</h2>${profileForm()}</div>
      <div class="card"><h3>Erst mal reinschauen?</h3><p class="hint">Lädt ein Beispielprofil mit drei Wochen Daten. Du kannst es später unter „Familie“ löschen.</p><button class="btn full" style="margin-top:12px" data-act="demo">Mit Beispieldaten ausprobieren</button></div>
      <p class="hint">Alle Werte sind Schätzungen und ersetzen keine ärztliche Beratung. Bei Vorerkrankungen, in der Schwangerschaft oder Stillzeit bitte vor einer Diät ärztlich beraten lassen.</p>
    </div>`;
}
function readProfileForm(form) {
  const fd = new FormData(form);
  const y = new Date().getFullYear();
  const o = {name: String(fd.get('name') || '').trim(), sex: fd.get('sex'), by: Math.round(num(fd.get('by'))), height: num(fd.get('height')), kg: num(fd.get('kg')), pal: num(fd.get('pal')), goal: fd.get('goal'), targetKg: num(fd.get('targetKg'))};
  if (!o.name) return [null, 'Bitte einen Namen eingeben.'];
  if (!(o.by >= 1920 && o.by <= y - 5)) return [null, 'Bitte ein gültiges Geburtsjahr eingeben.'];
  if (!(o.height >= 100 && o.height <= 230)) return [null, 'Bitte die Größe in cm eingeben (100–230).'];
  if (!(o.kg >= 30 && o.kg <= 300)) return [null, 'Bitte das Gewicht in kg eingeben (30–300).'];
  if (!(o.targetKg >= 30 && o.targetKg <= 300)) o.targetKg = null;
  return [o, ''];
}
function createProfile(o) {
  const id = newId();
  const p = {id, name: o.name, sex: o.sex, by: o.by, height: o.height, pal: o.pal || 1.4, goal: o.goal || 'lose', pace: 0.5,
    targetKg: o.targetKg, formula: 'mifflin', bf: null, water: null, credit: 0.5, glass: 250, kg0: o.kg, created: today()};
  if (y18(p) && p.goal !== 'keep') p.goal = 'keep';
  S.profiles.push(p); S.weights[id] = [{d: today(), kg: r1(o.kg)}]; S.active = id;
  return p;
}
const y18 = p => ageOf(p) < 18;

/* ---------- Heute ---------- */
function vHeute(p) {
  const date = UI.date, isToday = date === today();
  const day = peekDay(p.id, date);
  const pl = planFor(p, date);
  const t = totals(day.e);
  const credit = sportCredit(p, day);
  const budget = pl.target + credit;
  const rest = Math.round(budget - t.k);
  const over = rest < 0;
  const C = 2 * Math.PI * 86;
  const frac = budget > 0 ? clamp(t.k / budget, 0, 1) : 0;
  const d = pISO(date);
  const dl = isToday ? 'Heute' : date === addDays(today(), -1) ? 'Gestern' : WD[d.getDay()] + ', ' + dLabel(date);
  const mrow = (n, v, goal, col) => `<div class="mrow" style="--c0:var(${col})"><div class="mrow-t"><span class="dot"></span>${n}</div><div class="mrow-v num">${nf(v)} <small>/ ${nf(goal)} g</small></div><div class="bar" role="img" aria-label="${n}: ${nf(v)} von ${nf(goal)} Gramm"><i style="width:${goal ? clamp(v / goal * 100, 0, 100) : 0}%"></i></div></div>`;
  const meals = MEALS.map(m => {
    const es = day.e.filter(e => e.m === m.k);
    const mk = Math.round(totals(es).k);
    return `<article class="meal">
      <header><h3>${m.n}</h3><span class="num" style="font-size:17px">${mk ? nf(mk) + ' kcal' : ''}</span><button class="ibtn" data-act="mealmenu" data-m="${m.k}" aria-label="Optionen für ${m.n}">${ICON.more}</button></header>
      ${es.length ? `<ul>${es.map(e => `<li><button class="entry" data-act="editentry" data-id="${esc(e.id)}"><span class="e-n">${esc(e.n)}</span><span class="e-a">${esc(amountLabel(e))}</span><span class="e-k num">${nf(e.k)}</span></button></li>`).join('')}</ul>` : ''}
      <button class="add" data-act="add" data-m="${m.k}">${ICON.plus}Hinzufügen</button>
    </article>`;
  }).join('');
  const glass = p.glass || 250, nG = Math.max(1, Math.ceil(pl.water / glass)), w = day.w || 0;
  const glasses = Array.from({length: Math.max(nG, w)}, (_, i) => `<button class="gl ${i < w ? 'on' : ''}" data-act="glass" data-i="${i}" aria-label="Glas ${i + 1}${i < w ? ', getrunken' : ''}">${ICON.glass}</button>`).join('');
  const sport = day.a.map(a => `<li><div class="grow"><b>${esc(a.n)}</b><span>${a.min ? nf(a.min) + ' Min · ' : ''}${nf(a.k)} kcal verbrannt</span></div><button class="ibtn" data-act="delact" data-id="${esc(a.id)}" aria-label="${esc(a.n)} löschen">${ICON.trash}</button></li>`).join('');
  const notes = [];
  if (pl.minor && p.goal !== 'keep') notes.push('Unter 18 rechnet Lightly mit „Gewicht halten“.');
  if (!day.e.length && isToday) notes.push('Tipp: Trag Mahlzeiten direkt nach dem Essen ein – dann vergisst du nichts.');
  return `<section class="band"><div class="wrap hero">
      <div class="datenav">
        <button class="ibtn" data-act="day" data-n="-1" aria-label="Vorheriger Tag">${ICON.l}</button>
        <button class="datebtn" data-act="today" aria-label="Zu heute springen">${esc(dl)}</button>
        <button class="ibtn" data-act="day" data-n="1" aria-label="Nächster Tag" ${isToday ? 'disabled' : ''}>${ICON.r}</button>
      </div>
      <div class="dial ${over ? 'over' : ''}" role="img" aria-label="${over ? nf(-rest) + ' kcal über dem Ziel' : nf(rest) + ' kcal übrig'}">
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="trk" cx="100" cy="100" r="86" fill="none" stroke-width="15"/><circle class="prg" cx="100" cy="100" r="86" fill="none" stroke-width="15" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - (over ? 1 : frac))}" ${frac === 0 && !over ? 'stroke-opacity="0"' : ''}/></svg>
        <div class="dial-c"><span class="dial-k num">${nf(Math.abs(rest))}</span><span class="dial-u">${over ? 'kcal über Ziel' : 'kcal übrig'}</span></div>
      </div>
      <div class="trio">
        <div><b class="num">${nf(pl.target)}</b><span>Tagesziel</span></div>
        <div><b class="num">${nf(Math.round(t.k))}</b><span>gegessen</span></div>
        <div><b class="num">${credit ? '+' + nf(credit) : '0'}</b><span>Sport</span></div>
      </div>
      ${isToday ? weekNote(p) : ''}
    </div></section>
    <div class="wrap wide stack hgrid">
      <div class="label">
        <div class="label-h"><h2>Nährwerte</h2><span>gegessen / Richtwert</span></div>
        ${mrow('Eiweiß', t.p, pl.prot, '--p')}${mrow('Kohlenhydrate', t.c, pl.carb, '--c')}${mrow('Fett', t.f, pl.fat, '--f')}
        ${extraRows(t, pl)}
      </div>
      <div class="mcol">${weighPrompt(p, isToday)}${isToday && backupDue() ? `<p class="note" style="margin:0"><b>Sicherung fällig:</b> Deine Daten liegen nur auf diesem Handy. <button class="back" data-act="export" style="min-height:32px">Jetzt sichern</button></p>` : ''}${notes.map(n => `<p class="hint" style="margin:0">${esc(n)}</p>`).join('')}${meals}
        ${day.e.length && p.adaptive !== false ? `<p class="hint" style="margin:0;text-align:center">${day.x ? 'Dieser Tag zählt nicht für den lernenden Bedarf.' : 'Etwas vergessen einzutragen?'} <button class="back" data-act="dayx" style="min-height:32px">${day.x ? 'Wieder mitzählen' : 'Tag nicht mitzählen'}</button></p>` : ''}</div>
      <section class="card wcard" aria-labelledby="wasser-h">
        <div class="ch"><h2 id="wasser-h">Wasser</h2><span class="num" style="font-size:17px">${lit(w * glass)} / ${lit(pl.water)} l</span>
          <button class="ibtn" data-act="water" data-n="-1" aria-label="Ein Glas weniger" ${w ? '' : 'disabled'}>${ICON.minus}</button>
          <button class="ibtn" data-act="water" data-n="1" aria-label="Ein Glas mehr">${ICON.plus}</button></div>
        <div class="glasses">${glasses}</div>
        <p class="hint">1 Glas = ${nf(glass)} ml. Tippe auf ein Glas, um es zu füllen.</p>
      </section>
      <section class="card scard" aria-labelledby="sport-h">
        <div class="ch"><h2 id="sport-h">Bewegung</h2>${day.a.length ? `<span class="small mute">${Math.round((p.credit ?? 0.5) * 100)} % gutgeschrieben</span>` : ''}</div>
        ${sport ? `<ul class="list">${sport}</ul>` : '<p class="hint">Sport und Bewegung eintragen – ein Teil der verbrannten Kalorien wird deinem Tagesziel gutgeschrieben.</p>'}
        <button class="add" data-act="addact">${ICON.plus}Aktivität eintragen</button>
      </section>
    </div>`;
}

/* Wochenkonto (Mo–So): Plan minus gegessen für die bereits vergangenen, eingetragenen Tage dieser Woche.
   Nicht eingetragene Tage zählen neutral (sonst sähe ein vergessener Tag wie ein riesiges Defizit aus). */
function weekBalance(p) {
  const t = today(), d0 = pISO(t), dow = (d0.getDay() + 6) % 7; // Mo = 0
  const monday = addDays(t, -dow);
  let bal = 0, days = 0;
  for (let i = 0; i < dow; i++) {
    const d = addDays(monday, i);
    if (p.created && d < p.created) continue;
    const day = peekDay(p.id, d); if (!day.e.length || day.x) continue;
    const pd = planFor(p, d), k = totals(day.e).k;
    if (k < Math.max(800, pd.bmr * 0.55)) continue; // offensichtlich unvollständig eingetragen
    bal += pd.target + sportCredit(p, day) - k; days++;
  }
  const left = 7 - dow; // heute bis Sonntag
  const pl = planFor(p, t);
  return {bal: Math.round(bal), days, left, per: Math.round(bal / left / 10) * 10, floor: pl.floor, target: pl.target};
}
function weekNote(p) {
  const w = weekBalance(p); if (!w.days) return '';
  const a = Math.abs(w.bal);
  if (a < 50) return `<p class="wkn">Woche: genau im Plan</p>`;
  if (w.bal > 0) return `<p class="wkn">Woche: <b class="num">${nf(a)} kcal</b> Puffer${w.left > 1 ? ' für die restlichen ' + w.left + ' Tage' : ''}</p>`;
  const per = Math.abs(w.per);
  const tooLow = w.target - per < w.floor;
  return `<p class="wkn">Woche: <b class="num">${nf(a)} kcal</b> über Plan${w.left > 1 && per ? ` – ${tooLow ? 'kein Stress, einfach im Plan bleiben' : 'verteilt je ' + nf(per) + ' kcal weniger bis Sonntag'}` : ''}</p>`;
}
/* Ballaststoffe (Richtwert 30 g, DGE) und Zucker (Orientierung: max. 10 % der Kalorien) – nur wo bekannt */
function extraRows(t, pl) {
  if (!t.fbK && !t.suK) return '';
  const sugMax = Math.round(pl.target * 0.1 / 4);
  const row = (n, v, goal, col, sub) => `<div class="mrow" style="--c0:${col}"><div class="mrow-t"><span class="dot"></span>${n}</div><div class="mrow-v num">${nf(v)} <small>/ ${sub}${nf(goal)} g</small></div><div class="bar"><i style="width:${clamp(v / goal * 100, 0, 100)}%"></i></div></div>`;
  const cov = Math.round(Math.min(t.fbK || t.suK, t.k) / Math.max(t.k, 1) * 100);
  return (t.fbK ? row('Ballaststoffe', t.fb, 30, '#9a6b3f', '') : '') + (t.suK ? row('Zucker', t.su, sugMax, '#d9467a', 'max. ') : '')
    + (cov < 98 ? `<div class="mrow-s" style="padding-top:6px">Nur bekannt für ${nf(cov)} % der heutigen Kalorien (gescannte Produkte, eigene Angaben).</div>` : '');
}
function weighPrompt(p, isToday) {
  if (!isToday) return '';
  const ws = weightsOf(p.id); const last = ws[ws.length - 1];
  if (last && dBetween(last.d, today()) < 2) return '';
  const ago = last ? dBetween(last.d, today()) : null;
  return `<form class="card" id="wq" novalidate style="padding:12px 14px">
    <div class="ch"><h3>Heute schon gewogen?</h3><span class="small mute">${last ? 'zuletzt ' + nf(last.kg, 1) + ' kg · vor ' + ago + ' Tagen' : ''}</span></div>
    <div class="srch" style="margin-top:8px"><input name="kg" type="text" inputmode="decimal" autocomplete="off" placeholder="Gewicht in kg" aria-label="Gewicht heute in kg"><button class="btn grn" type="submit">Speichern</button></div>
    <p class="hint" style="margin-top:6px">Am besten morgens nach dem Aufstehen, 2–3× pro Woche – so lernt Lightly deinen echten Bedarf.</p>
  </form>`;
}

/* ---------- Verlauf ---------- */
function vVerlauf(p) {
  const ws = weightsOf(p.id);
  const last = ws[ws.length - 1];
  const first = ws[0];
  const pl = planFor(p);
  const cur = last ? last.kg : p.kg0;
  const diff = first && last ? last.kg - first.kg : 0;
  const tgt = p.targetKg;
  // Trend (lineare Regression, letzte 28 Tage)
  let trendTxt = '';
  const rec = ws.filter(x => x.d >= addDays(today(), -28));
  if (rec.length >= 3 && dBetween(rec[0].d, rec[rec.length - 1].d) >= 7) {
    const xs = rec.map(x => dBetween(rec[0].d, x.d)), ys = rec.map(x => x.kg);
    const mx = xs.reduce((a, b) => a + b) / xs.length, my = ys.reduce((a, b) => a + b) / ys.length;
    let sxy = 0, sxx = 0; xs.forEach((x, i) => { sxy += (x - mx) * (ys[i] - my); sxx += (x - mx) ** 2; });
    const slope = sxx ? sxy / sxx : 0;
    const wk = slope * 7;
    trendTxt = `In den letzten 4 Wochen: <b>${wk > 0 ? '+' : wk < 0 ? '−' : '±'}${nf(Math.abs(wk), 2)} kg pro Woche</b>.`;
    if (tgt && pl.goal === 'lose' && slope < -0.005 && cur > tgt) {
      const daysTo = (cur - tgt) / -slope; const eta = addDays(today(), Math.round(daysTo));
      const e = pISO(eta);
      trendTxt += ` Bei diesem Tempo erreichst du ${nf1(tgt)} kg etwa im <b>${MONL[e.getMonth()]} ${e.getFullYear()}</b>.`;
    } else if (tgt && pl.goal === 'gain' && slope > 0.005 && cur < tgt) {
      const e = pISO(addDays(today(), Math.round((tgt - cur) / slope)));
      trendTxt += ` Bei diesem Tempo erreichst du ${nf1(tgt)} kg etwa im <b>${MONL[e.getMonth()]} ${e.getFullYear()}</b>.`;
    } else if (pl.goal === 'lose' && slope >= -0.005) {
      trendTxt += ' Gerade geht es nicht nach unten – das ist normal. Schau, ob die Einträge vollständig sind, und bleib dran.';
    }
  } else trendTxt = 'Wiege dich 2–3× pro Woche, am besten morgens nach dem Aufstehen. Ab drei Messungen über eine Woche zeigt Lightly dir einen Trend.';
  // Woche
  const days = Array.from({length: 7}, (_, i) => addDays(today(), i - 6));
  const rows = days.map(d => { const dy = peekDay(p.id, d); const t = Math.round(totals(dy.e).k); const b = planFor(p, d).target + sportCredit(p, dy); const pl2 = planFor(p, d); return {d, t, b, has: dy.e.length > 0, tdee: pl2.tdee + sportCredit(p, dy)}; });
  const maxV = Math.max(...rows.map(r => Math.max(r.t, r.b))) * 1.08 || 1;
  const logged = rows.filter(r => r.has);
  const avg = logged.length ? Math.round(logged.reduce((s, r) => s + r.t, 0) / logged.length) : 0;
  const bal = logged.reduce((s, r) => s + (r.tdee - r.t), 0);
  const st = streak(p.id);
  const hist = ws.slice().reverse();
  const shown = UI.histAll ? hist : hist.slice(0, 8);
  return `<section class="band sub"><div class="wrap"><h1>Verlauf</h1><p>Gewicht, Trend und deine letzten sieben Tage.</p></div></section>
  <div class="wrap stack">
    <form class="card" id="wform" novalidate>
      <h2>Wiegen</h2>
      <div class="row" style="margin-top:12px">
        <label class="f">Gewicht (kg)<input name="kg" type="text" inputmode="decimal" autocomplete="off" value="${esc(last ? dv(last.kg) : '')}" required></label>
        <label class="f">Datum<input name="d" type="date" max="${today()}" value="${today()}"></label>
        <label class="f">Bauchumfang (cm)<input name="waist" type="text" inputmode="decimal" autocomplete="off" placeholder="optional"></label>
        <button class="btn pri" type="submit" style="flex:0 0 auto">Speichern</button>
      </div>
      <p class="err" id="wform-err" role="alert"></p>
    </form>
    <div class="tiles">
      <div class="tile"><span>Start</span><b class="num">${first ? nf1(first.kg) : '–'}</b><small>${first ? dLabel(first.d) : ''}</small></div>
      <div class="tile"><span>Aktuell</span><b class="num">${nf1(cur)}</b><small>${last ? dLabel(last.d) : ''}</small></div>
      <div class="tile"><span>Veränderung</span><b class="num">${diff > 0 ? '+' : diff < 0 ? '−' : '±'}${nf1(Math.abs(diff))}</b><small>kg seit Start</small></div>
      <div class="tile"><span>Ziel</span><b class="num">${tgt ? nf1(tgt) : '–'}</b><small>${tgt ? ((p.goal === 'gain' ? cur >= tgt : cur <= tgt + 0.04) ? 'erreicht' : 'noch ' + nf1(Math.abs(cur - tgt)) + ' kg') : 'unter „Bedarf“ festlegen'}</small></div>
    </div>
    <section class="card">
      <div class="ch"><h2>Gewicht</h2>
        <div class="chips rng" role="group" aria-label="Zeitraum">${[[30, '30 T'], [90, '90 T'], [365, '1 J'], [0, 'Alles']].map(([v, t]) => `<button class="chip" data-act="range" data-v="${v}" aria-pressed="${UI.range === v}">${t}</button>`).join('')}</div>
      </div>
      ${ws.length ? `<div class="fig" id="wfig"><svg role="img" aria-label="Gewichtsverlauf"></svg><div class="tip" id="wtip"></div></div>
      <div class="legend"><span><i class="lg-pt"></i>Messung</span><span><i class="lg-tr"></i>Trend (7-Tage-Schnitt)</span>${tgt ? '<span><i class="lg-go"></i>Zielgewicht</span>' : ''}</div>` : '<div class="empty">Noch keine Messung – trag oben dein Gewicht ein.</div>'}
      <p class="hint" style="margin-top:12px">${trendTxt}</p>
    </section>
    <section class="card">
      <div class="ch"><h2>Letzte 7 Tage</h2><span class="small mute">${st ? st + (st === 1 ? ' Tag' : ' Tage') + ' in Folge erfasst' : ''}</span></div>
      <div class="wk">${rows.map(r => { const d = pISO(r.d); const ov = r.has && r.t > r.b; return `<div class="wkr"><span class="d"><b>${WD[d.getDay()]}</b> ${d.getDate()}.</span><div class="wkb" role="img" aria-label="${WD[d.getDay()]}: ${r.has ? nf(r.t) + ' von ' + nf(r.b) + ' kcal' : 'nichts erfasst'}">${r.has ? `<i class="${ov ? 'over' : ''}" style="width:${clamp(r.t / maxV * 100, 0, 100)}%"></i>` : ''}<u style="left:${clamp(r.b / maxV * 100, 0, 100)}%"></u></div><span class="v num">${r.has ? nf(r.t) : '–'}${ov ? `<small>+${nf(r.t - r.b)} über</small>` : ''}</span></div>`; }).join('')}</div>
      <div class="legend"><span><i class="lg-tr"></i>gegessen (kcal)</span><span><i style="width:2px;height:12px;background:var(--ink)"></i>Tagesziel</span></div>
      ${logged.length ? `<div class="grid2" style="margin-top:14px">
        <div class="tile" style="background:var(--bg)"><span>Ø pro erfasstem Tag</span><b class="num">${nf(avg)}</b><small>kcal an ${logged.length} ${logged.length === 1 ? 'Tag' : 'Tagen'}</small></div>
        <div class="tile" style="background:var(--bg)"><span>${bal >= 0 ? 'Rechnerisch eingespart' : 'Rechnerisch zu viel'}</span><b class="num">${nf(Math.abs(bal) / 7700, 2)} kg</b><small>${nf(Math.abs(Math.round(bal)))} kcal ggü. Gesamtumsatz</small></div>
      </div>` : '<p class="hint">Diese Woche ist noch nichts erfasst.</p>'}
    </section>
    ${monthCard(p)}
    <section class="card">
      <h2>Messungen</h2>
      ${hist.length ? `<ul class="list">${shown.map((x, i) => { const prev = hist[hist.indexOf(x) + 1]; const dd = prev ? x.kg - prev.kg : null; return `<li><div class="grow"><b class="num" style="font-size:18px">${nf(x.kg, 1)} kg</b><span>${dLabel(x.d)}${dd != null ? ' · ' + (dd > 0 ? '+' : dd < 0 ? '−' : '±') + nf(Math.abs(dd), 1) + ' kg' : ''}${x.waist ? ' · Bauch ' + nf1(x.waist) + ' cm' : ''}</span></div><button class="ibtn" data-act="delw" data-d="${esc(x.d)}" aria-label="Messung vom ${dLabel(x.d)} löschen">${ICON.trash}</button></li>`; }).join('')}</ul>
      ${hist.length > 8 ? `<button class="btn full" style="margin-top:8px" data-act="histall">${UI.histAll ? 'Weniger anzeigen' : 'Alle ' + hist.length + ' Messungen anzeigen'}</button>` : ''}` : '<p class="hint">Noch keine Messungen.</p>'}
    </section>
  </div>`;
}
/* Monatsübersicht: letzte 6 Monate mit Daten */
function monthStats(p) {
  const D = S.days[p.id] || {}; const ws = weightsOf(p.id);
  const out = []; const t = pISO(today());
  for (let i = 0; i < 6; i++) {
    const d = new Date(t.getFullYear(), t.getMonth() - i, 1);
    const key = d.getFullYear() + '-' + pad(d.getMonth() + 1);
    const days = Object.keys(D).filter(x => x.startsWith(key) && x <= today() && D[x].e && D[x].e.length);
    let k = 0, pr = 0, n = 0, under = 0, logged = days.length;
    for (const x of days) {
      const tt = totals(D[x].e); const pd = planFor(p, x);
      if (tt.k < Math.max(800, pd.bmr * 0.55) || D[x].x) continue; // unvollständige Tage nicht in den Schnitt
      k += tt.k; pr += tt.p; n++; if (tt.k <= pd.target + sportCredit(p, D[x])) under++;
    }
    const mw = ws.filter(w => w.d.startsWith(key));
    const prev = ws.filter(w => w.d < key + '-01').pop();
    const startKg = prev ? prev.kg : mw.length ? mw[0].kg : null;
    const endKg = mw.length ? mw[mw.length - 1].kg : null;
    if (!logged && !mw.length) continue;
    out.push({key, label: MONL[d.getMonth()] + (d.getFullYear() !== t.getFullYear() ? ' ' + d.getFullYear() : ''), logged, n, avgK: n ? Math.round(k / n) : null, avgP: n ? Math.round(pr / n) : null, under, diff: startKg != null && endKg != null && (prev || mw.length > 1) ? r1(endKg - startKg) : null, endKg});
  }
  return out;
}
function monthCard(p) {
  const ms = monthStats(p); if (!ms.length) return '';
  const sgn = v => v > 0 ? '+' : v < 0 ? '−' : '±';
  return `<section class="card"><h2>Monate</h2>
    <table class="ftable mtable" style="margin-top:10px"><thead><tr><th>Monat</th><th>Ø kcal</th><th>Tage</th><th>Gewicht</th></tr></thead><tbody>
    ${ms.map(m => `<tr><td><b>${esc(m.label)}</b>${m.avgP != null ? `<small>Ø ${nf(m.avgP)} g Eiweiß</small>` : ''}</td><td class="num">${m.avgK != null ? nf(m.avgK) : '–'}</td><td class="num">${nf(m.logged)}${m.n ? `<small>${nf(m.under)}× im Ziel</small>` : ''}</td><td class="num">${m.diff != null ? `<span style="color:${m.diff < 0 ? 'var(--brand2)' : m.diff > 0 ? 'var(--accent)' : 'inherit'}">${sgn(m.diff)}${nf1(Math.abs(m.diff))} kg</span>` : '–'}${m.endKg != null ? `<small>${nf1(m.endKg)} kg</small>` : ''}</td></tr>`).join('')}
    </tbody></table>
    <p class="hint">Ø kcal nur aus vollständig eingetragenen Tagen. „Im Ziel“ = Tagesziel inkl. Sport-Gutschrift nicht überschritten. Gewicht: Veränderung zur letzten Messung vor dem Monat.</p>
  </section>`;
}
let ro = null;
function mountChart() {
  const fig = $('#wfig'); if (!fig) return;
  const svg = fig.querySelector('svg');
  if (ro) ro.disconnect();
  ro = new ResizeObserver(() => drawWeight());
  ro.observe(svg);
  drawWeight();
}
function drawWeight() {
  const fig = $('#wfig'); if (!fig) return;
  const svg = fig.querySelector('svg'), tip = $('#wtip');
  const W = svg.clientWidth, H = svg.clientHeight; if (!W || !H) return;
  const p = act(); if (!p) return;
  const all = weightsOf(p.id);
  const trendAll = all.map(x => { const win = all.filter(y => y.d <= x.d && y.d > addDays(x.d, -7)); return win.reduce((s, y) => s + y.kg, 0) / win.length; });
  const from = UI.range ? addDays(today(), -UI.range) : all[0].d;
  const idx = all.map((x, i) => i).filter(i => all[i].d >= from);
  if (!idx.length) { svg.innerHTML = `<text x="${W / 2}" y="${H / 2}" text-anchor="middle" class="axis">Keine Messung in diesem Zeitraum</text>`; return; }
  const pts = idx.map(i => ({d: all[i].d, kg: all[i].kg, tr: trendAll[i]}));
  const narrow = W < 520;
  const L = 40, R = 12, T = 14, B = 26;
  let lo = Math.min(...pts.map(x => Math.min(x.kg, x.tr))), hi = Math.max(...pts.map(x => Math.max(x.kg, x.tr)));
  const tgt = p.targetKg;
  const showT = tgt && tgt >= lo - 4 && tgt <= hi + 4;
  if (showT) { lo = Math.min(lo, tgt); hi = Math.max(hi, tgt); }
  const span = Math.max(hi - lo, 2);
  lo -= span * 0.12; hi += span * 0.12;
  const step = (hi - lo) <= 4 ? 0.5 : (hi - lo) <= 9 ? 1 : (hi - lo) <= 20 ? 2 : 5;
  const x0 = pts[0].d, x1 = pts.length > 1 ? pts[pts.length - 1].d : addDays(x0, 1);
  const spanD = Math.max(1, dBetween(x0, x1));
  const X = d => L + (pts.length === 1 ? (W - L - R) / 2 : dBetween(x0, d) / spanD * (W - L - R));
  const Y = v => T + (hi - v) / (hi - lo) * (H - T - B);
  let g = '';
  for (let v = Math.ceil(lo / step) * step; v <= hi; v += step) {
    const y = Y(v).toFixed(1);
    g += `<line class="grid" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="axis" x="${L - 8}" y="${+y + 4}" text-anchor="end">${nf(v, step < 1 ? 1 : 0)}</text>`;
  }
  const nT = narrow ? 3 : 5;
  if (pts.length > 1) for (let i = 0; i < nT; i++) {
    const d = addDays(x0, Math.round(spanD * i / (nT - 1)));
    const x = X(d); g += `<text class="axis" x="${x.toFixed(1)}" y="${H - 6}" text-anchor="${i === 0 ? 'start' : i === nT - 1 ? 'end' : 'middle'}">${dShort(d)}</text>`;
  } else g += `<text class="axis" x="${X(x0).toFixed(1)}" y="${H - 6}" text-anchor="middle">${dShort(x0)}</text>`;
  if (showT) { const y = Y(tgt).toFixed(1); g += `<line class="goal" x1="${L}" x2="${W - R}" y1="${y}" y2="${y}"/><text class="goaltxt" x="${W - R}" y="${+y - 6}" text-anchor="end">Ziel ${nf1(tgt)} kg</text>`; }
  const path = pts.map((x, i) => (i ? 'L' : 'M') + X(x.d).toFixed(1) + ' ' + Y(x.tr).toFixed(1)).join('');
  g += pts.length > 1 ? `<path class="trend" d="${path}"/>` : '';
  g += pts.map(x => `<circle class="pt" cx="${X(x.d).toFixed(1)}" cy="${Y(x.kg).toFixed(1)}" r="4"/>`).join('');
  g += `<line class="cross" id="cx" y1="${T}" y2="${H - B}" style="display:none"/><circle class="hl" id="chl" r="6" style="display:none"/>`;
  g += `<rect x="${L}" y="0" width="${W - L - R}" height="${H}" fill="transparent" id="hit"/>`;
  svg.innerHTML = g;
  const hit = svg.querySelector('#hit'), cx = svg.querySelector('#cx'), hl = svg.querySelector('#chl');
  const show = ev => {
    const r = svg.getBoundingClientRect(); const mx = (ev.clientX - r.left) / ((r.width / W) || 1);
    let best = pts[0], bd = Infinity; for (const x of pts) { const dd = Math.abs(X(x.d) - mx); if (dd < bd) { bd = dd; best = x; } }
    const px = X(best.d), py = Y(best.kg);
    cx.setAttribute('x1', px); cx.setAttribute('x2', px); cx.style.display = '';
    hl.setAttribute('cx', px); hl.setAttribute('cy', py); hl.style.display = '';
    tip.textContent = dLabel(best.d) + ' · ' + nf(best.kg, 1) + ' kg · Trend ' + nf(best.tr, 1);
    tip.style.display = 'block';
    const tw = tip.offsetWidth;
    tip.style.left = clamp(px, tw / 2, W - tw / 2) + 'px'; tip.style.top = Math.max(py, 40) + 'px';
  };
  const hide = () => { cx.style.display = 'none'; hl.style.display = 'none'; tip.style.display = 'none'; };
  hit.addEventListener('pointermove', show); hit.addEventListener('pointerdown', show); hit.addEventListener('pointerleave', hide);
}

/* ---------- Bedarf ---------- */
function vBedarf(p) {
  const pl = planFor(p);
  const kg = pl.kg;
  const y = new Date().getFullYear();
  const palD = PALS.find(x => x[0] === p.pal) || PALS[1];
  const hm = p.height / 100;
  const lastW = weightsOf(p.id).filter(x => x.waist).pop();
  const whtr = lastW ? lastW.waist / p.height : null;
  const nMin = 18.5 * hm * hm, nMax = 24.9 * hm * hm;
  const rowsF = Object.entries(FORMULAS).map(([k, f]) => {
    const b = pl.bmrs[k]; const dis = b == null;
    return `<tr class="${pl.fk === k ? 'sel' : ''} ${dis ? 'dis' : ''}"><td><label><input type="radio" name="formula" data-f="formula" value="${k}" ${pl.fk === k ? 'checked' : ''} ${dis ? 'disabled' : ''}><span>${f.n}<small>${dis ? 'Körperfettanteil nötig' : f.t}</small></span></label></td><td class="num">${dis ? '–' : nf(Math.round(b))}</td><td class="num">${dis ? '–' : nf(Math.round(b * p.pal))}</td></tr>`;
  }).join('');
  const goal = pl.goal;
  const paces = goal === 'gain' ? [0.25, 0.5] : [0.25, 0.5, 0.75, 1];
  const notes = [];
  if (pl.minor) notes.push(['Unter 18 Jahren', 'Im Wachstum sollte niemand ohne ärztliche Begleitung Kalorien reduzieren. Lightly rechnet deshalb mit „Gewicht halten“ – Mahlzeiten und Wasser lassen sich trotzdem erfassen.']);
  if (pl.clamped) notes.push(['Untergrenze greift', `Damit du nicht unter deinen Grundumsatz (bzw. ${p.sex === 'm' ? '1.500' : p.sex === 'w' ? '1.200' : '1.350'} kcal) fällst, liegt dein Ziel bei ${nf(pl.target)} kcal. Mehr Bewegung im Alltag vergrößert deinen Spielraum.`]);
  if (goal === 'lose' && p.pace > 0.75 && pl.bmi < 30) notes.push(['Tempo begrenzt', 'Mehr als 0,75 kg pro Woche empfiehlt Lightly nur ab einem BMI von 30. Gerechnet wird mit 0,75 kg.']);
  if (p.targetKg && p.targetKg / (hm * hm) < 18.5) notes.push(['Zielgewicht prüfen', `Dein Zielgewicht entspricht einem BMI unter 18,5 (Untergewicht). Für deine Größe beginnt Normalgewicht bei etwa ${nf1(nMin)} kg.`]);
  if (goal === 'lose' && p.targetKg && kg <= p.targetKg) notes.push(['Ziel erreicht', 'Du hast dein Zielgewicht erreicht – stell auf „Halten“ um, damit dein Tagesziel passt.']);
  let eta = '';
  if (p.targetKg && goal !== 'keep' && pl.effPace > 0.02 && ((goal === 'lose' && kg > p.targetKg) || (goal === 'gain' && kg < p.targetKg))) {
    const wks = Math.abs(kg - p.targetKg) / pl.effPace; const e = pISO(addDays(today(), Math.round(wks * 7)));
    eta = `Nach Plan erreichst du ${nf1(p.targetKg)} kg in etwa <b>${nf(Math.round(wks))} Wochen</b> (${MONL[e.getMonth()]} ${e.getFullYear()}).`;
  }
  const macro = (n, g, f, col) => { const kc = g * f; return `<div class="mrow" style="--c0:var(${col})"><div class="mrow-t"><span class="dot"></span>${n}</div><div class="mrow-v num">${nf(g)} g</div><div class="bar"><i style="width:${clamp(kc / pl.target * 100, 0, 100)}%"></i></div><div class="mrow-s">${nf(kc)} kcal · ${nf(Math.round(kc / pl.target * 100))} % der Kalorien</div></div>`; };
  return `<section class="band sub"><div class="wrap"><h1>Dein Bedarf</h1><p>Grundumsatz nach fünf Formeln, Gesamtumsatz und dein persönliches Tagesziel. Änderungen gelten sofort.</p></div></section>
  <div class="wrap stack">
    <section class="res" aria-live="polite">
      <span class="mute small">${esc(p.name)}s Tagesziel</span>
      <div class="big num">${nf(pl.target)} <span style="font-size:.42em">kcal</span></div>
      <div class="eq">
        <span>Grundumsatz (${FORMULAS[pl.fk].n})</span><span class="num">${nf(Math.round(pl.bmr))}</span>
        <span>× Aktivität PAL ${nf(p.pal, 1)} = Gesamtumsatz${pl.adj ? ' (Formel)' : ''}</span><span class="num">${nf(Math.round(pl.tdeeF))}</span>
        ${pl.adj ? `<span>Korrektur aus deinen Daten (lernender Bedarf)</span><span class="num">${pl.adj > 0 ? '+' : '−'} ${nf(Math.abs(pl.adj))}</span>` : ''}
        ${goal !== 'keep' ? `<span>${goal === 'lose' ? 'Defizit' : 'Überschuss'} für ≈ ${nf(pl.effPace, 2)} kg pro Woche</span><span class="num">${goal === 'lose' ? '−' : '+'} ${nf(Math.abs(Math.round(pl.target - pl.tdee)))}</span>` : ''}
        <span class="tot">Tagesziel</span><span class="tot num">${nf(pl.target)} kcal</span>
      </div>
      ${eta ? `<p class="hint" style="margin-top:12px">${eta}</p>` : ''}
      ${notes.map(([h, t]) => `<p class="note"><b>${esc(h)}:</b> ${esc(t)}</p>`).join('')}
    </section>
    ${adaptiveCard(p, pl)}
    <section class="card">
      <h2>Deine Daten</h2>
      <div class="seg" style="margin-top:12px" role="group" aria-label="Geschlecht">${[['w','weiblich'],['m','männlich'],['d','divers']].map(([v, t]) => `<button type="button" data-act="setf" data-f="sex" data-v="${v}" aria-pressed="${p.sex === v}">${t}</button>`).join('')}</div>
      <div class="grid3" style="margin-top:12px">
        <label class="f">Geburtsjahr<input data-f="by" type="number" inputmode="numeric" min="1920" max="${y - 5}" value="${esc(p.by)}"></label>
        <label class="f">Größe (cm)<input data-f="height" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(p.height))}"></label>
        <label class="f">Gewicht (kg)<input data-f="kg" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(r1(kg)))}"></label>
      </div>
      <p class="hint">${nf(pl.age)} Jahre · Gewicht kommt aus deiner letzten Messung (Änderung hier = neue Messung für heute).</p>
      <label class="f" style="margin-top:12px">Aktivität im Alltag (PAL)<select data-f="pal">${PALS.map(([v, t]) => `<option value="${v}" ${p.pal === v ? 'selected' : ''}>${nf(v, 1)} – ${t}</option>`).join('')}</select></label>
      <p class="hint">${esc(palD[2])}. Trägst du Sport extra ein, wähle die Stufe ohne den Sport.</p>
      <label class="f" style="margin-top:12px">Körperfettanteil in % (optional)<input data-f="bf" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(p.bf))}" placeholder="z. B. von der Körperfettwaage"></label>
      <button class="back" data-act="navy" aria-expanded="${UI.navy}">${UI.navy ? 'Rechner ausblenden' : 'Körperfett aus Umfängen schätzen (Navy-Methode)'}</button>
      ${UI.navy ? `<div class="card" style="background:var(--bg)">
        <p class="hint" style="margin-top:0">Mit Maßband messen: Hals unterhalb des Kehlkopfs, Bauch auf Höhe des Nabels${p.sex !== 'm' ? ', Hüfte an der breitesten Stelle' : ''}.</p>
        <div class="grid3" style="margin-top:10px">
          <label class="f">Hals (cm)<input id="nv-neck" type="text" inputmode="decimal" autocomplete="off"></label>
          <label class="f">Bauch (cm)<input id="nv-waist" type="text" inputmode="decimal" autocomplete="off"></label>
          ${p.sex !== 'm' ? '<label class="f">Hüfte (cm)<input id="nv-hip" type="text" inputmode="decimal" autocomplete="off"></label>' : ''}
        </div>
        <p class="err" id="nv-err"></p>
        <button class="btn grn full" style="margin-top:6px" data-act="navycalc">Berechnen &amp; übernehmen</button>
      </div>` : ''}
    </section>
    <section class="card">
      <h2>Grundumsatz nach Formel</h2>
      <table class="ftable"><thead><tr><th>Formel – zum Rechnen auswählen</th><th>Grund&shy;umsatz</th><th>Gesamt</th></tr></thead><tbody>${rowsF}</tbody></table>
      <p class="hint">Grundumsatz = Energie in völliger Ruhe. Gesamtumsatz = Grundumsatz × PAL ${nf(p.pal, 1)}. Alle Werte in kcal pro Tag. Die Formeln liegen meist 100–200 kcal auseinander – der lernende Bedarf gleicht das nach 2–3 Wochen mit deinen echten Daten aus.</p>
    </section>
    <section class="card">
      <h2>Dein Ziel</h2>
      <div class="seg" style="margin-top:12px" role="group" aria-label="Ziel">${[['lose', 'Abnehmen'], ['keep', 'Halten'], ['gain', 'Zunehmen']].map(([v, t]) => `<button type="button" data-act="setf" data-f="goal" data-v="${v}" aria-pressed="${p.goal === v}" ${pl.minor && v !== 'keep' ? 'disabled' : ''}>${t}</button>`).join('')}</div>
      ${goal !== 'keep' ? `<p class="small mute" style="margin-top:14px;font-weight:650">Tempo pro Woche</p>
      <div class="chips" style="margin-top:6px">${paces.map(v => `<button class="chip" data-act="setf" data-f="pace" data-v="${v}" aria-pressed="${Math.abs(pl.pace - v) < 0.01}" ${goal === 'lose' && v > 0.75 && pl.bmi < 30 ? 'disabled' : ''}>${nf(v, 2).replace(/0$/, '')} kg</button>`).join('')}</div>
      <p class="hint">${goal === 'lose' ? '0,5 kg pro Woche ist für die meisten ein gutes, durchhaltbares Tempo (≈ 550 kcal Defizit pro Tag).' : 'Langsam zunehmen, damit vor allem Muskeln und nicht nur Fett dazukommen.'}</p>` : ''}
      <label class="f" style="margin-top:12px">Zielgewicht (kg)<input data-f="targetKg" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(p.targetKg))}" placeholder="optional"></label>
      <p class="hint">Normalgewicht für ${nf(p.height)} cm: ${nf1(nMin)}–${nf1(nMax)} kg (BMI 18,5–24,9).</p>
    </section>
    <section class="card">
      <h2>Nährstoff-Richtwerte</h2>
      <div class="label" style="margin-top:12px">${macro('Eiweiß', pl.prot, 4, '--p')}${macro('Kohlenhydrate', pl.carb, 4, '--c')}${macro('Fett', pl.fat, 9, '--f')}</div>
      <p class="hint">Eiweiß: ${goal === 'keep' ? '1,2' : '1,6'} g je kg ${kg > nMax ? 'Bezugsgewicht (BMI 25)' : 'Körpergewicht'} – hält beim Abnehmen satt und schützt die Muskeln. Fett: 30 % der Kalorien. Rest: Kohlenhydrate. Trinken: etwa ${lit(pl.water)} l am Tag.</p>
    </section>
    <section class="card">
      <h2>Body-Mass-Index</h2>
      <div class="row" style="align-items:baseline;margin-top:10px"><span class="big num" style="flex:0 0 auto">${nf(pl.bmi, 1)}</span><b style="flex:1 1 auto">${bmiCat(pl.bmi)}</b></div>
      <div class="bmis" role="img" aria-label="BMI ${nf(pl.bmi, 1)} auf der Skala von 15 bis 40"><b style="left:${clamp((pl.bmi - 15) / 25 * 100, 1, 99)}%"></b></div>
      <div class="bmil"><span>15</span><span>18,5</span><span>25</span><span>30</span><span>35</span><span>40</span></div>
      ${whtr ? `<p class="hint" style="margin-top:12px">Taille-Größe-Verhältnis: <b>${nf(whtr, 2)}</b> (${whtr < 0.5 ? 'unter 0,5 – gut' : whtr < 0.6 ? '0,5–0,6 – erhöht' : 'über 0,6 – deutlich erhöht'}). Der Bauchumfang sagt oft mehr über das Gesundheitsrisiko als der BMI.</p>` : '<p class="hint" style="margin-top:12px">Tipp: Trag beim Wiegen ab und zu deinen Bauchumfang ein – dann zeigt Lightly auch das Taille-Größe-Verhältnis.</p>'}
      ${pl.age >= 65 ? '<p class="hint">Ab 65 gilt ein BMI von etwa 24–29 als wünschenswert.</p>' : ''}
    </section>
    <details class="card">
      <summary>So wird gerechnet</summary>
      <div class="fm">
        ${Object.values(FORMULAS).map(f => `<div><b>${f.n}</b> – ${f.d}<br><code>${f.f}</code></div>`).join('')}
        <div><b>Divers</b> – Mittelwert aus der Formel für Männer und Frauen.</div>
        <div><b>Tagesziel</b> – 1 kg Körperfett entspricht etwa 7.700 kcal. Für 0,5 kg pro Woche fehlen also täglich rund 550 kcal. Das Ziel fällt nie unter den Grundumsatz (mindestens 1.200 kcal für Frauen, 1.500 kcal für Männer).</div>
        <div><b>Sport</b> – verbrannte Kalorien = (MET − 1) × kg × Stunden. Standardmäßig werden 50 % davon gutgeschrieben, weil Sport-Kalorien meist überschätzt werden. Einstellbar unter „Familie“.</div>
        <div><b>Anpassung</b> – Mit jeder neuen Gewichtsmessung rechnet Lightly dein Tagesziel neu.</div>
        <div><b>Lernender Bedarf</b> – echter Verbrauch = Ø gegessene kcal − Gewichtsänderung pro Tag × 7.700 kcal (lineare Regression über die Wiegungen der letzten 4 Wochen). Gezählt werden nur vollständige Tage (unter ${nf(800)} kcal bzw. 55 % des Grundumsatzes gilt ein Tag als unvollständig, ebenso Tage, die du selbst ausschließt). Der gemessene Wert ersetzt die Formel schrittweise – je mehr Tage und Wiegungen, desto stärker (höchstens 90 %). Weicht er um mehr als 35 % von der Formel ab, wird er nicht verwendet. Die ersten 14 Tage nach Diätbeginn bleiben außen vor, weil der Körper dann vor allem Wasser verliert.</div>
      </div>
    </details>
  </div>`;
}

function adaptiveCard(p, pl) {
  const head = `<div class="ch"><h2>Lernender Bedarf</h2><span class="tag">${p.adaptive === false ? 'aus' : pl.ad && pl.ad.ok ? 'aktiv' : 'lernt noch'}</span></div>`;
  const why = 'Formeln schätzen deinen Verbrauch nur – jeder Körper ist anders. Lightly vergleicht, was du isst, mit der Entwicklung deines Gewichts, und berechnet daraus deinen echten Verbrauch.';
  if (p.adaptive === false) return `<section class="card">${head}<p class="hint">${why}</p><button class="btn grn full" style="margin-top:12px" data-act="setf" data-f="adaptive" data-v="1">Einschalten</button></section>`;
  const a = pl.ad;
  const off = `<button class="back" data-act="setf" data-f="adaptive" data-v="0" style="margin-top:6px">Ausschalten – nur mit der Formel rechnen</button>`;
  if (!a.ok && !a.implausible) {
    const pd = clamp(a.n / AD_NEED.days, 0, 1), pw = clamp(Math.min(a.weighs / AD_NEED.weighs, a.span / AD_NEED.span), 0, 1);
    const todo = [];
    if (a.need.days) todo.push(`noch <b>${a.need.days}</b> vollständig eingetragene${a.need.days === 1 ? 'r Tag' : ' Tage'}`);
    if (a.need.weighs) todo.push(`noch <b>${a.need.weighs}</b> ${a.need.weighs === 1 ? 'Wiegung' : 'Wiegungen'}`);
    if (!a.need.weighs && a.need.span) todo.push(`Wiegungen über <b>${a.need.span}</b> weitere ${a.need.span === 1 ? 'Tag' : 'Tage'} verteilt`);
    return `<section class="card">${head}<p class="hint">${why}</p>
      ${a.settle ? `<p class="note ok">In den ersten zwei Wochen einer Diät verliert der Körper vor allem Wasser – das würde den Verbrauch zu hoch erscheinen lassen. Lightly beginnt deshalb ab dem <b>${esc(dLabel(a.settle))}</b> zu lernen. Bitte trotzdem schon jetzt eintragen und wiegen.</p>` : ''}
      <div class="mrow" style="--c0:var(--brand2);border:0;padding-bottom:0"><div class="mrow-t">Tage eingetragen</div><div class="mrow-v num">${Math.min(a.n, AD_NEED.days)} / ${AD_NEED.days}</div><div class="bar"><i style="width:${pd * 100}%"></i></div></div>
      <div class="mrow" style="--c0:var(--water);border:0;padding-bottom:0"><div class="mrow-t">Wiegungen</div><div class="mrow-v num">${Math.min(a.weighs, AD_NEED.weighs)} / ${AD_NEED.weighs}</div><div class="bar"><i style="width:${pw * 100}%"></i></div></div>
      <p class="hint">Es fehlen ${todo.join(' und ')}. Bis dahin rechnet Lightly mit der Formel. Tipp: alles eintragen, auch Kleinigkeiten, und 2–3× pro Woche morgens wiegen.</p>
      ${a.skipped ? `<p class="hint">${a.skipped} ${a.skipped === 1 ? 'Tag wurde' : 'Tage wurden'} als unvollständig nicht mitgezählt.</p>` : ''}${off}</section>`;
  }
  if (a.implausible) return `<section class="card">${head}<p class="note"><b>Daten passen nicht zusammen:</b> Aus Essen und Gewicht ergäbe sich ein Verbrauch von ${nf(Math.round(a.measured))} kcal – das weicht zu stark von der Formel (${nf(Math.round(a.formula))} kcal) ab. Meist fehlen Einträge (Getränke, Snacks, Öl) oder das Gewicht schwankt durch Wasser. Lightly rechnet so lange mit der Formel.</p>${off}</section>`;
  const wk = a.slope * 7;
  return `<section class="card">${head}
    <div class="tiles" style="margin-top:12px">
      <div class="tile" style="background:var(--bg)"><span>Ø gegessen</span><b class="num">${nf(Math.round(a.avgK))}</b><small>kcal an ${a.n} Tagen</small></div>
      <div class="tile" style="background:var(--bg)"><span>Gewichtstrend</span><b class="num">${wk > 0 ? '+' : wk < 0 ? '−' : '±'}${nf(Math.abs(wk), 2)}</b><small>kg pro Woche</small></div>
      <div class="tile" style="background:var(--bg)"><span>Gemessen</span><b class="num">${nf(Math.round(a.measured / 10) * 10)}</b><small>kcal Verbrauch</small></div>
      <div class="tile" style="background:var(--bg)"><span>Formel</span><b class="num">${nf(Math.round(a.formula / 10) * 10)}</b><small>kcal Verbrauch</small></div>
    </div>
    <p class="hint">Lightly rechnet mit <b>${nf(Math.round(a.used / 10) * 10)} kcal</b> Gesamtumsatz – zu ${nf(Math.round(a.w * 100))} % aus deinen Daten. Je länger du einträgst und dich wiegst, desto genauer wird es. Grundlage: die letzten bis zu 4 Wochen – ohne heute und ohne die ersten 14 Tage nach Diätbeginn${a.avgCr ? `, Sport-Gutschrift (Ø ${nf(Math.round(a.avgCr))} kcal) herausgerechnet` : ''}.</p>
    ${a.skipped ? `<p class="hint">${a.skipped} unvollständige${a.skipped === 1 ? 'r Tag' : ' Tage'} nicht mitgezählt.</p>` : ''}${off}</section>`;
}

/* ---------- Familie / Profil ---------- */
function vProfil(p) {
  const stTxt = {
    local: 'Deine Daten liegen nur in diesem Browser auf diesem Gerät. Exportiere ab und zu eine Sicherung – beim Löschen der Browserdaten wären sie sonst weg.',
    cloud: 'Deine Daten sind mit deinem Claude-Konto gesichert und auf jedem Gerät verfügbar, auf dem du diese Seite öffnest. Niemand sonst kann sie sehen.',
    saving: 'Speichert gerade in deinem Claude-Konto …',
    error: 'Die Cloud ist gerade nicht erreichbar. Deine Änderungen liegen im Browser und werden später übertragen.',
    full: 'Der Cloud-Speicher ist voll. Lösche alte Daten oder exportiere eine Sicherung.',
    readonly: 'Du hast für diese Seite keine Schreibrechte in der Cloud. Deine Daten liegen nur in diesem Browser – exportiere regelmäßig eine Sicherung.',
    nostore: 'Dieser Browser erlaubt kein dauerhaftes Speichern (z. B. privater Modus). Exportiere deine Daten, bevor du die Seite schließt!'
  }[cloud.state === 'local' && !localOK ? 'nostore' : cloud.state];
  const people = S.profiles.map(q => { const pl = planFor(q); return `<li><span class="av" aria-hidden="true">${esc(q.name.charAt(0).toUpperCase())}</span><div class="grow"><b>${esc(q.name)}</b><span>${nf(pl.kg, 1)} kg · ${nf(pl.target)} kcal/Tag</span></div>${q.id === S.active ? '<span class="tag">aktiv</span>' : `<button class="btn" data-act="switch" data-id="${esc(q.id)}">Wechseln</button>`}</li>`; }).join('');
  const recs = S.foods.filter(f => f.rec).map(f => `<li><div class="grow"><b>${esc(f.n)}</b><span>${f.rec.items.length} Zutaten · ${f.rec.portions} ${f.rec.portions === 1 ? 'Portion' : 'Portionen'} · ${nf(Math.round(f.k * f.pg / 100))} kcal pro Portion</span></div><button class="btn" data-act="editrecipe" data-id="${esc(f.id)}">Bearbeiten</button></li>`).join('');
  const own = S.foods.filter(f => !f.rec).map(f => `<li><div class="grow"><b>${esc(f.n)}</b><span>${nf(f.k)} kcal · ${nf1(f.p)} g E · ${nf1(f.c)} g KH · ${nf1(f.f)} g F je 100 ${esc(f.u || 'g')}</span></div><button class="ibtn" data-act="editfood" data-id="${esc(f.id)}" aria-label="${esc(f.n)} bearbeiten">${ICON.edit}</button><button class="ibtn" data-act="delfood" data-id="${esc(f.id)}" aria-label="${esc(f.n)} löschen">${ICON.trash}</button></li>`).join('');
  const tpls = S.tpl.map(t => `<li><div class="grow"><b>${esc(t.n)}</b><span>${t.items.length} Lebensmittel · ${nf(Math.round(totals(t.items).k))} kcal</span></div><button class="ibtn" data-act="deltpl" data-id="${esc(t.id)}" aria-label="Vorlage ${esc(t.n)} löschen">${ICON.trash}</button></li>`).join('');
  const water = [0, 1500, 2000, 2500, 3000, 3500];
  return `<section class="band sub"><div class="wrap"><h1>Familie</h1><p>Profile, Einstellungen, eigene Lebensmittel und Datensicherung.</p></div></section>
  <div class="wrap stack">
    <section class="card"><h2>Profile</h2><ul class="list">${people}</ul><button class="add" data-act="newprofile">${ICON.plus}Person hinzufügen</button>
      <p class="hint">Mehrere Personen können sich ein Gerät teilen. Jede hat eigenes Tagebuch, Gewicht und Tagesziel.</p></section>
    <section class="card">
      <h2>Einstellungen für ${esc(p.name)}</h2>
      <label class="f" style="margin-top:12px">Name<input data-f="name" type="text" maxlength="30" value="${esc(p.name)}"></label>
      <p class="small mute" style="margin-top:14px;font-weight:650">Sport-Kalorien gutschreiben</p>
      <div class="seg" style="margin-top:6px" role="group" aria-label="Sport-Kalorien gutschreiben">${[[0, 'Nicht'], [0.5, '50 %'], [1, '100 %']].map(([v, t]) => `<button type="button" data-act="setf" data-f="credit" data-v="${v}" aria-pressed="${(p.credit ?? 0.5) === v}">${t}</button>`).join('')}</div>
      <p class="hint">Fitness-Uhren und Tabellen überschätzen Sport-Kalorien oft. 50 % ist ein guter Mittelweg.</p>
      <div class="grid2" style="margin-top:12px">
        <label class="f">Trinkziel<select data-f="water">${water.map(v => `<option value="${v}" ${(p.water || 0) === v ? 'selected' : ''}>${v ? lit(v) + ' l' : 'Automatisch (' + lit(planFor({...p, water: null}).water) + ' l)'}</option>`).join('')}</select></label>
        <label class="f">Glasgröße<select data-f="glass">${[150, 200, 250, 300, 330, 500].map(v => `<option value="${v}" ${(p.glass || 250) === v ? 'selected' : ''}>${v} ml</option>`).join('')}</select></label>
      </div>
      <button class="btn dan full" style="margin-top:16px" data-act="delprofile">${ICON.trash}Profil „${esc(p.name)}“ löschen</button>
    </section>
    <section class="card"><h2>Eigene Lebensmittel &amp; Produkte</h2>
      ${own ? `<ul class="list">${own}</ul><p class="hint">Gescannte Produkte werden hier gespeichert und funktionieren dann auch ohne Internet.</p>` : '<p class="hint">Lieblingsprodukte mit den Werten von der Verpackung anlegen oder scannen – sie stehen dann in der Suche ganz oben, für alle Profile.</p>'}
      <button class="add" data-act="newfood">${ICON.plus}Lebensmittel anlegen</button></section>
    <section class="card"><h2>Ansicht auf diesem Gerät</h2>
      <p class="small mute" style="margin-top:12px;font-weight:650">Schriftgröße</p>
      <div class="seg" style="margin-top:6px" role="group" aria-label="Schriftgröße">${[['1', 'Normal'], ['1.12', 'Groß'], ['1.25', 'Sehr groß']].map(([v, t]) => `<button type="button" data-act="view" data-k="zoom" data-v="${v}" aria-pressed="${VIEWPREF.zoom === v}">${t}</button>`).join('')}</div>
      <p class="small mute" style="margin-top:14px;font-weight:650">Farben</p>
      <div class="seg" style="margin-top:6px" role="group" aria-label="Farben">${[['auto', 'Automatisch'], ['light', 'Hell'], ['dark', 'Dunkel']].map(([v, t]) => `<button type="button" data-act="view" data-k="theme" data-v="${v}" aria-pressed="${VIEWPREF.theme === v}">${t}</button>`).join('')}</div>
      <button class="back" data-act="intro" style="margin-top:8px">Kurze Einführung noch mal ansehen</button>
    </section>
    <section class="card"><h2>Rezepte</h2>
      ${recs ? `<ul class="list">${recs}</ul>` : '<p class="hint">Selbst gekochte Gerichte einmal aus den Zutaten anlegen, z. B. Lasagne mit 6 Portionen. Danach trägst du einfach „1 Portion“ ein – genauer als jedes Durchschnittsgericht.</p>'}
      <button class="add" data-act="newrecipe">${ICON.plus}Rezept anlegen</button></section>
    <section class="card"><h2>Favoriten</h2>
      ${(S.fav || []).length ? `<ul class="list">${S.fav.map((f, i) => `<li><span style="color:var(--brand2);display:grid">${ICON.starf.replace('<svg', '<svg width="20" height="20"')}</span><div class="grow"><b>${esc(f.n)}</b><span>${esc(amountLabel({g: f.g, pg: f.pg, pn: f.pn, u: f.u}))} · ${nf(Math.round(f.k * f.g / 100))} kcal</span></div><button class="ibtn" data-act="delfav" data-i="${i}" aria-label="${esc(f.n)} aus Favoriten entfernen">${ICON.trash}</button></li>`).join('')}</ul>` : '<p class="hint">Tippe beim Hinzufügen auf den Stern neben dem Namen. Favoriten stehen dann ganz oben und lassen sich mit + direkt eintragen.</p>'}</section>
    <section class="card"><h2>Mahlzeit-Vorlagen</h2>
      ${tpls ? `<ul class="list">${tpls}</ul>` : '<p class="hint">Speichere ein typisches Frühstück als Vorlage: Menü „⋯“ an einer Mahlzeit → „Als Vorlage speichern“. Danach mit einem Tipp wieder eintragen.</p>'}</section>
    <section class="card"><h2>Daten &amp; Sicherung</h2>
      <p class="hint" style="margin-top:10px">${esc(stTxt)}</p>
      <p class="hint" id="storeinfo"></p>
      ${!cloud.on ? `<p class="hint"><b>Letzte Sicherung:</b> ${S.lastBackup ? esc(dLabel(iso(new Date(S.lastBackup)))) : 'noch keine'}. ${canShareFile() ? 'Am einfachsten: teilen und in Google Drive ablegen oder dir selbst per WhatsApp schicken.' : 'Speichere die Datei z. B. in Google Drive oder schick sie dir per Mail.'}</p>` : ''}
      ${canShareFile() ? `<button class="btn grn full" style="margin-top:12px" data-act="export">${ICON.share}Sicherung teilen – Drive, WhatsApp, Mail</button>
      <div class="grid2" style="margin-top:10px">
        <button class="btn" data-act="savefile">Als Datei speichern</button>
        <label class="btn" style="cursor:pointer">Sicherung laden<input type="file" id="importf" accept="application/json,.json,text/plain,.txt" class="sr"></label>
      </div>` : `<div class="grid2" style="margin-top:12px">
        <button class="btn grn" data-act="export">Sicherung speichern</button>
        <label class="btn" style="cursor:pointer">Sicherung laden<input type="file" id="importf" accept="application/json,.json,text/plain,.txt" class="sr"></label>
      </div>`}
      <button class="btn full" style="margin-top:10px" data-act="copyexport">Sicherung in die Zwischenablage kopieren</button>
      <button class="btn dan full" style="margin-top:10px" data-act="wipe">Alle Daten löschen</button>
    </section>
    <section class="card"><h2>Gut zu wissen</h2>
      <p class="hint">Die Nährwerte der ${FOODS.length} eingebauten Lebensmittel sind Durchschnittswerte. Produktdaten beim Scannen und in der Produktsuche stammen von <a href="https://world.openfoodfacts.org" target="_blank" rel="noopener">Open Food Facts</a> (Lizenz ODbL) und werden von Freiwilligen gepflegt. Steht etwas auf der Packung, gilt die Packung. Alle Berechnungen sind Schätzungen und ersetzen keine ärztliche oder ernährungstherapeutische Beratung – bei Vorerkrankungen, Essstörungen, in Schwangerschaft und Stillzeit bitte ärztlich begleiten lassen.</p>
    </section>
  </div>`;
}

/* ================= Sheets ================= */
const sheet = $('#sheet'), sheetP = sheet.querySelector('.sheet-p');
let lastFocus = null;
function openSheet(title, body) {
  lastFocus = document.activeElement;
  sheetP.innerHTML = `<div class="sh-h"><h2 id="shtitle">${title}</h2><button class="ibtn" data-act="close" aria-label="Schließen">${ICON.x}</button></div><div id="shb">${body}</div>`;
  sheet.hidden = false; document.body.style.overflow = 'hidden';
  setTimeout(() => { const f = sheetP.querySelector('[autofocus]') || sheetP.querySelector('.sh-h .ibtn'); f && f.focus(); }, 30);
}
function closeSheet() {
  stopScan(); if (OFF.ctl) { OFF.ctl.abort(); OFF.ctl = null; } clearTimeout(OFF.timer);
  sheet.hidden = true; sheetP.innerHTML = ''; document.body.style.overflow = '';
  if (UI.ai && UI.ai.ctl) UI.ai.ctl.abort();
  UI.add = null; UI.fd = null; UI.ai = null; UI.rec = null;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}
const shb = () => $('#shb');
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.hidden) closeOrBack(); });
function confirmSheet(title, text, yes, onYes, danger = true) {
  openSheet(esc(title), `<p>${esc(text)}</p><div class="grid2" style="margin-top:18px"><button class="btn" data-act="close">Abbrechen</button><button class="btn ${danger ? 'pri' : 'grn'}" id="cyes">${esc(yes)}</button></div>`);
  $('#cyes').onclick = () => { closeSheet(); onYes(); };
}
let toastT = 0;
function toast(msg, undo) {
  const t = $('#toast');
  t.innerHTML = `<span>${esc(msg)}</span>${undo ? '<button id="undo">Rückgängig</button>' : ''}`;
  t.hidden = false; clearTimeout(toastT);
  if (undo) $('#undo').onclick = () => { t.hidden = true; undo(); };
  toastT = setTimeout(() => { t.hidden = true; }, undo ? 6000 : 2800);
}

/* ---------- Lebensmittel hinzufügen ---------- */
function openAdd(m) {
  UI.add = {m, tab: 'suche', q: ''};
  openSheet(m === 'rec' ? `Zutat für ${UI.rec && UI.rec.n ? '„' + esc(UI.rec.n) + '“' : 'das Rezept'}` : `Zu „${mealName(m)}“ hinzufügen`, '<div class="tabrow" id="addtabs" role="tablist"></div><div id="addbody"></div>');
  renderAdd();
}
function renderAdd() {
  const A = UI.add; if (!A) return;
  stopScan();
  const rec = A.m === 'rec';
  const tabs = rec ? [['suche', 'Suchen'], ['rechner', 'Rechner'], ['zuletzt', 'Zuletzt'], ['eigene', 'Eigene']] : [['suche', 'Suchen'], ['rechner', 'Rechner'], ['zuletzt', 'Zuletzt'], ['vorlagen', 'Vorlagen'], ['eigene', 'Eigene'], ['schnell', 'Nur kcal']];
  if (offOK()) tabs.splice(1, 0, ['scan', 'Scannen']);
  if (UI.sample && !rec) tabs.splice(1, 0, ['ki', 'KI-Schätzung']);
  if (rec) tabs.unshift(['_back', '‹ Rezept']);
  $('#addtabs').hidden = false;
  $('#addtabs').innerHTML = tabs.map(([k, t]) => `<button class="chip" role="tab" data-act="addtab" data-v="${k}" aria-pressed="${A.tab === k}" aria-selected="${A.tab === k}">${t}</button>`).join('');
  const b = $('#addbody'); const p = act();
  if (A.tab === 'suche') {
    b.innerHTML = `<div class="srch"><input type="search" id="q" placeholder="Suchen, z. B. Haferflocken, Skyr, Pizza" autocomplete="off" enterkeyhint="search" value="${esc(A.q)}" aria-label="Lebensmittel suchen">${offOK() ? `<button class="btn" data-act="addtab" data-v="scan" aria-label="Barcode scannen">${ICON.scan}</button>` : ''}</div><div id="qres"></div>`;
    renderResults(); if (matchMedia('(pointer: fine)').matches) setTimeout(() => $('#q') && $('#q').focus(), 40);
  } else if (A.tab === 'scan') {
    b.innerHTML = scanView();
    if (A.noCam) A.noCam = false; else startScan();
  } else if (A.tab === 'zuletzt') {
    const r = recentFoods(p.id); r.forEach(f => UI.tmp[f.id] = f);
    b.innerHTML = r.length ? foodList(r, true) : '<div class="empty">Hier erscheinen Lebensmittel, die du oft einträgst.</div>';
  } else if (A.tab === 'vorlagen') {
    b.innerHTML = S.tpl.length ? S.tpl.map(t => `<button class="fitem" data-act="usetpl" data-id="${esc(t.id)}"><span class="fi-n">${esc(t.n)}</span><span class="fi-m">${esc(t.items.map(i => i.n).join(', '))}</span><span class="fi-k num">${nf(Math.round(totals(t.items).k))} <small>kcal</small></span></button>`).join('') : '<div class="empty">Noch keine Vorlagen. Speichere eine Mahlzeit über ihr Menü „⋯“ als Vorlage.</div>';
  } else if (A.tab === 'eigene') {
    b.innerHTML = (S.foods.length ? foodList(S.foods.map(f => ({...f, own: true}))) : '<div class="empty">Noch keine eigenen Lebensmittel.</div>') + `<button class="add" data-act="newfood" data-from="add">${ICON.plus}Neues Lebensmittel anlegen</button>` + (rec ? '' : `<button class="add" data-act="newrecipe" data-m="${A.m}">${ICON.plus}Rezept aus Zutaten anlegen</button>`);
  } else if (A.tab === 'rechner') {
    b.innerHTML = calcForm(); updCalc();
  } else if (A.tab === 'schnell') {
    b.innerHTML = quickForm();
  } else if (A.tab === 'ki') {
    b.innerHTML = aiForm();
  }
}
function foodList(arr, recent) {
  return arr.map(f => `<button class="fitem" data-act="pickfood" data-fid="${esc(f.id)}"><span class="fi-n">${esc(f.n)}${f.rec ? '<span class="tag">Rezept</span>' : f.src === 'off' ? '<span class="tag">Produkt</span>' : f.own ? '<span class="tag">eigen</span>' : ''}</span><span class="fi-m">${recent && f.lastG ? 'zuletzt ' + nf1(f.lastG) + ' ' + esc(f.u) + ' · ' : ''}${f.pn ? esc(f.pn) + ' = ' + nf1(f.pg) + ' ' + esc(f.u || 'g') : 'je 100 ' + esc(f.u || 'g')}</span><span class="fi-k num">${nf(f.k)} <small>kcal/100</small></span></button>`).join('');
}
/* Häufig gegessen: letzte 45 Tage, Einträge derselben Mahlzeit zählen dreifach; Menge = zuletzt gegessene */
/* Favoriten (Stern): feste Liste mit gemerkter Menge, für alle Profile */
const favKey = n => norm(n);
const isFav = n => (S.fav || []).some(f => favKey(f.n) === favKey(n));
const favFoods = () => (S.fav || []).map((f, i) => ({id: 'f:' + i, n: f.n, k: f.k, p: f.p, c: f.c, f: f.f, fb: f.fb, su: f.su, pn: f.pn, pg: f.pg, u: f.u, lastG: f.g, fid0: f.fid, fav: true}));
function toggleFav(food, g) {
  S.fav = S.fav || [];
  const i = S.fav.findIndex(f => favKey(f.n) === favKey(food.n));
  if (i >= 0) { S.fav.splice(i, 1); commit(); return false; }
  S.fav.unshift({n: food.n, k: food.k, p: food.p, c: food.c, f: food.f, fb: food.fb ?? null, su: food.su ?? null, u: food.u || 'g', pn: food.pn || '', pg: food.pg || 0, g: g > 0 ? r1(g) : (food.pg || 100), fid: food.fid0 || (food.id && !String(food.id).startsWith('e:') && !String(food.id).startsWith('f:') ? food.id : null)});
  commit(); return true;
}
function quickFoods(pid, m) {
  const map = new Map(); const D = S.days[pid] || {};
  Object.keys(D).sort().reverse().slice(0, 45).forEach((d, i) => {
    for (const e of D[d].e) {
      if (!e.per || e.g == null) continue;
      const key = norm(e.n); const w = e.m === m ? 3 : 1;
      const cur = map.get(key);
      if (cur) { cur.sc += w; if (e.m === m && !cur.sameMeal) { cur.sameMeal = true; cur.e = e; } }
      else map.set(key, {sc: w + 1 / (i + 2), e, sameMeal: e.m === m});
    }
  });
  return [...map.values()].filter(x => (x.sameMeal && x.sc >= 2) || x.sc >= 5).sort((a, b) => b.sc - a.sc).slice(0, 8)
    .map(({e}) => ({id: 'e:' + e.id, n: e.n, k: e.per.k, p: e.per.p, c: e.per.c, f: e.per.f, fb: e.per.fb, su: e.per.su, pn: e.pn, pg: e.pg, u: e.u || 'g', lastG: e.g, fid0: e.fid}));
}
function quickRow(f) {
  const kc = Math.round(f.k * f.lastG / 100);
  return `<div class="qrow"><button class="fitem" data-act="pickfood" data-fid="${esc(f.id)}"><span class="fi-n">${esc(f.n)}</span><span class="fi-m">${esc(amountLabel({g: f.lastG, pg: f.pg, pn: f.pn, u: f.u}))}</span><span class="fi-k num">${nf(kc)} <small>kcal</small></span></button><button class="qadd" data-act="quickadd" data-fid="${esc(f.id)}" aria-label="${esc(f.n)}, ${esc(amountLabel({g: f.lastG, pg: f.pg, pn: f.pn, u: f.u}))}, direkt eintragen">${ICON.plus}</button></div>`;
}
function renderResults() {
  const el = $('#qres'); if (!el) return;
  const q = UI.add.q.trim();
  if (!q) {
    const cats = [...new Set(FOODS.map(f => f.cat))];
    const favs = favFoods();
    favs.forEach(f => UI.tmp[f.id] = f);
    const favKeys = new Set(favs.map(f => norm(f.n)));
    const fav = quickFoods(act().id, UI.add.m).filter(f => !favKeys.has(norm(f.n)));
    fav.forEach(f => UI.tmp[f.id] = f);
    el.innerHTML = (favs.length ? `<p class="sub-h" style="color:var(--brand2)">${ICON.starf.replace('<svg', '<svg width="16" height="16"')}Favoriten</p>${favs.map(quickRow).join('')}` : '')
      + (fav.length ? `<p class="sub-h">Häufig gegessen${UI.add.m !== 'rec' ? ' · ' + esc(mealName(UI.add.m)) : ''} <span style="font-weight:500">– mit + direkt eintragen</span></p>${fav.map(quickRow).join('')}` : '')
      + `<p class="hint" style="margin:14px 0 8px">${FOODS.length} Lebensmittel mit Richtwerten. Oder nach Kategorie stöbern:</p><div class="chips">${cats.map(c => `<button class="chip" data-act="cat" data-v="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
    return;
  }
  if (isEAN(q)) {
    const own = S.foods.find(f => f.ean === q);
    el.innerHTML = own ? foodList([{...own, own: true}]) : offOK() ? `<button class="btn full" style="margin-top:14px" data-act="lookup" data-v="${esc(q)}">${ICON.scan}Barcode ${esc(q)} nachschlagen</button>` : '';
    return;
  }
  const cat = q.startsWith('#');
  const res = cat ? FOODS.filter(f => f.cat === q.slice(1)) : searchFoods(q);
  const online = offOK() && !cat && norm(q).length >= 3;
  const none = `<div class="empty">Nichts gefunden für „${esc(q)}“.<br>Scanne den Barcode, lege es unter „Eigene“ mit den Werten von der Packung an${UI.sample ? ', nutze die KI-Schätzung' : ''} – oder trag unter „Nur kcal“ die Kalorien direkt ein.</div>`;
  el.innerHTML = (res.length ? foodList(res) : online ? '' : none) + (online ? '<div id="offres"></div>' : '');
  if (online) renderOffResults(q, !res.length);
}
function renderOffResults(q, alone) {
  const el = $('#offres'); if (!el) return;
  const key = norm(q).trim();
  const head = `<p class="sub-h">${ICON.cloud.replace('<svg', '<svg width="18" height="18"')}Produkte aus dem Supermarkt</p>`;
  const c = OFF.cache[key];
  if (c && c.items) {
    const have = new Set(S.foods.map(f => f.ean).filter(Boolean));
    const items = c.items.filter(f => !have.has(f.ean));
    items.forEach(f => UI.tmp[f.id] = f);
    el.innerHTML = head + (items.length ? foodList(items) + '<p class="src">Daten: Open Food Facts – bitte mit der Packung vergleichen.</p>' : `<p class="hint" style="margin-top:4px">Keine Produkte gefunden. Tipp: Marke dazuschreiben (z. B. „Skyr Arla“) oder den Barcode scannen.</p>`);
    return;
  }
  if (c && c.err) { el.innerHTML = head + `<p class="hint" style="margin-top:4px">${esc(c.err)} <button class="back" data-act="offretry">Nochmal versuchen</button></p>`; return; }
  if (!navigator.onLine) { el.innerHTML = head + '<p class="hint" style="margin-top:4px">Offline – die Produktsuche braucht Internet. Eingebaute und gespeicherte Lebensmittel findest du trotzdem.</p>'; return; }
  el.innerHTML = head + '<p class="hint" style="margin-top:4px">Suche Produkte …</p>';
  clearTimeout(OFF.timer);
  OFF.timer = setTimeout(() => runOffSearch(q), alone ? 450 : 900);
}
async function runOffSearch(q) {
  const key = norm(q).trim();
  if (OFF.cache[key]) return;
  if (OFF.ctl) OFF.ctl.abort();
  const ctl = OFF.ctl = new AbortController();
  try {
    const items = await offSearch(q.trim(), ctl.signal);
    OFF.cache[key] = {items};
  } catch (e) {
    if (ctl.signal.aborted) return;
    OFF.cache[key] = {err: e && e.status === 429 ? 'Gerade zu viele Suchanfragen – warte kurz.' : 'Die Produktsuche ist gerade nicht erreichbar.'};
  }
  if (OFF.ctl === ctl) OFF.ctl = null;
  if (UI.add && UI.add.tab === 'suche' && norm(UI.add.q).trim() === key) renderOffResults(UI.add.q, false);
}

/* ---------- Barcode-Scanner ---------- */
const SCAN = {stream: null, det: null, raf: 0, last: 0, busy: false, torch: false, gen: 0};
function scanView() {
  const can = 'BarcodeDetector' in window && !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) && window.isSecureContext;
  return `${can ? `<div class="scan" id="scanbox"><video id="scanv" playsinline muted autoplay></video><div class="scan-f"></div><div class="scan-b"><button class="btn" id="scantorch" data-act="scantorch" hidden>Licht</button></div></div>
    <p class="hint" id="scanmsg">Barcode der Verpackung in den Rahmen halten.</p>` : `<p class="note" style="margin-top:8px"><b>Kamera-Scan geht hier nicht.</b> ${window.isSecureContext ? 'Dieser Browser erkennt keine Barcodes – in Chrome auf Android klappt es.' : 'Die Kamera funktioniert nur, wenn die App über https geöffnet wird.'} Du kannst die Nummer unter dem Strichcode eintippen.</p>`}
    <form id="eanf" class="srch" novalidate style="margin-top:12px"><input name="ean" type="text" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="Nummer unter dem Strichcode" aria-label="Barcode-Nummer"><button class="btn grn" type="submit">Suchen</button></form>
    <div id="scanres"></div>`;
}
async function startScan() {
  const v = $('#scanv'); if (!v) return;
  const gen = ++SCAN.gen;
  const msg = t => { const m = $('#scanmsg'); if (m) m.textContent = t; };
  try {
    let formats = ['ean_13', 'ean_8', 'upc_a', 'upc_e'];
    try { const sup = await BarcodeDetector.getSupportedFormats(); formats = formats.filter(f => sup.includes(f)); } catch (e) {}
    if (!formats.length) { msg('Dieses Gerät erkennt keine Produkt-Barcodes. Tippe die Nummer unten ein.'); return; }
    SCAN.det = new BarcodeDetector({formats});
    const stream = await navigator.mediaDevices.getUserMedia({video: {facingMode: {ideal: 'environment'}, width: {ideal: 1280}, height: {ideal: 720}}, audio: false});
    if (gen !== SCAN.gen || $('#scanv') !== v || !UI.add || UI.add.tab !== 'scan') { stream.getTracks().forEach(t => t.stop()); return; }
    SCAN.stream = stream; v.srcObject = stream;
    try { await v.play(); } catch (e) {}
    const track = stream.getVideoTracks()[0];
    try { const cap = track.getCapabilities ? track.getCapabilities() : {}; if (cap.torch) $('#scantorch').hidden = false; } catch (e) {}
    SCAN.busy = false;
    const loop = async ts => {
      if (!SCAN.stream) return;
      SCAN.raf = requestAnimationFrame(loop);
      if (SCAN.busy || ts - SCAN.last < 220 || v.readyState < 2) return;
      SCAN.last = ts; SCAN.busy = true;
      try {
        const r = await SCAN.det.detect(v);
        const hit = r.find(x => isEAN(x.rawValue));
        if (hit && SCAN.stream) { const code = hit.rawValue; stopScan(); try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} lookupEAN(code); return; }
      } catch (e) {}
      SCAN.busy = false;
    };
    SCAN.raf = requestAnimationFrame(loop);
  } catch (e) {
    if (gen !== SCAN.gen) return;
    const n = e && e.name;
    msg(n === 'NotAllowedError' ? 'Kein Kamerazugriff. Erlaube die Kamera in den Browser-Einstellungen oder tippe die Nummer unten ein.' : n === 'NotFoundError' ? 'Keine Kamera gefunden. Tippe die Nummer unten ein.' : 'Die Kamera ließ sich nicht starten. Tippe die Nummer unten ein.');
    stopScan();
  }
}
function stopScan() {
  SCAN.gen++;
  cancelAnimationFrame(SCAN.raf); SCAN.raf = 0; SCAN.torch = false;
  if (SCAN.stream) { SCAN.stream.getTracks().forEach(t => t.stop()); SCAN.stream = null; }
  const v = $('#scanv'); if (v) v.srcObject = null;
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') stopScan(); else if (UI.add && UI.add.tab === 'scan' && $('#scanv') && !SCAN.stream && !UI.fd) startScan(); });
/* Tageswechsel: Eine installierte App bleibt oft tagelang im Hintergrund offen.
   Stand sie auf „heute“, springt sie nach Mitternacht auf den neuen Tag. */
let lastDay = today();
function checkDay() {
  const t = today(); if (t === lastDay) return;
  if (!sheet.hidden) return; // gerade wird etwas eingetragen – erst danach umschalten
  const was = lastDay; lastDay = t;
  if (UI.date === was) UI.date = t;
  render();
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') checkDay(); });
window.addEventListener('focus', checkDay);
window.addEventListener('pageshow', checkDay);
setInterval(checkDay, 60000);
async function lookupEAN(code) {
  code = String(code).trim();
  const m = UI.add && UI.add.m; if (!m) return;
  const own = S.foods.find(f => f.ean === code);
  if (own) { openFood({...own, own: true}, m); return; }
  if (UI.add.tab !== 'scan') { UI.add.tab = 'scan'; UI.add.noCam = true; renderAdd(); const sb = $('#scanbox'); if (sb) sb.hidden = true; const sm = $('#scanmsg'); if (sm) sm.hidden = true; }
  const box = $('#scanres'); if (!box) return;
  const again = `<button class="btn full" style="margin-top:10px" data-act="addtab" data-v="scan">${ICON.scan}Nochmal scannen</button>`;
  const create = name => `<button class="btn grn full" style="margin-top:10px" data-act="newfood" data-from="add" data-ean="${esc(code)}" data-n="${esc(name || '')}">${ICON.plus}Mit Werten von der Packung anlegen</button>`;
  if (!navigator.onLine) { box.innerHTML = `<p class="note"><b>Offline.</b> Barcode ${esc(code)} ist noch nicht gespeichert – zum Nachschlagen braucht es Internet.</p>${create('')}${again}`; return; }
  box.innerHTML = `<div class="card" style="margin-top:12px">Suche Barcode ${esc(code)} …</div>`;
  try {
    const r = await offProduct(code);
    if (!UI.add || !$('#scanres')) return;
    if (r.found && r.food) { UI.tmp[r.food.id] = r.food; openFood(r.food, m); return; }
    const nm = r.found ? offToFoodName(r.raw) : '';
    $('#scanres').innerHTML = `<p class="note"><b>${r.found ? 'Produkt ohne Nährwerte' : 'Produkt nicht gefunden'}.</b> ${r.found ? '„' + esc(nm) + '“ ist bekannt, aber ohne Kalorienangabe.' : 'Barcode ' + esc(code) + ' ist in Open Food Facts noch nicht eingetragen.'} Leg es einmal mit den Werten von der Packung an – beim nächsten Scan wird es sofort erkannt.</p>${create(nm)}${again}`;
  } catch (e) {
    if ($('#scanres')) $('#scanres').innerHTML = `<p class="note"><b>Nicht erreichbar.</b> Die Produktdatenbank antwortet gerade nicht. Versuch es gleich nochmal.</p><button class="btn full" style="margin-top:10px" data-act="lookup" data-v="${esc(code)}">Nochmal versuchen</button>${again}`;
  }
}
function offToFoodName(p) {
  if (!p) return '';
  const nm = String(p.product_name_de || p.product_name || '').trim();
  const br = String(Array.isArray(p.brands) ? p.brands[0] : (p.brands || '').split(',')[0]).replace(/^[a-z]{2}:/, '').trim();
  return (nm + (br && !norm(nm).includes(norm(br)) ? ' · ' + br : '')).trim().slice(0, 60);
}
function openFood(food, m, entry) {
  stopScan();
  if (!food.src && food.id && S.foods.some(x => x.id === food.id && x.src === 'off')) food = {...food, src: 'off'};
  const unitP = !!(food.pn && food.pg);
  let unit = 'g', qty = food.lastG || (unitP ? food.pg : 100);
  if (entry) { qty = entry.g; if (unitP && Math.abs(entry.g / food.pg - Math.round(entry.g / food.pg * 4) / 4) < 0.001) { unit = 'p'; qty = entry.g / food.pg; } }
  else if (unitP && !food.lastG && (food.src !== 'off' || (food.pg >= 15 && food.pg <= 250))) { unit = 'p'; qty = 1; }
  else if (!food.lastG) { qty = 100; }
  UI.fd = {food, m, entry, unit, qty};
  const u = food.u || 'g';
  const html = `${entry ? '' : `<button class="back" data-act="addback">${ICON.l}Zurück</button>`}
    <div style="display:flex;align-items:flex-start;gap:8px;margin-top:4px"><h3 style="font-size:20px;margin-right:auto">${esc(food.n)}</h3>${entry ? '' : `<button class="ibtn favbtn" data-act="favtoggle" aria-pressed="${isFav(food.n)}" aria-label="${isFav(food.n) ? 'Aus Favoriten entfernen' : 'Als Favorit merken'}">${isFav(food.n) ? ICON.starf : ICON.star}</button>`}</div>
    <p class="small mute" style="margin-top:4px">je 100 ${esc(u)}: ${nf(food.k)} kcal · ${nf1(food.p)} g Eiweiß · ${nf1(food.c)} g Kohlenhydrate · ${nf1(food.f)} g Fett${known(food.fb) ? ' · ' + nf1(food.fb) + ' g Ballaststoffe' : ''}${known(food.su) ? ' · davon Zucker ' + nf1(food.su) + ' g' : ''}</p>
    ${food.src === 'off' && !food.fixed ? `<p class="src">Werte aus Open Food Facts${food.ean ? ' · Barcode ' + esc(food.ean) : ''}. Weicht die Packung ab, gilt die Packung.</p>` : ''}
    ${!entry && !food.rec && (food.src === 'off' || S.foods.some(x => x.id === food.id && !x.rec)) ? `<button class="back" data-act="editfood" data-id="${esc(food.id)}" data-from="add">${ICON.edit.replace('<svg', '<svg width="18" height="18"')}Werte korrigieren</button>` : ''}
    <div class="row" style="margin-top:14px">
      <label class="f">Menge<input id="fqty" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(r1(qty)))}" autofocus></label>
      <label class="f">Einheit<select id="funit"><option value="g">${esc(u)}</option>${unitP ? `<option value="p" ${unit === 'p' ? 'selected' : ''}>${esc(food.pn.replace(/^1 /, ''))} (${nf1(food.pg)} ${esc(u)})</option>` : ''}</select></label>
    </div>
    <div class="chips" style="margin-top:10px">${unitP ? `<button class="chip" data-act="fq" data-u="p" data-v="0.5">½ ${esc(food.pn.replace(/^1 /, ''))}</button><button class="chip" data-act="fq" data-u="p" data-v="1">${esc(food.pn)}</button><button class="chip" data-act="fq" data-u="p" data-v="2">2 ×</button>` : ''}<button class="chip" data-act="fq" data-u="g" data-v="50">50 ${esc(u)}</button><button class="chip" data-act="fq" data-u="g" data-v="100">100 ${esc(u)}</button><button class="chip" data-act="fq" data-u="g" data-v="200">200 ${esc(u)}</button></div>
    <div class="pv" id="fpv"></div>
    ${entry ? `<div class="grid2"><label class="f">Mahlzeit<select id="fmeal">${MEALS.map(x => `<option value="${x.k}" ${x.k === entry.m ? 'selected' : ''}>${x.n}</option>`).join('')}</select></label>${dayPick('id="fdate"')}</div>` : ''}
    <button class="btn pri full" style="margin-top:14px" data-act="savefood">${entry ? 'Speichern' : 'Hinzufügen'}</button>
    ${entry ? `<button class="btn full" style="margin-top:10px" data-act="savecopy">Als Kopie eintragen</button>` : ''}
    ${entry ? `<button class="btn dan full" style="margin-top:10px" data-act="delentry" data-id="${esc(entry.id)}">${ICON.trash}Eintrag löschen</button>` : ''}`;
  if (entry) openSheet('Eintrag bearbeiten', html); else $('#addbody').innerHTML = html, $('#addtabs').hidden = true;
  updPreview();
  setTimeout(() => { const i = $('#fqty'); if (i) { i.focus(); i.select(); } }, 40);
}
function fdGrams() { const F = UI.fd; const q = num($('#fqty')?.value); if (!(q >= 0)) return NaN; return F.unit === 'p' ? q * F.food.pg : q; }
function updPreview() {
  const F = UI.fd; const el = $('#fpv'); if (!F || !el) return;
  const g = fdGrams(); const x = (g || 0) / 100; const f = F.food;
  el.innerHTML = `<div class="k"><b class="num">${nf(Math.round(f.k * x))}</b><span>kcal${Number.isFinite(g) ? ' · ' + nf1(g) + ' ' + esc(f.u || 'g') : ''}</span></div><div><b class="num">${nf1(f.p * x)}</b><span>Eiweiß g</span></div><div><b class="num">${nf1(f.c * x)}</b><span>Kohlenh. g</span></div><div><b class="num">${nf1(f.f * x)}</b><span>Fett g</span></div>${known(f.fb) || known(f.su) ? `<p class="src" style="grid-column:1/-1;margin:0">${known(f.fb) ? 'Ballaststoffe ' + nf1(f.fb * x) + ' g' : ''}${known(f.fb) && known(f.su) ? ' · ' : ''}${known(f.su) ? 'Zucker ' + nf1(f.su * x) + ' g' : ''}</p>` : ''}`;
}
/* Kalorienrechner: Werte „pro 100 g“ von der Packung + gegessene Menge → Kalorien */
function calcForm() {
  return `<form id="calcf" class="stack" style="padding-top:8px" novalidate>
    <p class="hint" style="margin:0">Werte von der Packung („pro 100 g“) eintippen – Lightly rechnet aus, wie viel du gegessen hast.</p>
    <div class="grid3">
      <label class="f">kcal je 100<input name="k" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 450" autofocus></label>
      <label class="f">Gegessen<input name="g" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 35"></label>
      <label class="f">Einheit<select name="u"><option value="g">Gramm</option><option value="ml">Milliliter</option></select></label>
    </div>
    <div class="pv" id="calcpv" style="margin:0"></div>
    <details><summary class="small mute" style="font-weight:650;cursor:pointer;min-height:32px">Weitere Nährwerte je 100 (optional)</summary>
      <div class="grid3" style="margin-top:8px"><label class="f">Eiweiß (g)<input name="p" type="text" inputmode="decimal" autocomplete="off"></label><label class="f">Kohlenh. (g)<input name="c" type="text" inputmode="decimal" autocomplete="off"></label><label class="f">Fett (g)<input name="f" type="text" inputmode="decimal" autocomplete="off"></label></div>
      <div class="grid2" style="margin-top:8px"><label class="f">Ballaststoffe (g)<input name="fb" type="text" inputmode="decimal" autocomplete="off"></label><label class="f">davon Zucker (g)<input name="su" type="text" inputmode="decimal" autocomplete="off"></label></div></details>
    <label class="f">Bezeichnung (optional)<input name="n" type="text" maxlength="60" placeholder="z. B. Müsliriegel Nuss"></label>
    <label class="chk"><input type="checkbox" name="save"> Als eigenes Lebensmittel merken – nächstes Mal einfach suchen</label>
    <p class="err" id="calcf-err" role="alert"></p>
    <button class="btn pri full" type="submit">Eintragen</button>
  </form>`;
}
function calcVals(f) {
  const fd = new FormData(f);
  return {k: num(fd.get('k')), g: num(fd.get('g')), p: num(fd.get('p')), c: num(fd.get('c')), fat: num(fd.get('f')), fb: num(fd.get('fb')), su: num(fd.get('su')), u: fd.get('u') === 'ml' ? 'ml' : 'g', n: String(fd.get('n') || '').trim(), save: !!fd.get('save')};
}
function updCalc() {
  const f = $('#calcf'), el = $('#calcpv'); if (!f || !el) return;
  const v = calcVals(f); const x = (v.g > 0 ? v.g : 0) / 100;
  const ok = v.k >= 0 && v.k <= 950;
  const m = n => Number.isFinite(n) && n >= 0 ? nf1(n * x) : '–';
  el.innerHTML = `<div class="k"><b class="num">${ok && v.g > 0 ? nf(Math.round(v.k * x)) : '–'}</b><span>kcal${v.g > 0 ? ' für ' + nf1(v.g) + ' ' + v.u : ''}</span></div><div><b class="num">${m(v.p)}</b><span>Eiweiß g</span></div><div><b class="num">${m(v.c)}</b><span>Kohlenh. g</span></div><div><b class="num">${m(v.fat)}</b><span>Fett g</span></div>`;
}
function quickForm(e) {
  return `<form id="quickf" class="stack" style="padding-top:8px" novalidate>
    <p class="hint" style="margin:0">Für Restaurantbesuche oder wenn du die Kalorien schon kennst.</p>
    <label class="f">Bezeichnung<input name="n" type="text" maxlength="60" value="${esc(e ? e.n : '')}" placeholder="z. B. Mittagessen Kantine"></label>
    <label class="f">Kalorien (kcal)<input name="k" type="number" inputmode="numeric" min="0" max="10000" value="${esc(e ? e.k : '')}" required ${e ? '' : 'autofocus'}></label>
    <div class="grid3"><label class="f">Eiweiß (g)<input name="p" type="text" inputmode="decimal" autocomplete="off" value="${esc(e && e.p ? dv(e.p) : '')}" placeholder="optional"></label><label class="f">Kohlenh. (g)<input name="c" type="text" inputmode="decimal" autocomplete="off" value="${esc(e && e.c ? dv(e.c) : '')}" placeholder="optional"></label><label class="f">Fett (g)<input name="f" type="text" inputmode="decimal" autocomplete="off" value="${esc(e && e.f ? dv(e.f) : '')}" placeholder="optional"></label></div>
    ${e ? `<div class="grid2"><label class="f">Mahlzeit<select name="m">${MEALS.map(x => `<option value="${x.k}" ${x.k === e.m ? 'selected' : ''}>${x.n}</option>`).join('')}</select></label>${dayPick('name="d"')}</div><input type="hidden" name="id" value="${esc(e.id)}">` : ''}
    <p class="err" id="quickf-err" role="alert"></p>
    <button class="btn pri full" type="submit">${e ? 'Speichern' : 'Hinzufügen'}</button>
    ${e ? `<button class="btn full" type="button" data-act="quickcopy">Als Kopie eintragen</button>` : ''}
    ${e ? `<button class="btn dan full" type="button" data-act="delentry" data-id="${esc(e.id)}">${ICON.trash}Eintrag löschen</button>` : ''}
  </form>`;
}
function aiForm() {
  return `<form id="aif" class="stack" style="padding-top:8px" novalidate>
    <label class="f">Was hast du gegessen?<textarea name="t" id="aitext" maxlength="600" placeholder="z. B. Teller Spaghetti Bolognese mit Parmesan, dazu eine Apfelschorle">${esc(UI.ai ? UI.ai.text : '')}</textarea></label>
    ${UI.img ? `<label class="btn" style="cursor:pointer"><span id="aiimgl">${UI.ai && UI.ai.file ? 'Foto: ' + esc(UI.ai.file.name) : 'Foto vom Teller hinzufügen'}</span><input type="file" id="aiimg" accept="${esc((UI.img.mediaTypes || ['image/jpeg', 'image/png', 'image/webp']).join(','))}" class="sr"></label>` : ''}
    <button class="btn pri full" type="submit" id="aigo">Nährwerte schätzen</button>
    <p class="hint" style="margin:0">Claude zerlegt die Mahlzeit in Bestandteile und schätzt Mengen und Nährwerte. Du kannst alles prüfen und anpassen, bevor es eingetragen wird. Nutzt dein Claude-Kontingent.</p>
  </form><div id="aiout"></div>`;
}
async function runAI(form) {
  const text = String(new FormData(form).get('t') || '').trim();
  const file = UI.ai && UI.ai.file;
  if (!text && !file) { $('#aiout').innerHTML = '<p class="err">Beschreibe die Mahlzeit oder füge ein Foto hinzu.</p>'; return; }
  const ctl = new AbortController();
  UI.ai = {...(UI.ai || {}), text, ctl, items: null};
  const out = $('#aiout');
  out.innerHTML = `<div class="card" style="margin-top:12px;display:flex;align-items:center;gap:12px"><span style="flex:1">Claude schätzt die Nährwerte …</span><button class="btn" type="button" id="aistop">Stopp</button></div>`;
  $('#aistop').onclick = () => ctl.abort();
  $('#aigo').disabled = true;
  const prompt = `Du bist eine erfahrene Ernährungsberaterin in Deutschland. Schätze die Nährwerte dieser Mahlzeit${file ? ' (Foto liegt bei)' : ''} so realistisch wie möglich.
Beschreibung der Person: """${text || '(keine Beschreibung – nur das Foto)'}"""
Regeln:
- Zerlege die Mahlzeit in einzelne Bestandteile (Lebensmittel, Soßen, Getränke).
- Ohne Mengenangabe nimm übliche Portionsgrößen in Deutschland an.
- Zubereitungsfett (Öl, Butter) als eigene Position aufführen, wenn es wahrscheinlich verwendet wurde.
- Alle Werte gelten für die geschätzte Menge, NICHT pro 100 g.
- Namen kurz und auf Deutsch.
Antworte ausschließlich mit JSON in genau diesem Format:
{"items":[{"name":"Spaghetti, gekocht","grams":250,"kcal":375,"protein":13,"carbs":75,"fat":2}],"hinweis":"ein kurzer Satz, was am unsichersten ist"}`;
  try {
    const opts = {signal: ctl.signal};
    if (file) opts.images = [file];
    const res = await UI.sample.json(prompt, opts);
    const items = (res && Array.isArray(res.items) ? res.items : []).map(i => ({
      n: String(i.name || 'Unbekannt').slice(0, 60), g: Math.max(1, num(i.grams) || 100), k: Math.max(0, num(i.kcal) || 0),
      p: Math.max(0, num(i.protein) || 0), c: Math.max(0, num(i.carbs) || 0), f: Math.max(0, num(i.fat) || 0), on: true
    })).filter(i => i.k >= 0).slice(0, 15);
    if (!items.length) throw {code: 'empty_completion'};
    items.forEach(i => { i.g0 = i.g; });
    UI.ai.items = items; UI.ai.note = res && res.hinweis ? String(res.hinweis).slice(0, 240) : '';
    renderAIResult();
  } catch (e) {
    const code = e && e.code;
    const msg = {cancelled: '', not_granted: 'Die KI-Schätzung wurde nicht erlaubt.', sampling_disabled: 'Claude ist für dieses Konto nicht verfügbar.', rate_limited: 'Gerade zu viele Anfragen – bitte später erneut versuchen.', image_rejected: 'Dieses Foto konnte nicht verarbeitet werden. Probier ein anderes.', refused: 'Diese Anfrage konnte nicht beantwortet werden. Formuliere sie anders.', invalid_json: 'Die Antwort war unvollständig. Bitte noch einmal versuchen.', session_expired: 'Bitte melde dich bei Claude neu an.'}[code] ?? 'Das hat nicht geklappt. Bitte noch einmal versuchen.';
    if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(code)) UI.sample = null;
    if (code === 'images_unavailable') UI.img = null;
    if ($('#aiout')) $('#aiout').innerHTML = msg ? `<p class="err" style="margin-top:12px">${esc(msg)}</p>` : '';
  }
  if ($('#aigo')) $('#aigo').disabled = false;
}
function renderAIResult() {
  const A = UI.ai; const out = $('#aiout'); if (!A || !A.items || !out) return;
  const sel = A.items.filter(i => i.on);
  const tk = Math.round(sel.reduce((s, i) => s + i.k * i.g / i.g0, 0));
  out.innerHTML = `<div style="margin-top:14px">
    <div class="ch"><h3>Schätzung</h3><span class="num" style="font-size:18px">${nf(tk)} kcal</span></div>
    ${A.items.map((i, n) => `<div class="ai-row"><input type="checkbox" data-ai="on" data-i="${n}" ${i.on ? 'checked' : ''} aria-label="${esc(i.n)} übernehmen"><span>${esc(i.n)}</span><input type="number" inputmode="decimal" data-ai="g" data-i="${n}" value="${esc(Math.round(i.g))}" aria-label="Menge in Gramm für ${esc(i.n)}"><span class="num">${nf(Math.round(i.k * i.g / i.g0))}</span></div>`).join('')}
    <p class="hint">Menge in g anpassen – die Werte rechnen sich mit. ${A.note ? 'Hinweis: ' + esc(A.note) : ''}</p>
    <button class="btn pri full" style="margin-top:12px" data-act="aiadd" ${sel.length ? '' : 'disabled'}>${sel.length} ${sel.length === 1 ? 'Eintrag' : 'Einträge'} hinzufügen</button>
  </div>`;
}

/* ---------- weitere Sheets ---------- */
function openMealMenu(m) {
  const p = act(); const day = peekDay(p.id, UI.date);
  const cur = day.e.filter(e => e.m === m);
  const prev = peekDay(p.id, addDays(UI.date, -1)).e.filter(e => e.m === m);
  openSheet(esc(mealName(m)), `<div class="stack" style="padding-top:4px">
    <button class="btn full" data-act="copyprev" data-m="${m}" ${prev.length ? '' : 'disabled'}>Von gestern übernehmen${prev.length ? ' (' + prev.length + ', ' + nf(Math.round(totals(prev).k)) + ' kcal)' : ''}</button>
    <button class="btn full" data-act="copymeal" data-m="${m}" ${cur.length ? '' : 'disabled'}>Mahlzeit kopieren …</button>
    <button class="btn full" data-act="savetpl" data-m="${m}" ${cur.length ? '' : 'disabled'}>Als Vorlage speichern</button>
    <button class="btn dan full" data-act="clearmeal" data-m="${m}" ${cur.length ? '' : 'disabled'}>${ICON.trash}Mahlzeit leeren</button></div>`);
}
function openActivity() {
  const p = act(); const kg = kgOf(p, UI.date);
  openSheet('Aktivität eintragen', `<form id="actf" class="stack" style="padding-top:4px" novalidate>
    <label class="f">Aktivität<select name="a" id="acta">${ACTS.map(([n, m], i) => `<option value="${i}">${n}</option>`).join('')}<option value="x">Eigene (kcal direkt eingeben)</option></select></label>
    <div class="grid2"><label class="f">Dauer (Minuten)<input name="min" id="actmin" type="number" inputmode="numeric" min="1" max="600" value="30"></label>
    <label class="f">Verbrannt (kcal)<input name="k" id="actk" type="number" inputmode="numeric" min="0" max="5000"></label></div>
    <p class="hint" style="margin:0" id="acthint">Berechnet aus deinem Gewicht (${nf1(kg)} kg). Du kannst den Wert überschreiben, z. B. mit dem deiner Fitness-Uhr.</p>
    <p class="err" id="actf-err" role="alert"></p>
    <button class="btn pri full" type="submit">Eintragen</button></form>`);
  updAct();
}
function updAct() {
  const p = act(); const kg = kgOf(p, UI.date);
  const a = $('#acta')?.value, min = num($('#actmin')?.value);
  if (a === undefined) return;
  if (a === 'x') { $('#actmin').closest('label').hidden = true; $('#acthint').textContent = 'Trag die verbrannten Kalorien direkt ein.'; return; }
  $('#actmin').closest('label').hidden = false;
  const met = ACTS[+a][1];
  $('#actk').value = min > 0 ? Math.round((met - 1) * kg * min / 60) : '';
}
function openFoodForm(from, ean, name, id) {
  const ex = id ? S.foods.find(x => x.id === id && !x.rec) : null;
  if (ex && ex.ean) ean = ex.ean;
  const keep = from === 'add' ? (UI.add ? UI.add.m : UI.fd ? UI.fd.m : null) : null;
  const v = k => ex && ex[k] != null && ex[k] !== '' && !(k === 'pg' && !ex.pg) ? esc(dv(ex[k])) : '';
  openSheet(ex ? 'Werte korrigieren' : 'Eigenes Lebensmittel', `<form id="foodf" class="stack" style="padding-top:4px" novalidate data-from="${esc(from || '')}" data-m="${esc(keep || '')}">
    <p class="hint" style="margin:0">${ex ? 'Werte mit der Verpackung vergleichen und korrigieren („Nährwerte pro 100 g“). Bereits eingetragene Mahlzeiten bleiben unverändert.' : 'Werte von der Verpackung übernehmen („Nährwerte pro 100 g“).'}${ean && !ex ? ' Barcode ' + esc(ean) + ' wird mitgespeichert – beim nächsten Scan erkennt die App das Produkt sofort.' : ''}</p>
    ${ean ? `<input type="hidden" name="ean" value="${esc(ean)}">` : ''}${ex ? `<input type="hidden" name="fid" value="${esc(ex.id)}">` : ''}
    <label class="f">Name<input name="n" type="text" maxlength="70" required ${ex ? '' : 'autofocus'} value="${esc(ex ? ex.n : name || '')}" placeholder="z. B. Proteinjoghurt Vanille"></label>
    <div class="grid2"><label class="f">Kalorien je 100 (kcal)<input name="k" type="text" inputmode="decimal" autocomplete="off" required value="${v('k')}"></label>
    <label class="f">Einheit<select name="u"><option value="g">Gramm (fest)</option><option value="ml" ${ex && ex.u === 'ml' ? 'selected' : ''}>Milliliter (flüssig)</option></select></label></div>
    <div class="grid3"><label class="f">Eiweiß (g)<input name="p" type="text" inputmode="decimal" autocomplete="off" value="${v('p')}"></label><label class="f">Kohlenh. (g)<input name="c" type="text" inputmode="decimal" autocomplete="off" value="${v('c')}"></label><label class="f">Fett (g)<input name="f" type="text" inputmode="decimal" autocomplete="off" value="${v('f')}"></label></div>
    <div class="grid2"><label class="f">Ballaststoffe (g)<input name="fb" type="text" inputmode="decimal" autocomplete="off" placeholder="optional" value="${v('fb')}"></label><label class="f">davon Zucker (g)<input name="su" type="text" inputmode="decimal" autocomplete="off" placeholder="optional" value="${v('su')}"></label></div>
    <div class="grid2"><label class="f">Portion (optional)<input name="pn" type="text" maxlength="30" placeholder="z. B. 1 Becher" value="${ex && ex.pg ? esc(ex.pn) : ''}"></label><label class="f">Portion in g/ml<input name="pg" type="text" inputmode="decimal" autocomplete="off" placeholder="z. B. 150" value="${v('pg')}"></label></div>
    <p class="err" id="foodf-err" role="alert"></p>
    <button class="btn pri full" type="submit">Speichern</button>
    ${ex ? `<button class="btn dan full" type="button" data-act="delfood" data-id="${esc(ex.id)}">${ICON.trash}Löschen</button>` : ''}</form>`);
}
function openProfiles() {
  const rows = S.profiles.map(q => `<button class="fitem" data-act="switch" data-id="${esc(q.id)}"><span class="fi-n">${esc(q.name)}${q.id === S.active ? '<span class="tag">aktiv</span>' : ''}</span><span class="fi-m">${nf(planFor(q).target)} kcal pro Tag</span><span class="fi-k">${ICON.r.replace('<svg', '<svg width="20" height="20"')}</span></button>`).join('');
  openSheet('Wer isst gerade?', rows + `<button class="add" data-act="newprofile">${ICON.plus}Person hinzufügen</button>`);
}

/* ---------- Einführung (einmal pro Gerät, später unter „Familie“ wieder aufrufbar) ---------- */
const INTRO = [
  ['scan', 'Essen eintragen', 'Tippe bei einer Mahlzeit auf „Hinzufügen“. Dann suchen, den <b>Barcode scannen</b> oder Häufiges mit <b>+</b> direkt übernehmen. Selbst Gekochtes legst du einmal als Rezept an.'],
  ['scale', 'Regelmäßig wiegen', '2–3× pro Woche morgens nach dem Aufstehen. Daraus lernt Lightly nach 2–3 Wochen deinen <b>echten Kalorienbedarf</b> – genauer als jede Formel.'],
  ['share', 'Sicherung nicht vergessen', 'Deine Daten liegen nur auf diesem Handy. Alle zwei Wochen erinnert Lightly dich: über <b>„Sicherung teilen“</b> z. B. per WhatsApp an dich selbst schicken.']];
function maybeIntro() {
  if (VIEWPREF.intro === '1' || !act() || UI.view !== 'heute' || !sheet.hidden) return;
  VIEWPREF.intro = '1'; try { localStorage.setItem('leichter.view', JSON.stringify(VIEWPREF)); } catch (e) {}
  openIntro(0);
}
function openIntro(i) {
  const [ic, h, t] = INTRO[i];
  const icon = ic === 'scale' ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 9.5a5 5 0 0 1 8 0"/><path d="M12 9.5l1.6-2"/></svg>' : ICON[ic];
  openSheet(`${i + 1} von ${INTRO.length}`, `<div class="intro">
    <div class="intro-i">${icon}</div><h2>${h}</h2><p>${t}</p>
    <div class="intro-d" aria-hidden="true">${INTRO.map((_, j) => `<i class="${j === i ? 'on' : ''}"></i>`).join('')}</div>
    <div class="grid2"><button class="btn" data-act="introdone">Überspringen</button><button class="btn pri" data-act="intronext" data-i="${i + 1}" autofocus>${i + 1 < INTRO.length ? 'Weiter' : 'Los geht’s'}</button></div></div>`);
}

/* ---------- Rezepte ---------- */
function openRecipe(id, back) {
  const f = id ? S.foods.find(x => x.id === id && x.rec) : null;
  UI.rec = f ? {id: f.id, n: f.n, items: clone(f.rec.items), portions: f.rec.portions || 1, cooked: f.rec.cooked || '', back} : {id: null, n: '', items: [], portions: 4, cooked: '', back};
  openRecipeSheet();
}
function recCalc(R) {
  const t = totals(R.items);
  const raw = R.items.reduce((s, e) => s + (e.g || 0), 0);
  const cooked = num(R.cooked);
  const weight = cooked > 0 ? cooked : raw;
  const por = Math.max(1, Math.round(num(R.portions) || 1));
  return {t, raw, weight, por, perPor: t.k / por, per100: weight > 0 ? t.k * 100 / weight : 0};
}
function openRecipeSheet() {
  const R = UI.rec; if (!R) return;
  UI.add = null; UI.fd = null;
  openSheet(R.id ? 'Rezept bearbeiten' : 'Neues Rezept', `<div class="stack" style="padding-top:4px" id="recbox"></div>`);
  renderRecipe();
}
function renderRecipe() {
  const R = UI.rec; const box = $('#recbox'); if (!R || !box) return;
  const c = recCalc(R);
  box.innerHTML = `<label class="f">Name des Gerichts<input data-rf="n" type="text" maxlength="50" value="${esc(R.n)}" placeholder="z. B. Mamas Lasagne"></label>
    <div><p class="small mute" style="font-weight:650">Zutaten (roh, für den ganzen Topf)</p>
      ${R.items.length ? `<ul class="list">${R.items.map((e, i) => `<li><div class="grow"><b>${esc(e.n)}</b><span>${esc(amountLabel(e))} · ${nf(e.k)} kcal</span></div><button class="ibtn" data-act="recdel" data-i="${i}" aria-label="${esc(e.n)} entfernen">${ICON.trash}</button></li>`).join('')}</ul>` : '<p class="hint">Noch keine Zutaten.</p>'}
      <button class="add" data-act="recadd">${ICON.plus}Zutat hinzufügen</button></div>
    <div class="grid2">
      <label class="f">Portionen<input data-rf="portions" type="number" inputmode="numeric" min="1" max="50" value="${esc(R.portions)}"></label>
      <label class="f">Gewicht fertig (g)<input data-rf="cooked" type="text" inputmode="decimal" autocomplete="off" value="${esc(dv(R.cooked))}" placeholder="optional"></label>
    </div>
    <p class="hint" style="margin:0">Das fertige Gewicht ist optional: Topf mit Inhalt wiegen, minus leerer Topf. Dann kannst du später auch einzelne Gramm eintragen, weil beim Kochen Wasser verdampft oder aufgenommen wird.</p>
    <div class="pv" id="recpv" style="margin:0">${recPreview(c)}</div>
    <button class="btn pri full" data-act="recsave" ${R.items.length ? '' : 'disabled'}>Rezept speichern</button>
    ${R.id ? `<button class="btn dan full" data-act="recremove">${ICON.trash}Rezept löschen</button>` : ''}`;
}
function recPreview(c) {
  return `<div class="k"><b class="num">${nf(Math.round(c.perPor))}</b><span>kcal pro Portion</span></div><div><b class="num">${nf(Math.round(c.per100))}</b><span>kcal / 100 g</span></div><div><b class="num">${nf(Math.round(c.t.k))}</b><span>kcal gesamt</span></div><div><b class="num">${nf(Math.round(c.weight))}</b><span>g gesamt</span></div>`;
}
function saveRecipe() {
  const R = UI.rec; if (!R || !R.items.length) return;
  const n = String(R.n || '').trim();
  if (!n) { toast('Bitte dem Rezept einen Namen geben.'); const i = $('[data-rf="n"]'); i && i.focus(); return; }
  const c = recCalc(R);
  if (!(c.weight > 0)) { toast('Bitte Mengen in Gramm angeben.'); return; }
  const x = 100 / c.weight;
  const food = {id: R.id || 'r' + newId(), n, k: Math.round(c.t.k * x), p: r1(c.t.p * x), c: r1(c.t.c * x), f: r1(c.t.f * x), u: 'g', pn: '1 Portion', pg: r1(c.weight / c.por),
    rec: {items: R.items, portions: c.por, cooked: num(R.cooked) > 0 ? r1(num(R.cooked)) : null}};
  if (c.t.k > 0 && c.t.fbK >= c.t.k - 0.5) food.fb = r1(c.t.fb * x);
  if (c.t.k > 0 && c.t.suK >= c.t.k - 0.5) food.su = r1(c.t.su * x);
  const i = S.foods.findIndex(f => f.id === food.id);
  if (i >= 0) S.foods[i] = food; else S.foods.unshift(food);
  const back = R.back; UI.rec = null;
  commit();
  if (back) { openAdd(back); UI.add.tab = 'eigene'; renderAdd(); openFood({...food, own: true}, back); }
  else closeSheet();
  toast(`Rezept „${n}“ gespeichert · ${nf(Math.round(c.perPor))} kcal pro Portion`);
}
function closeOrBack() {
  if (UI.add && UI.add.m === 'rec' && UI.rec) { stopScan(); openRecipeSheet(); return; }
  closeSheet();
}

/* ================= Aktionen ================= */
/* Tag-Auswahl für Verschieben/Kopieren: bis 7 Tage in die Zukunft (z. B. Frühstück für morgen vorbereiten) */
const dayPick = (attr, val = UI.date) => `<label class="f">Tag<input ${attr} type="date" value="${val}" max="${addDays(today(), 7)}"></label>`;
const pickedDay = v => /^\d{4}-\d{2}-\d{2}$/.test(v || '') && v <= addDays(today(), 7) && v >= '2000-01-01' ? v : UI.date;
const dayName = d => d === today() ? 'heute' : d === addDays(today(), -1) ? 'gestern' : d === addDays(today(), 1) ? 'morgen' : dLabel(d);
// Eintrag auf einen (anderen) Tag legen; copy = Original bleibt
function placeEntry(e, oldId, toDate, copy) {
  const p = act(); const from = UI.date;
  if (copy) e = {...e, id: newId()};
  else if (oldId && toDate !== from) { const d = getDay(p.id, from); const i = d.e.findIndex(x => x.id === oldId); if (i >= 0) d.e.splice(i, 1); }
  const tgt = getDay(p.id, toDate);
  const j = tgt.e.findIndex(x => x.id === e.id); if (j >= 0) tgt.e[j] = e; else tgt.e.push(e);
  commit([...new Set([monthKey(p.id, from), monthKey(p.id, toDate)])]);
  return e;
}
function upsertEntry(e) {
  const p = act(); const day = getDay(p.id, UI.date);
  const i = day.e.findIndex(x => x.id === e.id);
  if (i >= 0) day.e[i] = e; else day.e.push(e);
  commit([monthKey(p.id, UI.date)]);
}
function findEntry(id) { const p = act(); const day = peekDay(p.id, UI.date); return day.e.find(e => e.id === id); }
function removeEntry(id) {
  const p = act(); const day = getDay(p.id, UI.date);
  const i = day.e.findIndex(x => x.id === id); if (i < 0) return;
  const [e] = day.e.splice(i, 1); const date = UI.date;
  commit([monthKey(p.id, date)]);
  toast(`„${e.n}“ gelöscht`, () => { getDay(p.id, date).e.splice(i, 0, e); commit([monthKey(p.id, date)]); });
}
function setField(f, v) {
  const p = act(); if (!p) return;
  const y = new Date().getFullYear();
  const bad = () => { toast('Bitte einen gültigen Wert eingeben.'); render(); };
  if (f === 'name') { v = String(v).trim().slice(0, 30); if (!v) return bad(); p.name = v; }
  else if (f === 'sex') { if (!['m', 'w', 'd'].includes(v)) return; p.sex = v; }
  else if (f === 'by') { v = Math.round(num(v)); if (!(v >= 1920 && v <= y - 5)) return bad(); p.by = v; if (y18(p)) p.goal = 'keep'; }
  else if (f === 'height') { v = num(v); if (!(v >= 100 && v <= 230)) return bad(); p.height = r1(v); }
  else if (f === 'kg') { v = num(v); if (!(v >= 30 && v <= 300)) return bad(); addWeight(today(), v, null, true); return; }
  else if (f === 'pal') { v = num(v); if (!PALS.find(x => x[0] === v)) return; p.pal = v; }
  else if (f === 'bf') { v = num(v); p.bf = v >= 3 && v <= 70 ? r1(v) : null; if (!p.bf && p.formula === 'katch') p.formula = 'mifflin'; }
  else if (f === 'formula') { if (!FORMULAS[v]) return; p.formula = v; }
  else if (f === 'goal') { if (!['lose', 'keep', 'gain'].includes(v)) return; if (y18(p) && v !== 'keep') return; if (v === 'lose' && p.goal !== 'lose') p.dietStart = today(); p.goal = v; if (v === 'gain' && p.pace > 0.5) p.pace = 0.5; }
  else if (f === 'pace') { v = num(v); if (!(v > 0 && v <= 1)) return; p.pace = v; }
  else if (f === 'targetKg') { v = num(v); p.targetKg = v >= 30 && v <= 300 ? r1(v) : null; }
  else if (f === 'credit') { v = num(v); if (![0, 0.5, 1].includes(v)) return; p.credit = v; }
  else if (f === 'water') { v = num(v); p.water = v > 0 ? v : null; }
  else if (f === 'glass') { v = num(v); if (!(v > 0)) return; p.glass = v; }
  else if (f === 'adaptive') { p.adaptive = v === '1' || v === true; }
  else return;
  commit();
}
function addWeight(d, kg, waist, silent) {
  const p = act(); const arr = S.weights[p.id] || (S.weights[p.id] = []);
  const i = arr.findIndex(x => x.d === d);
  const o = {d, kg: r1(kg)}; if (waist) o.waist = r1(waist); else if (i >= 0 && arr[i].waist) o.waist = arr[i].waist;
  if (i >= 0) arr[i] = o; else arr.push(o);
  arr.sort((a, b) => a.d < b.d ? -1 : 1);
  commit();
  if (!silent) toast(`${nf(kg, 1)} kg gespeichert – Tagesziel jetzt ${nf(planFor(p).target)} kcal`);
}
function markBackup() { S.lastBackup = Date.now(); commit(); }
function backupDue() {
  if (cloud.on || !S.profiles.length) return false;
  const since = S.lastBackup || Math.min(...S.profiles.map(q => pISO(q.created || today()).getTime()));
  return Date.now() - since > 14 * 864e5;
}
function exportData() { return JSON.stringify({app: 'leichter', v: 1, exportiert: new Date().toISOString(), data: S}, null, 1); }
async function doExport() {
  const name = 'lightly-sicherung-' + today() + '.json';
  const data = exportData();
  if (UI.dl) {
    try { await UI.dl.save({filename: name, data}); markBackup(); toast('Sicherung gespeichert'); return; }
    catch (e) { if (e && e.code === 'declined') return; if (!(e && ['unavailable', 'not_granted', 'capability_disabled', 'capability_removed', 'host_unavailable'].includes(e.code))) { toast('Speichern hat nicht geklappt – nutze „Kopieren“.'); return; } UI.dl = null; }
  }
  if (!window.claude) {
    try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], {type: 'application/json'})); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); markBackup(); toast('Sicherung heruntergeladen'); return; } catch (e) {}
  }
  toast('Download hier nicht möglich – nutze „Kopieren“.');
}
/* Teilen-Menü (Android): Google Drive, WhatsApp, Mail … – Chrome teilt kein .json, daher als .txt (Inhalt bleibt JSON) */
function canShareFile() {
  try { return !window.claude && !!navigator.canShare && navigator.canShare({files: [new File(['{}'], 'test.txt', {type: 'text/plain'})]}); } catch (e) { return false; }
}
async function shareBackup() {
  const file = new File([exportData()], 'lightly-sicherung-' + today() + '.txt', {type: 'text/plain'});
  try {
    await navigator.share({files: [file], title: 'Lightly-Sicherung', text: 'Lightly-Sicherung vom ' + dLabel(today()) + ' – zum Wiederherstellen in Lightly unter „Familie → Sicherung laden“ auswählen.'});
    markBackup(); toast('Sicherung geteilt');
  } catch (e) {
    if (e && e.name === 'AbortError') return;
    doExport();
  }
}
function importText(txt) {
  let o; try { o = JSON.parse(txt); } catch (e) { toast('Die Datei ist keine gültige Lightly-Sicherung.'); return; }
  const d = sanitize(o && o.data ? o.data : o);
  if (!d) { toast('Die Datei ist keine gültige Lightly-Sicherung.'); return; }
  confirmSheet('Sicherung laden?', `Die Sicherung enthält ${d.profiles.length} ${d.profiles.length === 1 ? 'Profil' : 'Profile'}. Alle aktuellen Daten auf diesem Gerät werden dadurch ersetzt.`, 'Ersetzen & laden', () => {
    const oldKeys = cloud.on ? new Set([...cloud.known, ...allKeys()]) : new Set();
    S = d; UI.date = today();
    if (cloud.on) for (const k of oldKeys) cloud.dirty.add(k);
    commit([...allKeys()]); toast('Sicherung geladen');
  });
}
function makeDemo() {
  let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const t = today();
  const p = createProfile({name: 'Beispiel', sex: 'w', by: new Date().getFullYear() - 38, height: 168, kg: 79.4, pal: 1.4, goal: 'lose', targetKg: 68});
  p.created = addDays(t, -42);
  const ws = [];
  for (let i = 42; i >= 0; i -= 1 + Math.floor(rnd() * 3)) ws.push({d: addDays(t, -i), kg: r1(79.4 - (42 - i) * 0.072 + (rnd() - 0.5) * 0.8)});
  if (ws[ws.length - 1].d !== t) ws.push({d: t, kg: r1(79.4 - 42 * 0.072 + 0.1)});
  ws[ws.length - 1].waist = 89;
  S.weights[p.id] = ws;
  const F = n => FOOD_BY['n:' + n];
  const menus = {
    f: [[['Haferflocken', 50], ['Fettarme Milch 1,5 %', 200], ['Banane', 120]], [['Vollkornbrot', 100], ['Frischkäse light', 40], ['Tomate', 80], ['Kaffee (schwarz)', 150]], [['Skyr', 150], ['Heidelbeeren', 125], ['Müsli (ohne Zuckerzusatz)', 30]]],
    m: [[['Hähnchenbrust (gebraten)', 130], ['Reis (gekocht)', 180], ['Brokkoli', 200]], [['Spaghetti Bolognese', 400], ['Blattsalat', 80], ['Salatdressing (Fertig)', 15]], [['Linseneintopf', 350], ['Vollkornbrötchen', 60]]],
    a: [[['Vollkornbrot', 100], ['Gouda', 25], ['Kochschinken', 40], ['Salatgurke', 100]], [['Lachs (roh)', 125], ['Kartoffeln (gekocht)', 200], ['Grüne Bohnen', 150]], [['Rührei', 120], ['Vollkorntoast', 56], ['Paprika', 150]]],
    s: [[['Apfel', 160]], [['Mandeln', 25]], [['Zartbitterschokolade 70 %', 25], ['Cappuccino', 200]]]
  };
  for (let i = 6; i >= 0; i--) {
    const d = addDays(t, -i); const day = getDay(p.id, d);
    for (const m of ['f', 'm', 'a', 's']) {
      if (i === 0 && (m === 'a' || m === 's')) continue;
      const opt = menus[m][Math.floor(rnd() * menus[m].length)];
      for (const [n, g] of opt) { const f = F(n); if (f) day.e.push(mkEntry(f, g, m)); }
    }
    day.w = i === 0 ? 4 : 6 + Math.floor(rnd() * 4);
    if (i % 3 === 1) day.a.push({id: newId(), n: 'Zügiges Gehen (5–6 km/h)', min: 45, k: Math.round(3.3 * 77 * 0.75)});
  }
  S.tpl.push({id: newId(), n: 'Mein Haferfrühstück', items: menus.f[0].map(([n, g]) => mkEntry(F(n), g, 'f'))});
}

const ACT = {
  go: b => { if (location.hash.slice(1) === b.dataset.v) route(); else location.hash = b.dataset.v; },
  close: () => closeOrBack(),
  newrecipe: b => openRecipe(null, b.dataset.m || null),
  editrecipe: b => openRecipe(b.dataset.id, null),
  recadd: () => openAdd('rec'),
  recdel: b => { UI.rec.items.splice(+b.dataset.i, 1); renderRecipe(); },
  recsave: () => saveRecipe(),
  recremove: () => { const R = UI.rec; const i = S.foods.findIndex(f => f.id === R.id); if (i < 0) return; const [f] = S.foods.splice(i, 1); UI.rec = null; commit(); closeSheet(); toast(`Rezept „${f.n}“ gelöscht`, () => { S.foods.splice(i, 0, f); commit(); }); },
  day: b => { const n = +b.dataset.n; const d = addDays(UI.date, n); if (d > today()) return; UI.date = d; render(); },
  today: () => { UI.date = today(); render(); },
  add: b => openAdd(b.dataset.m),
  addtab: b => { if (b.dataset.v === '_back') { closeOrBack(); return; } UI.add.tab = b.dataset.v; renderAdd(); },
  addback: () => { $('#addtabs').hidden = false; UI.fd = null; renderAdd(); },
  cat: b => { UI.add.q = '#' + b.dataset.v; renderAdd(); },
  pickfood: b => { const f = findFood(b.dataset.fid); if (f) openFood(f, UI.add.m); },
  fq: b => { UI.fd.unit = b.dataset.u; $('#funit').value = b.dataset.u; $('#fqty').value = dv(b.dataset.v); updPreview(); },
  savefood: () => {
    const F = UI.fd; const g = fdGrams();
    if (!(g > 0)) { toast('Bitte eine Menge eingeben.'); return; }
    if (g > 10000) { toast('Die Menge ist sehr groß – bitte prüfen.'); return; }
    const m = F.entry ? $('#fmeal').value : F.m;
    if (!F.entry) keepFood(F.food);
    const e = mkEntry(F.food, g, m);
    if (m === 'rec' && UI.rec) { UI.rec.items.push(e); openRecipeSheet(); toast(`${e.n} zum Rezept hinzugefügt`); return; }
    if (F.entry) {
      e.id = F.entry.id; e.fid = F.entry.fid; e.n = F.entry.n;
      const d = pickedDay($('#fdate')?.value);
      placeEntry(e, F.entry.id, d, false); closeSheet();
      if (d !== UI.date) toast(`${e.n} verschoben auf ${dayName(d)}`);
      return;
    }
    upsertEntry(e); closeSheet();
    toast(`${e.n} · ${nf(e.k)} kcal eingetragen`);
  },
  savecopy: () => {
    const F = UI.fd; const g = fdGrams(); if (!F || !F.entry) return;
    if (!(g > 0)) { toast('Bitte eine Menge eingeben.'); return; }
    const e = mkEntry(F.food, g, $('#fmeal').value); e.fid = F.entry.fid; e.n = F.entry.n;
    const d = pickedDay($('#fdate')?.value);
    placeEntry(e, null, d, true); closeSheet(); toast(`${e.n} kopiert nach ${dayName(d)} · ${mealName(e.m)}`);
  },
  quickcopy: () => {
    const f = $('#quickf'); if (!f) return; const fd = new FormData(f); const k = num(fd.get('k'));
    if (!(k >= 0 && k <= 10000)) { $('#quickf-err').textContent = 'Bitte die Kalorien eingeben.'; return; }
    const e = {id: newId(), m: fd.get('m') || 's', n: String(fd.get('n') || '').trim() || 'Schnelleintrag', g: null, per: null, fid: null, k: Math.round(k), p: r1(num(fd.get('p')) || 0), c: r1(num(fd.get('c')) || 0), f: r1(num(fd.get('f')) || 0)};
    const d = pickedDay(fd.get('d'));
    placeEntry(e, null, d, true); closeSheet(); toast(`${e.n} kopiert nach ${dayName(d)} · ${mealName(e.m)}`);
  },
  editentry: b => {
    const e = findEntry(b.dataset.id); if (!e) return;
    if (e.per && e.g != null) openFood({id: e.fid, n: e.n, k: e.per.k, p: e.per.p, c: e.per.c, f: e.per.f, fb: e.per.fb, su: e.per.su, pn: e.pn, pg: e.pg, u: e.u || 'g'}, e.m, e);
    else openSheet('Eintrag bearbeiten', quickForm(e));
  },
  delentry: b => { closeSheet(); removeEntry(b.dataset.id); },
  usetpl: b => {
    const t = S.tpl.find(x => x.id === b.dataset.id); if (!t) return;
    const p = act(); const day = getDay(p.id, UI.date); const m = UI.add.m;
    for (const it of t.items) day.e.push({...clone(it), id: newId(), m});
    commit([monthKey(p.id, UI.date)]); closeSheet(); toast(`„${t.n}“ eingetragen · ${nf(Math.round(totals(t.items).k))} kcal`);
  },
  favtoggle: b => {
    const F = UI.fd; if (!F) return;
    const on = toggleFav(F.food, fdGrams());
    b.setAttribute('aria-pressed', on); b.innerHTML = on ? ICON.starf : ICON.star; b.setAttribute('aria-label', on ? 'Aus Favoriten entfernen' : 'Als Favorit merken');
    toast(on ? `${F.food.n} ist jetzt Favorit (${nf1(fdGrams() > 0 ? fdGrams() : F.food.pg || 100)} ${F.food.u || 'g'})` : `${F.food.n} aus Favoriten entfernt`);
  },
  delfav: b => { const i = +b.dataset.i; const [f] = S.fav.splice(i, 1); commit(); toast(`„${f.n}“ aus Favoriten entfernt`, () => { S.fav.splice(i, 0, f); commit(); }); },
  mealmenu: b => openMealMenu(b.dataset.m),
  copymeal: b => {
    const m = b.dataset.m; const cur = peekDay(act().id, UI.date).e.filter(e => e.m === m);
    const next = addDays(UI.date, 1) <= addDays(today(), 7) ? addDays(UI.date, 1) : UI.date;
    openSheet(`${esc(mealName(m))} kopieren`, `<form id="copymf" class="stack" style="padding-top:4px" novalidate data-m="${m}">
      <p class="hint" style="margin:0">${cur.length} ${cur.length === 1 ? 'Eintrag' : 'Einträge'} · ${nf(Math.round(totals(cur).k))} kcal</p>
      <div class="grid2">${dayPick('name="d"', next)}<label class="f">Mahlzeit<select name="m">${MEALS.map(x => `<option value="${x.k}" ${x.k === m ? 'selected' : ''}>${x.n}</option>`).join('')}</select></label></div>
      <button class="btn pri full" type="submit">Kopieren</button></form>`);
  },
  copyprev: b => {
    const p = act(); const m = b.dataset.m; const prev = peekDay(p.id, addDays(UI.date, -1)).e.filter(e => e.m === m);
    const day = getDay(p.id, UI.date); for (const e of prev) day.e.push({...clone(e), id: newId()});
    commit([monthKey(p.id, UI.date)]); closeSheet(); toast(`${prev.length} ${prev.length === 1 ? 'Eintrag' : 'Einträge'} von gestern übernommen`);
  },
  savetpl: b => {
    const m = b.dataset.m;
    openSheet('Als Vorlage speichern', `<form id="tplf" class="stack" style="padding-top:4px" novalidate data-m="${m}"><label class="f">Name der Vorlage<input name="n" type="text" maxlength="40" required autofocus value="Mein ${esc(mealName(m))}"></label><button class="btn pri full" type="submit">Speichern</button></form>`);
  },
  clearmeal: b => {
    const p = act(); const m = b.dataset.m; const date = UI.date; const day = getDay(p.id, date);
    const removed = day.e.filter(e => e.m === m); day.e = day.e.filter(e => e.m !== m);
    commit([monthKey(p.id, date)]); closeSheet();
    toast(`${mealName(m)} geleert`, () => { getDay(p.id, date).e.push(...removed); commit([monthKey(p.id, date)]); });
  },
  glass: b => { const p = act(); const day = getDay(p.id, UI.date); const i = +b.dataset.i; day.w = i < day.w ? i : i + 1; commit([monthKey(p.id, UI.date)]); },
  intronext: b => { const i = +b.dataset.i; if (i < INTRO.length) openIntro(i); else ACT.introdone(); },
  introdone: () => closeSheet(),
  intro: () => openIntro(0),
  view: b => { VIEWPREF[b.dataset.k] = b.dataset.v; try { localStorage.setItem('leichter.view', JSON.stringify(VIEWPREF)); } catch (e) {} applyView(); render(); },
  dayx: () => { const p = act(); const day = getDay(p.id, UI.date); day.x = !day.x; if (!day.x) delete day.x; commit([monthKey(p.id, UI.date)]); toast(day.x ? 'Tag wird beim lernenden Bedarf ignoriert' : 'Tag zählt wieder mit'); },
  water: b => { const p = act(); const day = getDay(p.id, UI.date); day.w = clamp((day.w || 0) + +b.dataset.n, 0, 40); commit([monthKey(p.id, UI.date)]); },
  addact: () => openActivity(),
  delact: b => {
    const p = act(); const date = UI.date; const day = getDay(p.id, date); const i = day.a.findIndex(a => a.id === b.dataset.id); if (i < 0) return;
    const [a] = day.a.splice(i, 1); commit([monthKey(p.id, date)]);
    toast(`„${a.n}“ gelöscht`, () => { getDay(p.id, date).a.splice(i, 0, a); commit([monthKey(p.id, date)]); });
  },
  range: b => { UI.range = +b.dataset.v; render(); },
  histall: () => { UI.histAll = !UI.histAll; render(); },
  delw: b => {
    const p = act(); const arr = S.weights[p.id] || []; const i = arr.findIndex(x => x.d === b.dataset.d); if (i < 0) return;
    const [w] = arr.splice(i, 1); commit();
    toast(`Messung vom ${dLabel(w.d)} gelöscht`, () => { (S.weights[p.id] = S.weights[p.id] || []).push(w); S.weights[p.id].sort((a, b2) => a.d < b2.d ? -1 : 1); commit(); });
  },
  setf: b => setField(b.dataset.f, b.dataset.v),
  seg: b => { const seg = b.closest('[data-seg]'); for (const x of $$('button', seg)) x.setAttribute('aria-pressed', x === b); seg.parentElement.querySelector(`input[name="${seg.dataset.seg}"]`).value = b.dataset.v; },
  navy: () => { UI.navy = !UI.navy; render(); },
  navycalc: () => {
    const p = act(); const neck = num($('#nv-neck').value), waist = num($('#nv-waist').value), hip = num($('#nv-hip')?.value);
    const bf = navyBF(p.sex, p.height, waist, neck, hip);
    if (!Number.isFinite(bf) || bf < 3 || bf > 70) { $('#nv-err').textContent = 'Bitte alle Umfänge in cm eingeben – das Ergebnis war nicht plausibel.'; return; }
    p.bf = r1(bf); UI.navy = false;
    const arr = S.weights[p.id] || []; const tw = arr.find(x => x.d === today()); if (tw) tw.waist = r1(waist);
    commit(); toast(`Körperfett ≈ ${nf(bf, 1)} % übernommen`);
  },
  profiles: () => openProfiles(),
  switch: b => { S.active = b.dataset.id; UI.date = today(); closeSheet(); commit(); toast(`Hallo ${act().name}!`); },
  newprofile: () => openSheet('Person hinzufügen', profileForm({}, 'pform2')),
  delprofile: () => {
    const p = act();
    confirmSheet(`„${p.name}“ löschen?`, 'Tagebuch, Gewichtsverlauf und Einstellungen dieser Person werden endgültig gelöscht. Das lässt sich nicht rückgängig machen.', 'Endgültig löschen', () => {
      const keys = [...allKeys()].filter(k => k.startsWith('d-' + p.id + '-'));
      S.profiles = S.profiles.filter(q => q.id !== p.id); delete S.weights[p.id]; delete S.days[p.id];
      S.active = S.profiles[0]?.id || null; UI.view = 'heute';
      commit(keys); toast('Profil gelöscht');
      if (location.hash !== '#heute') history.replaceState(null, '', '#heute');
    });
  },
  newfood: b => openFoodForm(b.dataset.from, b.dataset.ean, b.dataset.n),
  lookup: b => lookupEAN(b.dataset.v),
  offretry: () => { if (!UI.add) return; delete OFF.cache[norm(UI.add.q).trim()]; renderResults(); },
  scantorch: async () => {
    const t = SCAN.stream && SCAN.stream.getVideoTracks()[0]; if (!t) return;
    try { SCAN.torch = !SCAN.torch; await t.applyConstraints({advanced: [{torch: SCAN.torch}]}); $('#scantorch').textContent = SCAN.torch ? 'Licht aus' : 'Licht'; } catch (e) { $('#scantorch').hidden = true; }
  },
  quickadd: b => {
    const f = findFood(b.dataset.fid); const A = UI.add; if (!f || !A) return;
    const e = mkEntry(f, f.lastG || f.pg || 100, A.m);
    if (f.fid0) e.fid = f.fid0;
    if (A.m === 'rec' && UI.rec) { UI.rec.items.push(e); toast(`${e.n} zum Rezept hinzugefügt`); }
    else {
      const p = act(); const date = UI.date;
      getDay(p.id, date).e.push(e); commit([monthKey(p.id, date)]);
      toast(`${e.n} · ${nf(e.k)} kcal eingetragen`, () => { const d = getDay(p.id, date); const i = d.e.findIndex(x => x.id === e.id); if (i >= 0) d.e.splice(i, 1); commit([monthKey(p.id, date)]); });
    }
    b.classList.add('done'); b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
    setTimeout(() => { if (b.isConnected) { b.classList.remove('done'); b.innerHTML = ICON.plus; } }, 1400);
  },
  editfood: b => {
    let id = b.dataset.id;
    if (!S.foods.some(x => x.id === id)) { const f = findFood(id); if (!f || f.src !== 'off') return; keepFood(f); commit(); }
    openFoodForm(b.dataset.from, null, null, id);
  },
  delfood: b => { const i = S.foods.findIndex(f => f.id === b.dataset.id); if (i < 0) return; if (!sheet.hidden) closeSheet(); const [f] = S.foods.splice(i, 1); commit(); toast(`„${f.n}“ gelöscht`, () => { S.foods.splice(i, 0, f); commit(); }); },
  deltpl: b => { const i = S.tpl.findIndex(t => t.id === b.dataset.id); if (i < 0) return; const [t] = S.tpl.splice(i, 1); commit(); toast(`Vorlage „${t.n}“ gelöscht`, () => { S.tpl.splice(i, 0, t); commit(); }); },
  export: () => canShareFile() ? shareBackup() : doExport(),
  savefile: () => doExport(),
  copyexport: async () => { try { await navigator.clipboard.writeText(exportData()); markBackup(); toast('Sicherung kopiert – z. B. in eine Notiz einfügen'); } catch (e) { toast('Kopieren wurde vom Browser blockiert.'); } },
  wipe: () => confirmSheet('Alle Daten löschen?', 'Alle Profile, Tagebücher, Messungen, eigenen Lebensmittel und Vorlagen werden endgültig gelöscht.', 'Alles löschen', () => {
    const keys = cloud.on ? [...new Set([...cloud.known, ...allKeys()])] : [];
    S = blank(); commit(keys); toast('Alle Daten gelöscht');
  }),
  demo: () => { makeDemo(); UI.view = 'heute'; commit([...allKeys()]); toast('Beispielprofil geladen'); maybeIntro(); },
  aiadd: () => {
    const A = UI.ai; if (!A || !A.items) return;
    const p = act(); const day = getDay(p.id, UI.date); const m = UI.add.m;
    const sel = A.items.filter(i => i.on && i.g > 0);
    for (const i of sel) { const f = i.g0 / 100; day.e.push(mkEntry({id: null, n: i.n, k: Math.round(i.k / f), p: r1(i.p / f), c: r1(i.c / f), f: r1(i.f / f), u: 'g'}, i.g, m)); }
    commit([monthKey(p.id, UI.date)]); closeSheet(); toast(`${sel.length} ${sel.length === 1 ? 'Eintrag' : 'Einträge'} hinzugefügt`);
  }
};
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b || b.disabled) return;
  const fn = ACT[b.dataset.act]; if (!fn) return;
  if (b.tagName === 'BUTTON' && b.type !== 'submit') e.preventDefault();
  fn(b, e);
});
const FORMS = {
  pform: f => { const [o, err] = readProfileForm(f); if (!o) { $('#pform-err').textContent = err; return; } createProfile(o); UI.view = 'heute'; UI.date = today(); commit(['core']); toast(`Willkommen, ${o.name}!`); maybeIntro(); },
  pform2: f => { const [o, err] = readProfileForm(f); if (!o) { $('#pform2-err').textContent = err; return; } createProfile(o); UI.date = today(); closeSheet(); commit(['core']); location.hash = 'bedarf'; toast(`Profil „${o.name}“ angelegt`); },
  wform: f => {
    const fd = new FormData(f); const kg = num(fd.get('kg')); const d = String(fd.get('d') || today()); const waist = num(fd.get('waist'));
    if (!(kg >= 30 && kg <= 300)) { $('#wform-err').textContent = 'Bitte das Gewicht in kg eingeben (30–300).'; return; }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || d > today()) { $('#wform-err').textContent = 'Bitte ein gültiges Datum wählen.'; return; }
    addWeight(d, kg, waist >= 40 && waist <= 250 ? waist : null);
  },
  wq: f => {
    const kg = num(new FormData(f).get('kg'));
    if (!(kg >= 30 && kg <= 300)) { toast('Bitte das Gewicht in kg eingeben (30–300).'); return; }
    addWeight(today(), kg, null);
  },
  calcf: f => {
    const v = calcVals(f); const err = $('#calcf-err');
    if (!(v.k >= 0 && v.k <= 950)) { err.textContent = 'Bitte die kcal je 100 g von der Packung eingeben (0–950).'; return; }
    if (!(v.g > 0 && v.g <= 10000)) { err.textContent = 'Bitte eingeben, wie viel du gegessen hast.'; return; }
    const z = n => Number.isFinite(n) && n >= 0 && n <= 100 ? r1(n) : 0;
    if (z(v.p) + z(v.c) + z(v.fat) > 100) { err.textContent = 'Eiweiß, Kohlenhydrate und Fett zusammen können nicht über 100 g je 100 g liegen.'; return; }
    let food = {id: null, n: v.n || 'Packung (' + nf(v.k) + ' kcal/100 ' + v.u + ')', k: r1(v.k), p: z(v.p), c: z(v.c), f: z(v.fat), u: v.u, pn: '', pg: 0};
    if (Number.isFinite(v.fb) && v.fb >= 0 && v.fb <= 100) food.fb = r1(v.fb);
    if (Number.isFinite(v.su) && v.su >= 0 && v.su <= 100) food.su = r1(v.su);
    if (v.save) {
      const ex = S.foods.find(x => !x.rec && norm(x.n) === norm(food.n));
      if (ex) { Object.assign(ex, {k: food.k, p: food.p, c: food.c, f: food.f, u: food.u}); if (known(food.fb)) ex.fb = food.fb; if (known(food.su)) ex.su = food.su; food = ex; }
      else { food = {...food, id: 'c' + newId()}; S.foods.unshift(food); }
    }
    const A = UI.add; const m = A ? A.m : 's';
    const e = mkEntry(food, v.g, m);
    if (m === 'rec' && UI.rec) { UI.rec.items.push(e); if (v.save) commit(); openRecipeSheet(); toast(`${e.n} zum Rezept hinzugefügt`); return; }
    upsertEntry(e); closeSheet(); toast(`${e.n} · ${nf(e.k)} kcal eingetragen${v.save ? ' und gemerkt' : ''}`);
  },
  copymf: f => {
    const fd = new FormData(f); const p = act(); const from = f.dataset.m; const to = fd.get('m'); const d = pickedDay(fd.get('d'));
    const src = peekDay(p.id, UI.date).e.filter(e => e.m === from);
    const tgt = getDay(p.id, d); for (const e of src) tgt.e.push({...clone(e), id: newId(), m: to});
    commit([monthKey(p.id, d)]); closeSheet(); toast(`${src.length} ${src.length === 1 ? 'Eintrag' : 'Einträge'} kopiert nach ${dayName(d)} · ${mealName(to)}`);
  },
  quickf: f => {
    const fd = new FormData(f); const k = num(fd.get('k'));
    if (!(k >= 0 && k <= 10000)) { $('#quickf-err').textContent = 'Bitte die Kalorien eingeben.'; return; }
    const id = fd.get('id');
    const e = {id: id || newId(), m: id ? fd.get('m') : UI.add.m, n: String(fd.get('n') || '').trim() || 'Schnelleintrag', g: null, per: null, fid: null, k: Math.round(k), p: r1(num(fd.get('p')) || 0), c: r1(num(fd.get('c')) || 0), f: r1(num(fd.get('f')) || 0)};
    if (id) { const d = pickedDay(fd.get('d')); placeEntry(e, id, d, false); closeSheet(); if (d !== UI.date) toast(`${e.n} verschoben auf ${dayName(d)}`); return; }
    upsertEntry(e); closeSheet(); toast(`${nf(e.k)} kcal eingetragen`);
  },
  aif: f => runAI(f),
  eanf: f => {
    const code = String(new FormData(f).get('ean') || '').replace(/\D/g, '');
    if (!isEAN(code)) { toast('Bitte die 8- bis 13-stellige Nummer eingeben.'); return; }
    stopScan(); const sb = $('#scanbox'); if (sb) sb.hidden = true; const sm = $('#scanmsg'); if (sm) sm.hidden = true;
    lookupEAN(code);
  },
  actf: f => {
    const fd = new FormData(f); const a = fd.get('a'); const k = Math.round(num(fd.get('k'))); const min = Math.round(num(fd.get('min')));
    if (!(k > 0 && k <= 5000)) { $('#actf-err').textContent = 'Bitte Dauer oder Kalorien eingeben.'; return; }
    const p = act(); const day = getDay(p.id, UI.date);
    day.a.push({id: newId(), n: a === 'x' ? 'Eigene Aktivität' : ACTS[+a][0], min: a === 'x' ? null : min, k});
    commit([monthKey(p.id, UI.date)]); closeSheet(); toast(`+${nf(Math.round(k * (p.credit ?? 0.5)))} kcal fürs Tagesziel`);
  },
  foodf: f => {
    const fd = new FormData(f); const n = String(fd.get('n') || '').trim(); const k = num(fd.get('k'));
    if (!n) { $('#foodf-err').textContent = 'Bitte einen Namen eingeben.'; return; }
    if (!(k >= 0 && k <= 950)) { $('#foodf-err').textContent = 'Bitte die Kalorien je 100 g eingeben.'; return; }
    const pg = num(fd.get('pg')); let pn = String(fd.get('pn') || '').trim();
    if (pg > 0 && !pn) pn = '1 Portion';
    const vals = {n, k: r1(k), p: r1(num(fd.get('p')) || 0), c: r1(num(fd.get('c')) || 0), f: r1(num(fd.get('f')) || 0), u: fd.get('u') === 'ml' ? 'ml' : 'g', pn: pg > 0 ? pn : '', pg: pg > 0 ? r1(pg) : 0};
    const fbv = num(fd.get('fb')), suv = num(fd.get('su'));
    vals.fb = fbv >= 0 && fbv <= 100 ? r1(fbv) : undefined; vals.su = suv >= 0 && suv <= 100 ? r1(suv) : undefined;
    const exI = S.foods.findIndex(x => x.id === fd.get('fid'));
    let food;
    if (exI >= 0) { food = {...S.foods[exI], ...vals, fixed: true}; S.foods[exI] = food; }
    else {
      food = {id: 'c' + newId(), ...vals};
      const ean = String(fd.get('ean') || '').trim(); if (isEAN(ean)) { food.ean = ean; S.foods = S.foods.filter(x => x.ean !== ean); }
      S.foods.unshift(food);
    }
    const from = f.dataset.from; const m = f.dataset.m || (UI.add && UI.add.m);
    commit();
    if (from === 'add' && m) { openAdd(m); UI.add.tab = 'eigene'; renderAdd(); openFood({...food, own: true}, m); }
    else { closeSheet(); toast(exI >= 0 ? `„${n}“ korrigiert` : `„${n}“ angelegt`); }
  },
  tplf: f => {
    const n = String(new FormData(f).get('n') || '').trim(); if (!n) return;
    const p = act(); const items = peekDay(p.id, UI.date).e.filter(e => e.m === f.dataset.m).map(e => ({...clone(e), id: newId()}));
    S.tpl.push({id: newId(), n, items}); commit(); closeSheet(); toast(`Vorlage „${n}“ gespeichert`);
  }
};
document.addEventListener('submit', e => { const f = e.target; const id = f.getAttribute('id'); if (!FORMS[id]) return; e.preventDefault(); FORMS[id](f); });
document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset && t.dataset.f && !t.closest('form')) { if (t.type === 'radio' && !t.checked) return; setField(t.dataset.f, t.value); return; }
  if (t.id === 'funit' && UI.fd) {
    const F = UI.fd; const q = num($('#fqty').value); const g = fdGrams(); F.unit = t.value;
    if (Number.isFinite(g) && ((F.unit === 'g' && q <= 10) || (F.unit === 'p' && q >= 20))) $('#fqty').value = dv(r1(F.unit === 'p' ? g / F.food.pg : g));
    updPreview(); return;
  }
  if (t.id === 'acta' || t.id === 'actmin') { updAct(); return; }
  if (t.id === 'aiimg') { const file = t.files && t.files[0]; UI.ai = {...(UI.ai || {}), file: file || null}; $('#aiimgl').textContent = file ? 'Foto: ' + file.name : 'Foto vom Teller hinzufügen'; return; }
  if (t.id === 'importf') { const file = t.files && t.files[0]; if (!file) return; file.text().then(importText).catch(() => toast('Datei konnte nicht gelesen werden.')); t.value = ''; return; }
  if (t.dataset && t.dataset.ai === 'on') { UI.ai.items[+t.dataset.i].on = t.checked; renderAIResult(); return; }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'q' && UI.add) { UI.add.q = t.value; renderResults(); return; }
  if (t.id === 'fqty') { updPreview(); return; }
  if (t.closest && t.closest('#calcf')) { updCalc(); return; }
  if (t.id === 'actmin') { updAct(); return; }
  if (t.id === 'aitext' && UI.ai) UI.ai.text = t.value;
  if (t.dataset && t.dataset.rf && UI.rec) { UI.rec[t.dataset.rf] = t.value; const pv = $('#recpv'); if (pv) pv.innerHTML = recPreview(recCalc(UI.rec)); return; }
  if (t.dataset && t.dataset.ai === 'g') { const i = UI.ai.items[+t.dataset.i]; const g = num(t.value); if (g > 0) { i.g = g; const pos = t.selectionStart; renderAIResult(); const ni = $(`[data-ai="g"][data-i="${t.dataset.i}"]`); if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch (x) {} } } }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Enter' && e.target.id === 'fqty') { e.preventDefault(); ACT.savefood(); }
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.f && e.target.tagName === 'INPUT') e.target.blur();
});
function route() {
  const h = location.hash.slice(1);
  UI.view = VIEWS.includes(h) ? h : 'heute';
  if (!sheet.hidden) closeSheet();
  render(); window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);

/* ================= Start ================= */
UI.view = VIEWS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'heute';
if (!window.claude || typeof window.claude.use !== 'function') {
  cloud.state = 'local'; render();
  loadStore().then(() => { UI.booted = true; render(); maybeIntro(); });
  // Selbst gehostet: als App installierbar + offline (Service Worker), Speicher vor automatischem Löschen schützen
  if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (e) {}
} else {
  const loc = loadLocal(); if (loc) S = loc;
  if (S.profiles.length) { UI.booted = true; }
  render();
  initCloud(); initExtras();
}
}
