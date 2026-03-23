function preload() {
  data = loadJSON("data.json");
}




function setup() {
  createCanvas(windowWidth, windowHeight);

//   background(255);



  colorMode(RGB, 255, 255, 255, 1);

  
  


  let smsListe = data.corpus.sms;




    let nbrdesms = smsListe.length;
  let texte = random(smsListe).cont;

  if(typeof texte == 'object'){
    texte = texte.__text;
   }


   for (let i = 0; i <500;i++){
    let smsdata = smsListe[i];
    let texte = smsdata.cont;

    let tailleMessage = smsdata.cont.length;

    if (typeof texte == "object") {
      texte = texte.__text;
    }

    let p = createP(texte);




p.addClass("Texte"); 


   }
   

// background(0,25,0)

     strokeWeight(4); //Vertfluo
  stroke(0, 255, 0, 1);

  fill (0, 255, 0, 1);

  triangle(400, 0, 500, 500, 600, 0);


  strokeWeight(4);
  stroke(255, 0, 0, 1); //Rouge

  fill (255, 0, 0, 1);

  triangle(1000, 100, 1500, 500, 1300, 100);


  strokeWeight(4);

  stroke(127, 0, 255, 1); //violet

  fill (127, 0, 255, 1);

  triangle(20, 1000, 200, 700, 380, 1000);


strokeWeight(4);

  stroke(255, 128, 0, 1); //Orange

  fill (255, 128, 0, 1);

  triangle(1400, 1100, 800, 300, 1200, 1000);





  strokeWeight(4);

  stroke(255, 0, 255, 1); //Rosebonbon

  fill (255, 0, 255, 1);

  triangle(1000, 1600, 1000, 850, 1600, windowHeight);
  


  strokeWeight(4);

  stroke(204, 0, 102, 1); //Rosefuschia

  fill (204, 0, 102, 1);

  triangle(0, 300, 400, 500, 0, 400);





   strokeWeight(4);

  stroke(0, 128, 255, 1); //Bleuciel

  fill (0, 128, 255, 1);

  triangle(250, 1500, 800, 500, 500, 1500);



  

  strokeWeight(4);

  stroke(0, 28, 255, 1); //Bleumarine

  fill (0, 28, 255, 1);

  triangle(850, 5000, 600, 500, 500, 5000);





  strokeWeight(4);

  stroke(150, 18, 75, 1); //Bordeaux

  fill (150, 18, 75, 1);

  triangle(2550, 700, 380, 400, 2800, 900);





  strokeWeight(4);

  stroke(0,250,154, 1); //Vert d'eau

  fill (0,250,154, 1);

  triangle(0, 700, 300, 400, 0, 1000);




   strokeWeight(4);

  stroke(255,20,147, 1); //Deeppink

  fill (255,20,147, 1);

  triangle(1400, 800, 2200, 1200, 2500, 130);






     strokeWeight(4);

  stroke(173,255,47, 1); //Greenyellow

  fill (173,255,47, 1);

  triangle(1600, 0, 1800, 900, 2300, 0);




       strokeWeight(4);

  stroke(75,0,130, 1); //Indigo

  fill (75,0,130, 1);

  triangle(3000, 650, 1400, 1400, 3000, 1300);
  
}