// define variable myImage from the class img on the document
const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/willow_fossil.jpg") {
        myImage.setAttribute("src", "images/willow_fossil clicked.jpg");
    } else {
        myImage.setAttribute("src", "images/willow_fossil.jpg")
    }
});




































// Graveyard

// Example Code from Mozilla to define and change variables from the website
// // store reference to the <h1> in a variable
// const myHeading = document.querySelector("h1");
// // update the text content of the <h1>
// myHeading.textContent = "Hello world!"

