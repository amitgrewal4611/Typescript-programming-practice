function isincluded(v1:string ,v2: string):boolean{
    
    const lowercasev1:string = v1.toLowerCase();
    const lowercasev2:string = v2.toLowerCase();
    const bool:boolean=lowercasev1.includes(lowercasev2)
    return bool;
}

if(isincluded("i am an indian" , "INDIAN")){
    console.log("this is right")
}
else{
    console.log("invalid data")
} 