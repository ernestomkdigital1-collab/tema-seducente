/* Test, sfida, simulatore, strumenti */
window.AREAS = {
  mind:"Mentalità e autostima", fear:"Gestione delle paure", talk:"Argomenti e conversazione",
  conn:"Ascolto e connessione", body:"Corpo e voce", attr:"Intenzione e attrazione"
};
window.TEST = [
 {a:"mind",q:"Mi sento allo stesso livello delle persone che mi piacciono o che trovo interessanti."},
 {a:"mind",q:"Parlo delle mie esperienze con convinzione, senza pensare che siano poco interessanti."},
 {a:"fear",q:"Riesco a iniziare una conversazione con uno sconosciuto anche se provo un po' d'ansia."},
 {a:"fear",q:"Il timore del giudizio degli altri non mi impedisce di esprimermi."},
 {a:"talk",q:"Raramente resto senza argomenti durante una conversazione."},
 {a:"talk",q:"Uso domande aperte che fanno riflettere e raccontare l'altra persona."},
 {a:"conn",q:"Ascolto con attenzione e ricordo i dettagli di ciò che mi raccontano."},
 {a:"conn",q:"Le persone si sentono a proprio agio e si aprono facilmente con me."},
 {a:"body",q:"Mantengo un contatto visivo naturale e una postura aperta quando parlo."},
 {a:"body",q:"So modulare voce, ritmo e pause per rendere coinvolgente ciò che racconto."},
 {a:"attr",q:"So far capire il mio interesse a qualcuno con naturalezza, senza sembrare bisognoso."},
 {a:"attr",q:"Riesco a usare l'umorismo e un tono giocoso quando conosco qualcuno."}
];
window.SCALE = ["Per niente","Poco","Abbastanza","Molto","Del tutto"];

