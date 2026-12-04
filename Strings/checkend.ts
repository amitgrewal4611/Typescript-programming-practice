function checkend(input: string, word: string): boolean {
    
    return input.endsWith(word);
}

console.log(checkend("amit kumar grewal", "gupta"))

if (checkend("rohit sharma", "ma")) {
    console.log("this is correct")
}
else {
    console.log("thisis incorrect")
}