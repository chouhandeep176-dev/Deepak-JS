
// try and catch block -->

    let Name = "Deepak Chouhan Rajput Singh";

try{

    if(Name.length > 10)
        throw new Error("Name to long");

}
catch(err){

    console.log(err);

}
finally{
    console.log(Name);
}






