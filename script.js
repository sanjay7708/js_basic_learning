let marks=40
let bonus=5

marks+=bonus

let Grade=""
if (marks>=90){
    Grade="Grade A"
}

else if(marks>=70){
    Grade="Grade B"

}

else if(marks>=50){
    Grade="Grade C"

}

else{
    Grade="Grade F"
}


console.log(Grade)

let result=marks>=50?"Pass":"Fail"

console.log(result)

switch(Grade){
    case "Grade A":
        console.log('Excellent!')
        break
    case "Grade B":
        console.log('Good')
        break
    case "Grade C":
        console.log("Average")
        break
    default:
        console.log("Needs Improvement")
}