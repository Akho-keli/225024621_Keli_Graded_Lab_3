document.getElementById("Execute").onclick = function() {
    let sentence = document.getElementById("sentence").value; //HEre why are trying to get the html elements by id //

    let words = sentence.trim().split(" "); // Here i am tring to remove the space at the benning and in the end of the sentence

    let special_char = "!@#$%^&*:'.,-+/?" // I was trying to delcar the special characters

    let count = words.length; //  i am  getting the length  of the words 
    document.getElementById("sent-count").value = count; // i am displaying the number of words in the sentence

    let output = ""; // fixed extra space
    for (let i = 0; i < words.length; i++) { // I am looping through each and every word in the sentence
        if(
            !words[i].includes("!") || !words[i].includes("@") || !words[i].includes("#") || !words[i].includes("$") ||
            !words[i].includes("%") || !words[i].includes("^") || !words[i].includes("&") || !words[i].includes("*") ||
            !words[i].includes("-") || !words[i].includes("(") || !words[i].includes(")") || !words[i].includes(",") ||
            !words[i].includes(".") || !words[i].includes("?") || !words[i].includes(":")  ||!words[i].includes("+") ||
            !words[i].includes("/") || !words[i].includes(">") || !words[i].includes("<")
        ) 
        {
            output += words[i] + " ";
        }
    }

    // Move this inside the function
    document.getElementById("words").innerHTML = output; // I am displaying the sentence
};


/*let output = "";

for (let i = 0; i < sentences.length; i++) {
    if(sentences[i].trim() !== ""){
        output += "<u>" + sentences[i].trim() + "</u><br>";
    }
} */
