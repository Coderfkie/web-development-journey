let myProfile = {
    name: "Fekadu",
    age: 21,
    university: "debre markos",
    skills: ["HTML", "CSS", "JavaScript"] ,

     introduction:function (){
    console.log(`HI,I'am ${this.name} and I study at ${this.university} and I have these skills ${this.skills} `);

}
};
myProfile.introduction();
    
console.log(myProfile.name);
console.log(myProfile.age);
console.log(myProfile.university);//way one
console.log(myProfile["university"]);//way two
console.log(myProfile);

console.log(myProfile.skills[0]);


function getgrade(score){
    if(score>=90) return "grade A+";
    else if(score>=85) return "grade A";
    else if(score>=80) return "grade A-";
    else if(score>=75) return "grade B+";
    else if(score>=70) return "grade B";
    else if(score>=65) return "grade B-";
    else if(score>=60) return "grade C+";
    else if(score>=50) return "grade C";
    else if(score>=45) return "grade C-";
    else if(score>=40) return "grade D";
    else return "grade F";
}

let students = [
    { name: "Fekadu", score: 85 },
    { name: "Sara", score: 92 },
    { name: "Abebe", score: 67 }
];

for(let student of students){
    console.log(`${student.name} scored ${student.score} (${getgrade(student.score)})`);
}


   

