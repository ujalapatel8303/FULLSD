function sum (a,b){
    return a+b;

}
function sumwithmsg(callb,msg){
    const result =callb(2,3);
    const finalresult="hi"+msg+"your score is "+result;
    console.log(finalresult);
}
sumwithmsg(sum," miss ujala ");