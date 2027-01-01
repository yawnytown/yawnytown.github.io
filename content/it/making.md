---
title: Come è fatto
---
Le idee, la direzione e la musica originale sono mie. Claude (Opus 5.6) ha scritto tutto il codice e fatto la maggior parte dei disegni. Non ho usato generatori di immagini: il villaggio è fatto di modelli 3D, e l’inchiostro e la matita li disegna il codice mentre giochi.

## La scelta dello stile

All’inizio non ho descritto nessuno stile. Ho chiesto lo stesso villaggio in nove stili, poi ne ho confrontati due alla volta fino a metterli tutti in ordine.

![Lo stesso villaggio in nove stili: giocattolo lucido, argilla, feltro, giocattolo da libro illustrato, acquerello, inchiostro acquerellato, carta dipinta, pastello e matita colorata](PICS/looks.webp)

Pensavo di volere l’acquerello ed è arrivato ultimo. Ha vinto l’inchiostro acquerellato, seconda la matita colorata. Ho chiesto un secondo giro con i miei preferiti mescolati, e lì ha vinto l’inchiostro sopra la matita.

![Lo stesso villaggio a inchiostro sopra la matita](PICS/made-ink.webp)

## I modelli

La maggior parte dei modelli viene da Blender, ma nessuno li ha modellati a mano. Claude scrive degli script in Python e Blender li esegue senza nemmeno aprire la finestra. Un cervo è uno script breve: qualche tubo e qualche palla, dove si piegano le zampe, di che colore è ogni parte. Per fare una volpe si parte dal cane e si cambiano alcuni numeri.

Oggi i modelli sono più di 1.800, contando tutte le varianti. Le case da impilare e gli alberi li costruisce il codice direttamente nel browser, perché devono cambiare mentre costruisci.

I modelli non hanno texture. Ogni parte ha solo un numero che dice di che colore è, preso da un elenco unico per tutto il gioco.

## Dal modello al disegno

Questo è lo stesso angolo di villaggio, uno strato alla volta. Il gioco rifà tutto a ogni fotogramma, con three.js e uno shader (un piccolo programma che gira sulla scheda grafica).

**1. Le forme.** Solo i modelli, la luce e le ombre.

![Una casetta, un pozzo, una mucca, un gatto e due abitanti come forme grigie](PICS/step1.webp)

**2. I colori.** Piatti, presi dall’elenco.

![La stessa scena a colori piatti, senza ombre](PICS/step2.webp)

**3. L’inchiostro.** Il codice cerca i punti in cui finisce una cosa e ne comincia un’altra, o in cui una superficie piega di netto, e lì mette una linea. Lo fa due volte, con un tremolio, e le due linee non coincidono mai del tutto. Gran parte dell’effetto disegnato a mano viene da qui.

![La stessa scena con le sole linee a inchiostro sulla carta](PICS/step3.webp)

**4. La matita.** Tratti del colore di ogni cosa, e dove c’è ombra un secondo strato più scuro in un’altra direzione. Un po’ di carta resta scoperta, e il colore non arriva sempre fino alla linea.

![La stessa scena colorata a matita, senza inchiostro](PICS/step4.webp)

**5. Tutto insieme.**

![La scena finita, inchiostro sopra la matita](PICS/step5.webp)

## Tratti che stanno fermi

Nelle prime versioni i tratti di matita scivolavano ogni volta che giravi la visuale.

![Una delle prime versioni: i tratti dello stesso tetto cambiano quando la visuale gira](PICS/made-turn.webp)

Abbiamo risolto attaccandoli alle cose invece che allo schermo. I tratti di un tetto adesso appartengono a quel tetto, e anche il tremolio della linea. Quando ti avvicini diventano più fini, un po’ alla volta.

## Uno stile uguale per tutto

Il disegno arriva alla fine, quindi un modello nuovo riceve lo stesso inchiostro e la stessa matita di tutto il resto. Deve solo usare i colori dell’elenco.

Per pulsanti e icone non è automatico. Se non ripeto ogni volta "disegnato a mano", sembrano grafica vettoriale.

## Lavorare con Claude

- Chiedo delle opzioni e scelgo, anche quando penso di sapere già cosa voglio.
- Poi gioco e scrivo tutto quello che mi dà fastidio, con gli screenshot. Non cerco di scrivere prompt perfetti: dico cosa non mi piace e cosa vorrei al suo posto.
- Ogni parte del gioco ha la sua chat (meteo, musica, animali e così via), altrimenti si pestano i piedi.
- Le decisioni e i miei gusti finiscono in una raccolta di note, così non devo ripeterli.

## Cosa è andato storto

- I primi abitanti erano tutti stravaganti e i testi si sforzavano troppo. Li ho fatti riscrivere più normali e ora vanno molto meglio.
- Claude ama mettere piccole spiegazioni sotto ogni impostazione. Io continuo a toglierle.
- Per un po’ la cameretta è stata di plastica, come un giocattolo. L’idea era buona ma il risultato no, quindi ora è ad acquerello e pastello e resta sullo sfondo.
- Ridisegnare tutto a ogni fotogramma è pesante. Serve un computer discreto, e sui telefoni è ancora lento.

E una volta è venuto tutto nero.

![Il villaggio con case e alberi riempiti di nero](PICS/made-black.webp)

Tutto quello che hanno fatto altre persone, dalle registrazioni al carattere delle scritte, è in [Grazie a](THANKS).
