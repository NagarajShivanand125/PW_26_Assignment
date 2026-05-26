function studentResult() {
let marks = 92

    switch (true) {
        case (marks >= 90 && marks <= 100):
            console.log("Grade A+");
            break;
        case (marks >= 80 && marks < 90):
            console.log("Grade A");
            break;
        case (marks >= 70 && marks < 80):
            console.log("Grade B");
            break;
        default:
            console.log("Grade D");
    }       
}

studentResult()