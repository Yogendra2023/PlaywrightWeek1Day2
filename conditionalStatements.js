function launchBrowser(browserName){
    if(browserName==='Chrome'){
        console.log(`Browser name is chrome`)
    } else {
        console.log(`Browser name is ${browserName}`)
    }
}

function runTests(testType){
    switch(testType){
        case "Sanity":
            console.log("Sanity Testing")
            break;
        case "Smoke":
            console.log("Smoke Testing")
            break;
        case "Regression":
            console.log("Regression Testing")
            break;
        default:
              console.log("Smoke Testing")
    } 
}

launchBrowser("Chrome")
launchBrowser("Firefox")
runTests("Smoke")
runTests("Sanity")
runTests("Regression")
runTests()