window.CHALLENGE = [
/* FASE 1 */
{t:"Il tuo punto di partenza",intro:"Ogni trasformazione comincia con una fotografia onesta di dove sei oggi.",goal:"Valutare le tue capacità sociali e definire gli obiettivi personali.",theory:"La guida ricorda che per diventare un maestro della conversazione devi applicare ciò che impari. Sapere da dove parti ti permette di misurare ogni passo e di scegliere su cosa concentrarti.",ref:"m00l1",mission:"Rivedi il risultato del test iniziale e scrivi tre obiettivi sociali concreti e misurabili per i prossimi 21 giorni.",check:["Rileggi il punteggio del test iniziale","Individua le due aree più deboli","Scrivi tre obiettivi concreti","Scegli un momento fisso al giorno per la sfida"],example:"«Entro 21 giorni voglio riuscire a iniziare una conversazione in palestra senza prepararmi frasi.»",time:"15 min"},
{t:"Elimina il piedistallo",intro:"Nessuno è sopra di te. Nessuno è sotto di te.",goal:"Ridurre la ricerca di approvazione e sviluppare sicurezza personale.",theory:"Ti blocchi perché vuoi piacere e temi il giudizio. Tratta tutte le persone da pari a pari: non mettere mai un'altra persona al di sopra di te e non svalutarti.",ref:"m01l2",mission:"Fai una conversazione con qualcuno che di solito ti intimidisce (un superiore, una persona attraente, un estraneo) trattandolo da pari a pari.",check:["Scrivi tre tue qualità prima di uscire","Individua una persona che ti intimidisce","Parla con lei almeno un minuto","Nota un momento in cui hai cercato approvazione"],example:"Al bar chiedi alla ragazza accanto un consiglio sul dolce, mantenendo tono calmo e sguardo diretto, senza scuse eccessive.",time:"20 min"},
{t:"Il potere dello sguardo",intro:"I tuoi occhi parlano prima della tua bocca.",goal:"Allenare un contatto visivo naturale e sicuro.",theory:"Il contatto visivo deve essere accogliente e attento, né invasivo né intimidatorio. Quando vuoi trasmettere sicurezza, stabilisci il contatto visivo.",ref:"m05l1",mission:"Mantieni il contatto visivo per 2-3 secondi con almeno dieci persone durante la giornata, accompagnato da un leggero sorriso.",check:["Contatto visivo con 5 persone","Contatto visivo con 10 persone","Mantieni lo sguardo durante un'intera conversazione","Annota come hanno reagito"],example:"Ringraziando il cassiere, lo guardi negli occhi e sorridi invece di guardare lo scontrino.",time:"Durante la giornata"},
{t:"Rompi la barriera",intro:"Un saluto è la porta più piccola e più potente.",goal:"Salutare almeno cinque persone durante la giornata.",theory:"Entra nel «modo comunicativo»: parla con le persone che incontri sul tuo cammino. Così la mente si scalda e tutto diventa più fluido.",ref:"m03l3",mission:"Saluta almeno cinque persone che normalmente ignoreresti: vicini, commessi, persone in ascensore.",check:["1° saluto","2° saluto","3° saluto","4° saluto","5° saluto"],example:"«Buongiorno! Oggi finalmente un po' di sole, eh?» al vicino in ascensore.",time:"Durante la giornata"},
{t:"Vinci la paura",intro:"Vai anche con la paura: l'importante è andare.",goal:"Chiedere informazioni a persone sconosciute.",theory:"Se sei molto timido, inganna il cervello: digli che chiederai solo un'informazione. Questo toglie la pressione di dover iniziare una conversazione.",ref:"m02l3",mission:"Chiedi un'informazione a tre persone sconosciute. Se ti senti a tuo agio, aggiungi una domanda in più.",check:["Prima richiesta di informazioni","Seconda richiesta","Terza richiesta","Almeno una volta, aggiungi una domanda"],example:"«Scusa, conosci un buon posto per pranzare qui vicino?» … «E tu cosa prendi di solito?»",time:"20 min"},
{t:"Modalità comunicativa",intro:"Oggi non aspetti l'occasione: la crei.",goal:"Iniziare almeno tre interazioni spontanee.",theory:"Più ripeti qualcosa, più diventi bravo. Fai in modo che la tua mente si abitui a parlare con sconosciuti. Usa l'ambiente: le frasi fatte rendono robotici.",ref:"m06l1",mission:"Avvia tre conversazioni spontanee partendo da qualcosa che osservi nell'ambiente.",check:["Prima interazione spontanea","Seconda interazione","Terza interazione","Almeno una è durata più di due minuti"],example:"Vedi qualcuno con un libro in metro: «Ne ho sentito parlare benissimo, vale la pena?»",time:"30 min"},
{t:"La tua prima vittoria",intro:"Una settimana fa eri un'altra persona. Guardati indietro.",goal:"Analizzare i progressi della prima settimana.",theory:"La paura scompare solo con molta pratica. Il cervello impara: ciò che era nuovo diventa familiare. Riconoscere i progressi consolida il cambiamento.",ref:"m02l2",mission:"Rileggi il tuo diario e le riflessioni della settimana. Individua la vittoria più grande e la difficoltà più ricorrente.",check:["Rileggi le riflessioni dei giorni 1-6","Scrivi la tua vittoria più grande","Scrivi la difficoltà più ricorrente","Fissa un obiettivo per la fase 2"],example:"«La mia vittoria: ho chiesto informazioni senza sentire il cuore in gola. La difficoltà: non so come continuare dopo la prima risposta.»",time:"20 min"},
/* FASE 2 */
{t:"La prima impressione",intro:"La prima impressione è quella che resta.",goal:"Applicare i principi dell'ascolto attivo e dell'interesse genuino.",theory:"Essere socialmente generoso significa capire che la conversazione non riguarda te: parla meno di te, ascolta di più. All'inizio è 90% sforzo tuo e 10% suo.",ref:"m04l1",mission:"In una conversazione, fai in modo che l'altra persona parli almeno il doppio di te.",check:["Fai almeno quattro domande sui suoi interessi","Ripeti con parole tue qualcosa che ha detto","Individua il tema su cui si anima","Parla di te solo quando te lo chiede"],example:"«Quindi hai lasciato l'ufficio per aprire un laboratorio di ceramica? Cosa ti ha dato il coraggio?»",time:"20 min"},
{t:"L'arte delle domande",intro:"Una buona domanda vale più di cento risposte brillanti.",goal:"Allenare l'utilizzo delle domande aperte.",theory:"Fai sempre domande aperte: quelle che non ricevono come risposta un sì o un no, domande che fanno pensare.",ref:"m06l3",mission:"Trasforma almeno cinque domande chiuse in domande aperte durante le conversazioni di oggi.",check:["Scrivi cinque domande chiuse che usi spesso","Riscrivile in forma aperta","Usane almeno tre in conversazione","Annota la risposta più interessante ricevuta"],example:"Da «Ti piace il tuo lavoro?» a «Qual è la parte del tuo lavoro che ti dà più soddisfazione?»",time:"25 min"},
{t:"Argomenti infiniti",intro:"Ogni frase contiene almeno tre conversazioni nascoste.",goal:"Applicare la tecnica della ramificazione degli argomenti.",theory:"Ramificazione: prendi un tema e approfondiscilo in sottotemi. Associazione: prendi una parola e chiediti «A cosa mi fa pensare?».",ref:"m06l3",mission:"In una conversazione, ramifica almeno un tema in tre sottotemi e usa un'associazione.",check:["Individua un tema principale","Ramificalo in tre sottotemi","Usa un'associazione di parola","Mantieni la conversazione per almeno 5 minuti"],example:"«Ho fatto un corso di surf» → com'è iniziato, la caduta peggiore, il posto più bello, (associazione) viaggi in Portogallo.",time:"25 min"},
{t:"Il metodo FORD",intro:"Quattro lettere per non restare mai senza parole.",goal:"Allenare la conversazione attraverso famiglia, occupazione, interessi e sogni.",theory:"FORD: Famiglia (intimità), Occupazione (lavoro e studio), Ricreazione (ciò che ama fare), Sogni (obiettivi).",ref:"m06l4",mission:"Tocca tutte e quattro le aree FORD in una o più conversazioni di oggi.",check:["F — Famiglia","O — Occupazione","R — Ricreazione","D — Sogni"],example:"«E se domani potessi fare un lavoro qualsiasi, senza limiti, quale sceglieresti?» (Sogni)",time:"30 min"},
{t:"Connessione autentica",intro:"Le persone si connettono con persone simili.",goal:"Sviluppare empatia, ascolto e reciprocità.",theory:"La connessione interna fa sentire l'altra persona come se parlasse con se stessa. Empatia e reciprocità creano un mondo condiviso.",ref:"m05l2",mission:"Trova almeno due punti in comune con una persona e rispecchia le sue emozioni mentre racconta.",check:["Rispecchia un'emozione con l'espressione","Trova il primo punto in comune","Trova il secondo punto in comune","Collegati a un dettaglio della sua routine"],example:"«Anche io faccio colazione sempre nello stesso bar, è il mio rito. Qual è il tuo?»",time:"20 min"},
{t:"Il potere dell'umorismo",intro:"Più ti diverti, più fai divertire.",goal:"Introdurre l'umorismo in modo naturale nelle conversazioni.",theory:"Sii più giocoso senza essere irrispettoso. Il segreto è la battuta al momento giusto, osservando il contesto.",ref:"m07l1",mission:"Fai almeno tre commenti ironici o giocosi sul contesto durante la giornata.",check:["Primo commento ironico","Secondo commento","Terzo commento","Valuta la reazione e il tempismo"],example:"Ascensore bloccato per qualche secondo: «Ok, se restiamo qui, io porto le carte da gioco».",time:"Durante la giornata"},
{t:"Storytelling",intro:"Chi sa raccontare storie, sa connettere.",goal:"Raccontare una storia personale in modo coinvolgente.",theory:"Storie di dopamina emozionano e divertono; storie di ossitocina mostrano il tuo lato umano attraverso superamento e difficoltà.",ref:"m08l1",mission:"Prepara una storia (dopamina o ossitocina) e raccontala a qualcuno con gesti e voce modulata.",check:["Scegli la storia","Struttura: contesto, tensione, svolta, finale","Provala ad alta voce con il cronometro","Raccontala a una persona"],example:"«Ero a Napoli, avevo perso il portafoglio e un tassista mi ha…»",time:"30 min"},
/* FASE 3 */
{t:"Presenza magnetica",intro:"Il tuo corpo parla anche quando sei in silenzio.",goal:"Allenare la postura e il linguaggio del corpo.",theory:"Piedi leggermente separati e orientati verso l'altro, gesti aperti con palmi visibili, niente petto in fuori. Gesticolare è il segreto.",ref:"m09l1",mission:"Per tutta la giornata cura base, tronco e volto. Registrati un video di un minuto e analizzalo.",check:["Piedi orientati verso l'interlocutore","Gesti aperti con i palmi","Video di un minuto registrato","Un aspetto da migliorare individuato"],example:"In una conversazione in piedi, ti giri con tutto il corpo invece che con la sola testa.",time:"25 min"},
{t:"Maestro della voce",intro:"Una voce viva tiene accesa l'attenzione.",goal:"Allenare la modulazione vocale, il ritmo e le pause.",theory:"Modulare la voce significa adattarla a ogni momento del discorso: tono più alto per l'entusiasmo, più lento e grave per i momenti intimi.",ref:"m10l2",mission:"Completa almeno tre esercizi dell'Allenamento vocale e applica le pause in una conversazione reale.",check:["Esercizio di dizione","Esercizio di modulazione","Esercizio sulle pause","Applicazione in una conversazione"],example:"«E sai cosa è successo poi?» … pausa di due secondi … «Niente. Assolutamente niente.»",time:"20 min"},
{t:"Leggere il contesto",intro:"Osservare è rispettare.",goal:"Riconoscere possibili segnali di interesse e disinteresse senza considerarli certezze.",theory:"Direzione dei piedi, postura, distanza, risate e contatto sono indizi. Vanno letti insieme e nel contesto: nessun segnale da solo è una prova.",ref:"m11l2",mission:"Osserva tre conversazioni (tue o altrui) e annota i segnali di interesse o disinteresse che noti.",check:["Prima osservazione","Seconda osservazione","Terza osservazione","Annota un caso in cui un segnale era ambiguo"],example:"Notare che i piedi di qualcuno puntano verso l'uscita mentre sorride per cortesia.",time:"30 min"},
{t:"Esprimi la tua intenzione",intro:"Chi mostra l'intenzione esce dalla friendzone.",goal:"Imparare a esprimere il proprio interesse con naturalezza.",theory:"Per mostrare l'intenzione: sguardo più prolungato, voce più lenta, gesti più morbidi. Senza carenza o bisogno, e accettando con serenità qualunque risposta.",ref:"m12l1",mission:"Esprimi a qualcuno (anche con un complimento sincero e non fisico) che apprezzi qualcosa di lei/lui.",check:["Prova la frase allo specchio","Esprimi l'interesse o il complimento","Mantieni lo sguardo e il tono calmo","Accetta la reazione senza giustificarti"],example:"«Mi piace come racconti le cose, hai un modo di vedere il mondo diverso.»",time:"15 min"},
{t:"L'arte del flirt",intro:"Il flirt è un gioco: funziona solo se giocate in due.",goal:"Allenare una comunicazione giocosa, spontanea e reciproca.",theory:"Umorismo, sfide giocose e risposte serene alle prove. Osserva se l'altra persona ricambia: senza reciprocità non c'è flirt.",ref:"m07l2",mission:"In una conversazione con una persona che ti interessa, inserisci almeno una sfida giocosa e osserva se viene ricambiata.",check:["Una battuta giocosa","Una sfida o un'ironia leggera","Rispondi con calma a una sua prova","Valuta la reciprocità"],example:"«Dici che cucini bene? Mi sembra un'affermazione molto coraggiosa. Servono prove.»",time:"20 min"},
{t:"La missione finale",intro:"Oggi metti insieme tutto.",goal:"Applicare le competenze acquisite e proporre un appuntamento quando esiste un interesse reciproco.",theory:"Prima impressione, connessione, argomenti, umorismo, corpo e voce. Se l'interesse è reciproco, proponi in modo concreto e accetta qualunque risposta con eleganza.",ref:"m12l3",mission:"Applica almeno quattro tecniche in una conversazione. Se senti interesse reciproco, proponi un appuntamento concreto.",check:["Prima impressione generosa","Domande aperte e ramificazione","Umorismo e storia","Valuta la reciprocità","Proposta concreta (se adatta)"],example:"«Mi sto divertendo. Giovedì c'è una mostra fotografica in centro: ti va di venire con me?»",time:"Variabile"},
{t:"La tua evoluzione",intro:"21 giorni fa hai fatto il primo passo. Guarda quanta strada hai fatto.",goal:"Completare il test finale e confrontare i risultati con quelli iniziali.",theory:"La seduzione è un gioco: più lo giochi, più diventi bravo. Confrontare i risultati ti mostra cosa è cambiato e cosa allenare ancora.",ref:"m12l4",mission:"Completa il test finale nella sezione Pratica → Test del carisma e scrivi una riflessione sul percorso.",check:["Completa il test finale","Confronta i risultati per area","Scrivi cosa è cambiato in te","Definisci il prossimo obiettivo"],example:"«Prima evitavo di parlare in gruppo; ora racconto storie e faccio domande senza pensarci troppo.»",time:"20 min"}
];
window.PHASES = [{n:"Fase 1",t:"Mentalità e sicurezza",from:0,to:6},{n:"Fase 2",t:"Conversazione e connessione",from:7,to:13},{n:"Fase 3",t:"Carisma e attrazione",from:14,to:20}];

