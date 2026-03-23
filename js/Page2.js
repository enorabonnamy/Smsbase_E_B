let data;
let taille = ["grand","petit","moyen"];

function preload() {
  data = loadJSON("data.json");
}

let tsms = 0;




function setup(){
	let smsListe = data.corpus.sms;
    let nbrdesms = smsListe.length;
  console.log('nbr sms : '+nbrdesms); // affiche le nombre de sms 
//   console.log(smsListe[0].cont); //affiche le premier sms
  let texte = (random(smsListe).cont)


     if(typeof texte == 'object'){
    texte = texte.__text;
   }


   console.log(texte); 



   let p = createP(texte);

   

for (let i = 0; i < smsListe.length; i++) {
    let smsData = smsListe[i];


    let texte = smsData.cont;
     if (typeof texte == "object") {
      texte = texte.__text;
    }
       texte = miseEnExergue (texte, 'bonjour')
       texte = miseEnExergue (texte, 'Bisous')
    let p = createP(texte);

    let tsms = smsData.cont.length;


    if(tsms > 80) {
        p.addClass("grand");
    } else if (tsms < 60) {
        p.addClass("petit");
    } else {
        p.addClass("moyen");
    }
    
}


p.style('color','hsl(90,50%,' + c )











  }

