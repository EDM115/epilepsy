var i = 0;
var intervalId = window.setInterval(
  /* function change() {
    // This slows down the browser until it eats all the RAM and crash (tho it works a bit)
    for (let colour = 0; colour < 0x1000000; colour++) { 
      let hexCode = '#' + colour.toString(16).padStart(6, "0"); 
      document.body.style.backgroundColor = hexCode;
      console.log(hexCode);
    }
  } */
  function change() {
    var color = ["aliceblue", "aquamarine", "cyan", "fuchsia", "green", "magenta", "yellow", "red", "white"];
    document.body.style.backgroundColor = color[i];
    console.log(color[i]);
    i = (i + 1) % color.length;
  }
, 1);