/* Simulatore: c = categoria, s = situazione, m = messaggio, o = [testo, punteggio 0-2, feedback] */
window.SCEN_CATS = ["Primo approccio","Primo appuntamento","Instagram","Silenzio imbarazzante","Flirt","Connessione emotiva","Gestione del rifiuto","Persone nuove"];
window.SCENARIOS = [
{c:0,s:"In libreria, una ragazza sfoglia un romanzo vicino a te. Ti guarda e sorride.",m:"Questo l'hai letto? La copertina mi ha convinta, ma ho paura che sia noioso.",o:[
 ["Sì.",0,"Risposta chiusa: interrompe la conversazione proprio quando lei ti ha offerto un aggancio."],
 ["Sì, e ti dico solo che il finale mi ha tenuto sveglio fino alle tre. Tu che genere leggi di solito?",2,"Ottima: rispondi con emozione (storia di dopamina in miniatura) e rilanci con una domanda aperta, ramificando il tema."],
 ["I libri sono tutti noiosi, meglio le serie TV.",0,"Svaluti il suo interesse: chi si sente giudicato si chiude. Evita di demolire ciò che piace all'altra persona."]]},
{c:0,s:"Al bancone di un bar, una ragazza aspetta il suo drink da diversi minuti.",m:"Ma è normale che ci mettano così tanto?",o:[
 ["Secondo me stanno coltivando il limone per il tuo cocktail. Ci vuole pazienza.",2,"Umorismo leggero sul contesto: mette a proprio agio e la rende più ricettiva, come suggerisce il modulo sull'umorismo."],
 ["Boh, non lavoro qui.",0,"Risposta fredda e difensiva: chiude un'apertura che lei ti ha offerto spontaneamente."],
 ["Sì, è un locale pessimo. Il servizio è sempre così.",1,"Continua la conversazione ma con energia negativa. La guida consiglia parole positive per non appesantire l'atmosfera."]]},
{c:0,s:"Sei al parco. Una ragazza passeggia lentamente con il cane e si ferma vicino a te.",m:"(Il cane ti annusa le scarpe e lei ride.) Scusa, è curiosissimo!",o:[
 ["Tranquilla. Ha buon gusto in fatto di scarpe. Come si chiama questo investigatore?",2,"Battuta leggera e domanda aperta: hai notato i segnali di ricettività (passo lento, sorriso) e hai colto l'occasione."],
 ["Puoi tenerlo al guinzaglio, per favore?",0,"Comprensibile se non ami i cani, ma chiude la porta. Se vuoi conoscerla, questa risposta comunica fastidio."],
 ["Nessun problema.",1,"Gentile ma senza rilancio: la conversazione finisce lì. Aggiungi sempre un aggancio."]]},
{c:0,s:"Hai deciso di usare un apripista diretto con una ragazza che aspetta l'autobus e ti ha guardato più volte.",m:"(Ti guarda, incuriosita.) Sì?",o:[
 ["Ehm… scusa… niente, volevo… no, niente.",0,"La bocca dice una cosa che il corpo non sostiene: l'esitazione comunica insicurezza. Meglio andare anche con la paura."],
 ["Ciao, ti ho notata e volevo presentarmi. Sono Luca. Mi sembri una persona interessante.",2,"Apripista diretto chiaro e calmo, esattamente come descritto nella guida. Ora lascia che sia lei a reagire."],
 ["Sei la ragazza più bella che abbia mai visto, mi dai il numero?",0,"Troppo e troppo presto: suona come una frase fatta e mostra carenza. Prima connessione, poi richiesta."]]},
{c:1,s:"Primo appuntamento in un locale. Lei sta raccontando del suo lavoro.",m:"Lavoro in uno studio di architettura, ma sinceramente sogno di aprire un mio studio un giorno.",o:[
 ["Che tipo di studio immagini? Se potessi progettare qualsiasi cosa, cosa sarebbe?",2,"Perfetto uso di FORD: passi da Occupazione a Sogni con una domanda aperta. Lei rivive emozioni positive con te."],
 ["Ah, io invece lavoro in banca. È un lavoro stabile.",0,"Riporti la conversazione su di te. Ricorda: all'inizio la conversazione è 90% sforzo tuo per farla parlare."],
 ["Bello. Aprire uno studio però è difficile, con la crisi.",0,"Proietti negatività sul suo sogno. Evita le parole negative: rendono pesante la conversazione."]]},
{c:1,s:"Al ristorante, il cameriere sbaglia ordinazione e porta a lei un piatto diverso.",m:"Oddio, io avevo chiesto la pasta… vabbè, fa niente.",o:[
 ["Chiedi al cameriere con calma di sostituirlo e poi: «Ora sappiamo che il destino voleva farti assaggiare il risotto».",2,"Sicuro e non reattivo, poi alleggerisci con umorismo. Dimostri di saper gestire le situazioni con calma."],
 ["Ti metti a discutere animatamente con il cameriere.",0,"Essere reattivo rovina l'atmosfera. La guida consiglia di non abbassarti a toni scortesi."],
 ["Dai, mangia quello che ti hanno portato, ormai è qui.",1,"Non crei tensione, ma ignori il suo bisogno. Essere socialmente generoso significa mettere le sue necessità avanti."]]},
{c:1,s:"A metà appuntamento ti chiede di te.",m:"E tu? Raccontami qualcosa di te che non direbbe nessuno guardandoti.",o:[
 ["Mah, niente di che, sono una persona normale.",0,"Ti svaluti: siamo tutti interessanti e unici. Parla di ciò che vivi con convinzione."],
 ["Da ragazzo ho passato un'estate a lavorare in un rifugio di montagna: ho imparato a fare il pane alle quattro del mattino. E tu, qual è la tua?",2,"Una mini-storia di dopamina, concreta e personale, poi le restituisci la parola. Reciprocità e mistero dosato."],
 ["Ho una macchina sportiva e guadagno molto bene.",0,"Impressionare con i beni è uno degli errori indicati dalla guida. Non genera attrazione emotiva."]]},
{c:1,s:"L'appuntamento sta andando bene. È quasi ora di andare.",m:"Mi sono proprio divertita stasera.",o:[
 ["Anche io. Mi piacerebbe rivederti: sabato c'è un mercatino vintage in centro, vieni con me?",2,"Mostri l'intenzione con chiarezza e proponi qualcosa di concreto. Nessuna carenza, solo una proposta serena."],
 ["Davvero? Non pensavo ti piacessi! Possiamo rivederci? Ti prego dimmi di sì.",0,"Mostra carenza e bisogno di approvazione, che la guida indica come contrari all'attrazione."],
 ["Bene, ci sentiamo.",1,"Nessun errore grave, ma lasci tutto vago. Quando c'è interesse reciproco, una proposta concreta è più efficace."]]},
{c:2,s:"Lei ha pubblicato una storia su Instagram da un concerto. Vuoi rispondere.",m:"(Storia: palco illuminato, canzone dei Coldplay.)",o:[
 ["Bello!",1,"Educato ma generico: non dà spunti per continuare."],
 ["Ok, da questo momento sei ufficialmente nella mia lista di persone invidiate. Qual è stata la canzone che ti ha fatto venire i brividi?",2,"Umorismo e domanda aperta legata alle emozioni: è la ramificazione applicata in chat."],
 ["Ciao, come stai? Che fai?",0,"Ignora completamente la storia e chiede cose generiche. Usa ciò che ti offre il contesto."]]},
{c:2,s:"State chattando su Instagram da qualche giorno.",m:"Oggi giornata infinita al lavoro, sono distrutta 😩",o:[
 ["Anche io sono stanco.",0,"Riporta l'attenzione su di te e chiude il dialogo."],
 ["Oh no. Qual è stata la cosa più assurda che è successa oggi? Ti do il permesso ufficiale di lamentarti per tre minuti.",2,"Empatia, leggerezza e domanda aperta. Le dai spazio di parlare e insieme alleggerisci."],
 ["Dovresti cambiare lavoro, se ti stanca così tanto.",0,"Consiglio non richiesto e giudicante: la guida raccomanda di non giudicare per far sentire l'altra persona a suo agio."]]},
{c:2,s:"Ti ha risposto a una storia dopo due giorni di silenzio.",m:"Haha bellissima questa foto!",o:[
 ["Finalmente ti fai viva! Pensavo ti fossi dimenticata di me.",0,"Mostra carenza e rimprovero implicito. Mantieni la leggerezza di sempre."],
 ["Grazie! È il posto dove faccio colazione la domenica. Hai un posto tuo dove andresti sempre?",2,"Risposta serena, nessuna carenza, e domanda che collega a un dettaglio della sua routine (connessione interna)."],
 ["Grazie.",1,"Corretto ma passivo: lei ti ha dato un'apertura, sfruttala."]]},
{c:2,s:"La chat va bene da una settimana: battute, domande, interesse reciproco.",m:"Comunque mi fai troppo ridere con questi messaggi 😂",o:[
 ["Dal vivo sono ancora meglio, te lo garantisco. Giovedì prendiamo un aperitivo e verifichi di persona?",2,"Trasformi la chat in incontro reale. La guida è pensata soprattutto per il faccia a faccia."],
 ["Grazie, anche tu sei simpatica.",1,"Gentile ma la conversazione resta virtuale all'infinito."],
 ["Vuoi uscire con me? Ti prego, ci penso da giorni.",0,"La proposta va bene, il «ti prego» e il «ci penso da giorni» rivelano bisogno e sentimenti troppo presto."]]},
{c:3,s:"Al primo appuntamento cala un silenzio di qualche secondo. Lei sorseggia il drink.",m:"(Silenzio.)",o:[
 ["Rimani tranquillo, sorridi e poi: «Prima mi dicevi che hai vissuto a Bologna… com'era la tua vita lì?»",2,"Accetti il silenzio come normale e riprendi un tema già emerso: ramificazione efficace e sicura."],
 ["Ehm… quindi… che tempo strano oggi, eh?",1,"Rompe il silenzio, ma in modo nervoso e generico. Il silenzio non va temuto."],
 ["Scusa, sono pessimo a parlare, non so mai cosa dire.",0,"Ti svaluti ad alta voce e trasmetti insicurezza. Il silenzio è normale: usalo per pensare."]]},
{c:3,s:"Sei in un gruppo di amici di amici. La conversazione si è spenta.",m:"(Tutti guardano il telefono.)",o:[
 ["Domanda seria: se doveste mangiare un solo piatto per il resto della vita, quale scegliereste?",2,"Una domanda aperta e giocosa riattiva tutto il gruppo. Facile, positiva, senza schieramenti."],
 ["Allora, cosa ne pensate delle elezioni?",0,"Politica: uno dei temi polemici che la guida consiglia di evitare."],
 ["Prendi anche tu il telefono.",0,"Ti adegui al disinteresse invece di generare energia."]]},
{c:3,s:"State camminando insieme e nessuno dei due parla da un po'.",m:"(Lei guarda le vetrine.)",o:[
 ["Noti una vetrina e dici: «Quella giacca gialla: o la indossi con estremo coraggio o non la indossi proprio. Tu la prenderesti?»",2,"Osservi l'ambiente per trovare argomenti, con un tocco di umorismo: esattamente ciò che suggerisce il modulo sugli argomenti."],
 ["Chiedi: «Ti stai annoiando?»",0,"Trasmette ansia e mette lei nella posizione di doverti rassicurare."],
 ["Resti in silenzio e controlli il telefono.",0,"Il silenzio va bene, ma il telefono comunica disinteresse."]]},
{c:3,s:"In chat, l'ultima risposta di lei è stata «ahah sì». Il dialogo si sta spegnendo.",m:"ahah sì",o:[
 ["ok",0,"Lasci morire la conversazione."],
 ["Cambio argomento senza preavviso: qual è la cosa più spontanea che hai fatto quest'anno?",2,"Cambio di tema dichiarato con ironia e domanda aperta che risveglia emozioni positive."],
 ["Perché rispondi così? Sei arrabbiata?",0,"Interpretazione ansiosa e reattiva. Mantieni la leggerezza."]]},
{c:4,s:"Al bar, lei ti prende in giro perché hai ordinato un tè invece di un cocktail.",m:"Un tè? Seriamente? Sei il tipo da vestaglia e pantofole alle nove?",o:[
 ["Ehm no, è che domani lavoro presto… di solito bevo, giuro.",0,"Ti giustifichi: hai preso la sfida sul serio. La guida spiega che l'eccesso di negazione spesso è una prova."],
 ["Alle nove? Ti prego. Alle otto e mezza sono già sotto le coperte con la camomilla. Ti ho deluso?",2,"Accetti la sfida con autoironia e rilanci giocando: rispondi a una prova con calma e umorismo."],
 ["Non sono affari tuoi cosa bevo.",0,"Reattivo e difensivo. Spegni il gioco."]]},
{c:4,s:"Lei ti dice che è competitiva a ogni gioco.",m:"Ti avverto, a biliardo non ho mai perso.",o:[
 ["Allora preparati a vivere un'esperienza nuova. Chi perde offre il gelato?",2,"Sfida giocosa e reciproca, con una posta leggera che crea un pretesto per continuare."],
 ["Ah, io sono scarsissimo.",1,"Sincero, ma rinunci al gioco che lei ti sta proponendo."],
 ["Impossibile, le donne non sanno giocare a biliardo.",0,"Stereotipo irrispettoso: l'umorismo non deve mai ferire."]]},
{c:4,s:"Durante la conversazione lei ride spesso e ti tocca il braccio quando scherzate.",m:"Sei proprio scemo, ahah!",o:[
 ["Mantieni lo sguardo un secondo in più, sorridi e con voce più lenta: «Lo so. Ma ti sto facendo ridere, quindi funziona».",2,"Leggi i segnali (risate, contatto) e alzi leggermente l'intenzione: sguardo più lungo, voce più lenta."],
 ["Scusa, non volevo offenderti.",0,"Prendi il gioco come un'accusa. Lei sta ridendo: è un segnale positivo."],
 ["Ahah grazie.",1,"Neutro. Non rovina nulla, ma non approfitti del momento di complicità."]]},
{c:4,s:"Le hai fatto un complimento sul suo stile e lei lo ribalta.",m:"Mmm, scommetto che lo dici a tutte.",o:[
 ["No giuro, sei l'unica, davvero!",0,"La giustificazione eccessiva mostra bisogno di approvazione."],
 ["Solo a quelle con una giacca così. Finora sei la prima.",2,"Risposta ironica, serena e non bisognosa: superi la prova senza perdere il tono giocoso."],
 ["Vabbè, pensa quello che vuoi.",0,"Chiudi in modo freddo e reattivo."]]},
{c:5,s:"Lei ti racconta che sta attraversando un periodo difficile in famiglia.",m:"Scusa, ti sto raccontando cose pesanti… è solo che è un periodo complicato.",o:[
 ["Non scusarti. Mi fa piacere che tu me lo racconti. Come stai vivendo tutto questo?",2,"Empatia e ascolto: la fai sentire a suo agio nell'essere se stessa. Qui l'umorismo arriverà dopo, con delicatezza."],
 ["Dai, non pensarci, parliamo di cose belle!",0,"Minimizzi le sue emozioni. L'umorismo alleggerisce, ma solo dopo averla ascoltata."],
 ["Anche io ho problemi in famiglia, ti racconto…",0,"Riporti tutto su di te nel momento in cui lei ha bisogno di essere ascoltata."]]},
{c:5,s:"Parlate dei vostri sogni.",m:"Ho sempre desiderato imparare a ballare il tango, ma mi vergogno.",o:[
 ["Il tango? Non fa per me.",0,"Chiude la porta proprio sul sogno che ti ha confidato."],
 ["Cosa ti attira del tango? Te lo immagini in una sala a Buenos Aires o in una lezione sotto casa?",2,"Ramifichi il suo sogno e la fai immaginare: sta rivivendo emozioni positive in tua presenza."],
 ["Non devi vergognarti, è stupido vergognarsi.",1,"L'intenzione è buona ma il tono giudica la sua emozione."]]},
{c:5,s:"Ti racconta un ricordo d'infanzia felice con la nonna.",m:"Ogni domenica facevamo le tagliatelle insieme. Mi manca tantissimo quel profumo.",o:[
 ["Rispecchi l'emozione nel volto e chiedi: «Qual era il suo segreto per le tagliatelle?»",2,"Espressioni di comprensione e domanda che le fa rivivere il ricordo legandolo a te: connessione interna."],
 ["Io odio cucinare.",0,"Ignori l'emozione e chiudi il tema."],
 ["Che bello. Comunque, che lavoro fai?",0,"Cambi argomento proprio quando lei si apre: segnale di disinteresse."]]},
{c:5,s:"Dopo una lunga conversazione profonda, il tono è diventato un po' malinconico.",m:"Wow, siamo finiti a parlare di cose serie, eh.",o:[
 ["Già. Sento che dobbiamo bilanciare: ora tocca alla domanda più stupida della serata. Pizza con l'ananas: sì o no?",2,"Usi l'umorismo per rompere la pesantezza al momento giusto, come suggerisce la guida."],
 ["Sì, la vita è dura.",0,"Alimenti la negatività invece di alleggerire."],
 ["Scusa, ti ho annoiata.",0,"Ti svaluti senza motivo: era una conversazione profonda, non noiosa."]]},
{c:6,s:"Ti sei avvicinato a una ragazza in un locale. Risponde con poche parole e guarda le amiche.",m:"Sì… scusa, sono qui con le mie amiche.",o:[
 ["Certo, scusa il disturbo. Buona serata!",2,"Riconosci i segnali di non ricettività, chiudi con eleganza e conservi la tua sicurezza. Non sprechi energia."],
 ["Dai, solo cinque minuti, le tue amiche possono aspettare.",0,"Insistere dopo un segnale chiaro è irrispettoso e mostra carenza."],
 ["Ok… comunque non eri neanche il mio tipo.",0,"Reazione orgogliosa e reattiva: trasforma un normale «no» in una scena sgradevole."]]},
{c:6,s:"Hai proposto un appuntamento in chat.",m:"Sei carino, ma in questo periodo non sto cercando nessuno.",o:[
 ["Capito, grazie della sincerità. Mi ha fatto piacere chiacchierare con te.",2,"Accetti con serenità: nessuna carenza, nessuna reattività. È la risposta di chi sa di avere valore."],
 ["Perché? Cosa ho fatto di sbagliato?",0,"Cerchi approvazione e la metti in difficoltà."],
 ["Vabbè, peggio per te.",0,"Risposta reattiva: la guida dice di non abbassarsi a toni scortesi."]]},
{c:6,s:"Racconti una battuta a un gruppo e nessuno ride.",m:"(Silenzio imbarazzato.)",o:[
 ["Sorridi e dici: «Ok, quella la tolgo dal repertorio. Il mio agente sarà deluso».",2,"Autoironia serena: trasformi il momento in una risata. Non lasci che una battuta definisca come ti percepiscono."],
 ["Spieghi la battuta per due minuti.",0,"Aumenti l'imbarazzo e mostri bisogno di approvazione."],
 ["Ti chiudi e non parli più per il resto della serata.",0,"Un piccolo fallimento non deve condizionare la serata. Il disagio fa parte dell'allenamento."]]},
{c:6,s:"Dopo un approccio andato male, un tuo amico ti prende in giro.",m:"Ahah, ti ha proprio ignorato! Che figura!",o:[
 ["Sì, e domani ci riprovo con qualcun'altra. Almeno io gioco la partita.",2,"Mentalità sagace: il disagio è il tuo migliore amico. Il rifiuto è parte del processo."],
 ["Non mi interessava davvero.",1,"Proteggi l'ego, ma perdi l'occasione di imparare dall'esperienza."],
 ["Hai ragione, sono negato. Non ci provo più.",0,"Lasci che un singolo episodio definisca il tuo valore. La paura scompare solo con la pratica."]]},
{c:7,s:"Al primo giorno in un nuovo corso di fotografia, siedi accanto a uno sconosciuto.",m:"Speriamo che il corso sia meno noioso di quello dell'anno scorso.",o:[
 ["Ah, l'hai già fatto un corso? Com'era? Io sono alla prima esperienza seria.",2,"Ramifichi ciò che ha detto con una domanda aperta e condividi qualcosa di te: reciprocità."],
 ["Mm.",0,"Risposta chiusa che spegne la conversazione."],
 ["I corsi sono sempre noiosi.",1,"Continui il dialogo ma con negatività."]]},
{c:7,s:"A una festa, l'amico che ti ha invitato ti presenta a un gruppo che non conosci.",m:"Ragazzi, lui è Marco!",o:[
 ["Saluti tutti, guardi ognuno negli occhi e poi: «Come vi conoscete voi? Voglio la versione ufficiale e quella vera».",2,"Contatto visivo, apertura e umorismo: il gruppo si sente coinvolto e tu entri con naturalezza."],
 ["«Ciao» e resti in silenzio vicino al tuo amico.",0,"Ti metti in disparte: la timidezza si vede subito nel linguaggio del corpo."],
 ["Inizi a parlare del tuo lavoro per cinque minuti.",0,"Non sei socialmente generoso: la conversazione non riguarda solo te."]]},
{c:7,s:"In palestra, uno sconosciuto sta usando l'attrezzo che ti serve.",m:"(Finisce la serie e si asciuga il sudore.)",o:[
 ["«Ti manca molto? Tranquillo, intanto rubo con gli occhi la tecnica. Da quanto ti alleni?»",2,"Una richiesta pratica si trasforma in conversazione: è il trucco della richiesta di informazioni."],
 ["Aspetti in silenzio a braccia incrociate guardandolo.",0,"Linguaggio del corpo chiuso e impaziente: comunica ostilità."],
 ["«Hai finito?»",1,"Funzionale, ma nessuna apertura."]]},
{c:7,s:"Durante la pausa pranzo, un nuovo collega mangia da solo.",m:"(Ti guarda e ti fa un cenno con la testa.)",o:[
 ["Ti siedi e chiedi: «Allora, come stanno andando i primi giorni? Cosa ti ha sorpreso di più finora?»",2,"Generosità sociale e domanda aperta. Accogli chi è nuovo: è così che si costruisce una vita sociale ricca."],
 ["Ricambi il cenno e vai via.",1,"Educato, ma perdi un'occasione semplice di allenare il modo comunicativo."],
 ["Ti siedi e controlli il telefono.",0,"La presenza senza attenzione comunica disinteresse."]]},
{c:0,s:"Al supermercato, una ragazza cerca qualcosa sullo scaffale alto senza riuscirci.",m:"Ugh, perché mettono sempre tutto così in alto?",o:[
 ["Prendi il barattolo e glielo passi: «Servizio di consegna ad altezza. La prima volta è gratis».",2,"Gesto gentile, umorismo leggero e un aggancio naturale per continuare."],
 ["Glielo passi senza dire nulla e te ne vai.",1,"Gentile, ma nessuna interazione."],
 ["Ridi e dici: «Sei un po' bassa, eh».",0,"Una battuta sul suo aspetto rischia di ferire: osserva sempre il contesto."]]},
{c:1,s:"Lei ti chiede cosa ti piace fare nel tempo libero.",m:"E tu cosa fai quando non lavori?",o:[
 ["Niente di particolare, guardo la TV.",0,"Ti svaluti. Anche le passioni semplici, raccontate con convinzione, diventano interessanti."],
 ["Da un anno sto imparando a fare fotografie di strada: mi piace catturare le persone quando non sanno di essere osservate. Tu cosa fai quando perdi la cognizione del tempo?",2,"Parli di ciò che vivi con entusiasmo e passi a FORD (Ricreazione) con una domanda aperta."],
 ["Palestra, lavoro, amici. Le solite cose.",1,"Risposta corretta ma piatta: dai poco materiale su cui costruire."]]}
];

