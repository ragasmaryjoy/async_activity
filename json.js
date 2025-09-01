console.log("First message");

setTimeout(() => {
    console.log("Second message (after 2 seconds)");

}, 2000);
console.log("Third message");

fetch("https://api.adviceslip.com/advice")
.then(response => response.json())
.then(data => {
    console.log("Here's your advice:", data.slip.advice);

})
.catch(error => console.error("Error:", error));
async function getAdvice() {
    try{
        let responce = await fetch("https://adviceslip.com/advice");
        let data = await responce.json();
        console.log("Here's your advice:", data.slip.advice)
    } catch (error) {
        console.error("Error:", error);
    }
}

getAdvice();

