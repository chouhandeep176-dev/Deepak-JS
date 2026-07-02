/* API-Calls --> */


// using promises -->

fetch("https://pokeapi.co/api/v2/pokemon-species/mew")
  .then((response) => {
    return response.json();
  })
  .then((data) => {
    console.log("Name is " + data.names[1].name + " and color is ", data.color.name);
  })
  .catch((err) => {
    console.log("Error : ", err);
  });

// using async and await -->

(async function(prams) {

    try {

        let response = await fetch(
          "https://pokeapi.co/api/v2/pokemon-species/pichu"
        );
        let data = await response.json();
    console.log(
      "Name is " + data.names[1].name + " and color is ",
      data.color.name
    );

    }
    catch(error) {
        console.log("ERROR : ", error);
    }
    
})()
