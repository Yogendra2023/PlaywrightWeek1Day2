let genderType = "Female"

function printGender(){
    let color = "Brown"
    if(genderType==="Female"){
        var age = 30
        let color = "Pink"
        console.log(`color inside the if block is ${color}`)
    }
    console.log(`color outside the if block is ${color}`)
    console.log(`The value of age is ${age}`)
}

printGender()
console.log(`The value of genderType is ${genderType}`)
genderType="Male"
printGender()
console.log(`The value of genderType is ${genderType}`)