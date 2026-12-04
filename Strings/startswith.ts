function start(input:string, word:string):boolean{
   
    return input.startsWith(word);
}

console.log(start("rahul dravid", "dravid"))

if (start("amit kumar" ,"amit")){
    console.log("this is correct")
}
else{
    console.log("this is incorrect")
}
