let  ai=["claude","chatgpt","deepseek","grok"];
for(let i=0; i<ai.length; i++){
    console.log(ai[i]);
}


let number=[5,10,15];
number.push(20);
console.log(number);
number.pop();
console.log(number);

let numbers=[1,2,3,4,5,6,7,8,9,10];
for (let i=0; i<numbers.length;i++){
    console.log(numbers[i]);
}

for(let j=0;j<numbers.length;j++){
    if(numbers[j] % 2 === 0){
  console.log(numbers[j]+""+" is even");
    }
    else{
        console.log(numbers[j]+""+" is odd");
    }
}

let myfam=["fkie","gech","fentahun","workie","atsed"];
for(let myfams of myfam){
    console.log("hello "+myfams);
}