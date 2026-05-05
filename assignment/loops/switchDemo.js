

let str = "FAIL";

switch(str){

    case "PASSED":
        console.log("Test case is passed");
        break;
    case "SKIPPED":
        console.log("Test case is skipped");
        break;

    case "FAIL":
        console.log("Test case is Failed");
        break
    default:
        console.log("Test case status unknown");


}