window.TOPICS = {
 "Primo appuntamento":[
  ["FORD · Sogni","Se potessi prenderti un anno sabbatico, dove andresti e cosa faresti?","Ramifica: cosa la blocca oggi? Come immagina una giornata tipo?"],
  ["FORD · Famiglia","Sei più simile a tua madre o a tuo padre?","Ramifica: in cosa? Quale abitudine familiare ti porti dietro?"],
  ["FORD · Ricreazione","Cosa fai quando perdi completamente la cognizione del tempo?","Associa: ricordi d'infanzia, luoghi, persone con cui lo condivide."],
  ["FORD · Occupazione","Qual è la parte del tuo lavoro che nessuno immagina?","Ramifica: l'episodio più assurdo, cosa cambierebbe se fosse il capo."],
  ["Ramificazione","Qual è il viaggio che ricordi con più nostalgia?","Sottotemi: il cibo, la persona conosciuta, la cosa che ti ha sorpreso."],
  ["Storia","Raccontami una cosa che hai fatto per la prima volta di recente.","Rispondi con una tua storia di dopamina sullo stesso tema."],
  ["Associazione","Qual è il piatto che ti fa sentire a casa?","Associa: chi lo cucinava, una ricetta, un ristorante da provare insieme."]],
 "Instagram":[
  ["Storia","Rispondi a una sua storia di viaggio: «Questo posto è nella mia lista. Il momento migliore della giornata lì?»","Ramifica: dove ha mangiato meglio, cosa consiglierebbe."],
  ["Umorismo","A una foto con il caffè: «Questa tazza ha l'aria di una che ne ha viste tante. Che storia ha?»","Gioca sull'oggetto, poi passa alle sue abitudini mattutine."],
  ["FORD · Ricreazione","«Ho visto che ti alleni spesso. Da quanto? Cosa ti ha fatto iniziare?»","Collegati a un dettaglio della sua routine."],
  ["Associazione","A un post su un libro: «Se dovessi consigliarmi un solo libro, quale e perché?»","Associa: film tratti, autori, il posto dove le piace leggere."],
  ["Dalla chat all'incontro","«Abbiamo troppe cose da dirci per farlo in chat. Un caffè giovedì?»","Usala solo quando l'interesse è chiaramente reciproco."],
  ["FORD · Sogni","«Se domani potessi trasferirti in un'altra città, quale sceglieresti?»","Ramifica: perché proprio lì, cosa farebbe il primo giorno."]],
 "Conoscere una persona nuova":[
  ["Contesto","Commenta qualcosa intorno a voi: «Questa musica è perfetta o terribile, non riesco a decidere».","Osservare l'ambiente batte qualsiasi frase fatta."],
  ["Richiesta di informazioni","«Conosci un buon posto qui vicino per pranzare?»","Dopo la risposta: «E tu cosa prendi di solito?»"],
  ["FORD · Occupazione","«Cosa ti porta qui oggi?»","Ramifica in base alla risposta: lavoro, studio, passioni."],
  ["Ramificazione","«Come hai scoperto questo posto?»","Sottotemi: altri posti preferiti, il quartiere, da quanto vive in città."],
  ["Apripista diretto","«Ti ho notata e volevo presentarmi. Sono…»","Corpo calmo, voce lenta. Poi lascia spazio alla sua reazione."],
  ["Associazione","«Bel libro / maglietta / borsa: c'è una storia dietro?»","Associa ciò che ti racconta a una tua esperienza simile."]],
 "Conversazione di gruppo":[
  ["Gioco","«Domanda per tutti: se doveste mangiare un solo piatto per sempre, quale?»","Coinvolge tutti e non ha schieramenti."],
  ["Storia","«Qual è la cosa più assurda che vi è successa in vacanza?»","Prepara la tua storia di dopamina per rilanciare."],
  ["FORD · Sogni","«Se vinceste un milione domani, qual è la prima cosa folle che fareste?»","Ramifica la risposta più divertente."],
  ["Connessione","«Come vi siete conosciuti voi?»","Fa raccontare storie condivise e ti fa capire le dinamiche del gruppo."],
  ["Umorismo","«Ok, votazione: chi in questo gruppo sopravviverebbe a un'apocalisse zombie?»","Leggero e coinvolgente; osserva chi si anima di più."],
  ["FORD · Ricreazione","«Qual è la serie che consigliereste anche a vostra nonna?»","Associa: generi, attori, binge watching."]],
 "Silenzio imbarazzante":[
  ["Ritorno al tema","«Prima mi dicevi di… raccontami meglio.»","Riprendere un tema già emerso è la via più naturale."],
  ["Osservazione","Commenta qualcosa che vedi: la persona al tavolo accanto, un oggetto, la musica.","L'ambiente è una fonte infinita di argomenti."],
  ["Domanda giocosa","«Domanda importantissima: colazione dolce o salata?»","Leggera, rompe il ghiaccio, si ramifica in abitudini e viaggi."],
  ["FORD · Sogni","«C'è qualcosa che vorresti imparare quest'anno?»","Porta la conversazione su emozioni positive."],
  ["Accetta il silenzio","Sorridi, bevi un sorso, guarda intorno con calma. Poi riprendi.","Il silenzio è normale: chi sa di avere valore non ha fretta."],
  ["Storia","«Sai cosa mi è successo oggi?» e racconta un piccolo episodio.","Una mini-storia di dopamina rimette in moto il dialogo."]]
};

