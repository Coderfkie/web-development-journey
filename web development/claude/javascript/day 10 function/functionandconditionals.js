//የጥያቄዎቹ መልስ 
//1.ኮዱን እንደገና ለመጠቀም፤ ኮድ አንድ ጊዜ ጽፈን ብዙ ጊዜ ለመጠቀም
//2. == loose ነው === strict ነው
//3. and && = "እና" (ሁለቱም true መሆን አለባቸው)  ፤   or  || = "ወይም" (አንዱ true ከሆነ በቂ ነው)


//ደረጃ 1 - calculate area Function ፡
function calculatearea (width,height){
return width*height;
}
console.log(calculatearea(50,10));


//ደረጃ 2 - Function + Conditional ጥምረት


function getgrade(score){
    if(score>=90){
    return "grade A+";
    }
    else if(score>=85){
    return "grade A";
    }
    else if(score>=80){
   return "grade A-";
    }
    else if(score>=75){
   return "grade B+";
    }

    else if(score>=70){
    return "grade B";

    }

    else if(score>=65){
   return "grade B-";
    }

    else if(score>=60){
   return "grade C+";
    }
     else if(score>=50){
   return "grade C";
    }

     else if(score>=45){
    return "grade C-";
    }
     else if(score>=40){
   return "grade D";
    }
    else{
        return "grade F";
    }
}
console.log(getgrade(64));


//ደረጃ 3 - የራስህ Function ፍጠር፡

function evenandodd(number){
    if(number%2===0){
     return "the number is Even";
    }
 else{
  return "the number is Odd";
 }
}

console.log(evenandodd(4));
           