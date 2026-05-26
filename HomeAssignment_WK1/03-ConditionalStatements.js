
//Function to check the browser name and print the output

function launchbrowser() {
    let browsername = "chrome"
    if (browsername == "chrome") {
        console.log("chrome browser");
    }
    else {
        console.log("Otherwise");
    }
}
launchbrowser()

//Function to check the test type



function runtests () {
    let testtype = "smoke"
    switch (testtype) {
        case "smoke":
            console.log("Smoke test");
            break;
        case "Sanity":
        console.log("Sanity test");
            break;
        case "Regression":
            console.log("Regression test");
            break;
        default:
    console.log("Otherwise");   
}
}
runtests()