window.VOICE = [
 {id:"v1",cat:"Dizione",t:"Scioglilingua di riscaldamento",sec:60,steps:["Pronuncia lentamente, articolando ogni sillaba.","Ripeti aumentando gradualmente la velocità senza perdere chiarezza.","Termina con una ripetizione lenta e perfetta."],text:"Trentatré trentini entrarono a Trento tutti e trentatré trotterellando. — Sopra la panca la capra campa, sotto la panca la capra crepa."},
 {id:"v2",cat:"Modulazione",t:"Una frase, tre emozioni",sec:90,steps:["Leggi la frase con entusiasmo: tono più alto.","Leggila con calma e intimità: voce più lenta e grave.","Leggila con mistero: abbassa il volume e rallenta sulle ultime parole."],text:"«Non ci crederai, ma oggi è successa una cosa che cambierà tutto.»"},
 {id:"v3",cat:"Ritmo",t:"Veloce, lento, veloce",sec:90,steps:["Leggi il testo a velocità normale.","Rileggilo rallentando nei punti importanti.","Accelera nelle parti descrittive e rallenta nella conclusione."],text:"«Ero in ritardo, correvo per le scale, il treno stava partendo, le porte si chiudevano… e poi l'ho vista. Si è girata. E ha sorriso.»"},
 {id:"v4",cat:"Pause",t:"Il potere del silenzio",sec:60,steps:["Leggi inserendo una pausa di due secondi dove trovi il simbolo /.","Mantieni lo sguardo fisso in avanti durante le pause.","Nota come le pause aumentano la tensione."],text:"«Sai qual è la cosa più importante che ho imparato? / Che nessuno è sopra di te. / Nessuno. / Nemmeno chi ti piace di più.»"},
 {id:"v5",cat:"Articolazione",t:"La penna tra i denti",sec:120,steps:["Tieni una penna orizzontalmente tra i denti (o immagina di farlo).","Leggi il testo cercando di essere comprensibile.","Togli la penna e rileggi: noterai una pronuncia più nitida."],text:"«La comunicazione apre porte e opportunità, sia nel campo professionale sia in quello personale. Chi sa conversare costruisce una vita sociale interessante.»"},
 {id:"v6",cat:"Lettura ad alta voce",t:"Lettura espressiva",sec:120,steps:["Leggi il brano come se lo raccontassi a un amico.","Usa le mani per accompagnare i passaggi chiave.","Registrati e riascolta: dove la voce è piatta?"],text:"«L'essenza di una conversazione è l'autodivertimento. Conversa molto, perché più ripeti qualcosa, più diventi bravo a farlo. Fai in modo che la tua mente si abitui a parlare con persone sconosciute e così dominerai il gioco.»"},
 {id:"v7",cat:"Modulazione",t:"Voce dell'intenzione",sec:60,steps:["Di' la frase in modalità amichevole, veloce e leggera.","Ripetila più lentamente, con voce più grave e sguardo prolungato.","Confronta le due versioni: cosa cambia nella percezione?"],text:"«Mi piace stare con te. Venerdì ti porto in un posto che secondo me ti piacerà.»"},
 {id:"v8",cat:"Dizione",t:"Vocali aperte",sec:60,steps:["Esagera l'apertura della bocca su ogni vocale: A, E, I, O, U.","Leggi la frase mantenendo vocali piene.","Rileggi a velocità naturale."],text:"«Ama, osa, apri, ascolta: ogni volta che parli, generi valore.»"}
];

window.LEVELS = [
 {n:1,t:"Principiante",min:0},{n:2,t:"Comunicatore",min:500},{n:3,t:"Stratega sociale",min:1300},
 {n:4,t:"Carismatico",min:2400},{n:5,t:"Maestro della conversazione",min:3800}
];
window.ACHIEVEMENTS = [
 {id:"first",t:"Primo passo",d:"Completa la tua prima lezione o missione",icon:"footprints"},
 {id:"mind",t:"Mentalità vincente",d:"Completa la Fase 1 della sfida",icon:"brain"},
 {id:"comm",t:"Comunicatore",d:"Completa 10 lezioni della guida",icon:"message"},
 {id:"streak",t:"Costanza",d:"Raggiungi 7 giorni consecutivi di attività",icon:"flame"},
 {id:"master",t:"Maestro della conversazione",d:"Rispondi in modo ottimale a 20 scenari del simulatore",icon:"crown"},
 {id:"done",t:"Missione compiuta",d:"Completa tutti i 21 giorni della sfida",icon:"trophy"}
];
