/*const inputbox = document.getElementById("input-box");
const listContainer = document.getElementById("list-Container");

function AddTask(){
    if(inputbox.value === '')
    {
        alert("You must write Something")
    }
    else{
        let li = document.createElement("il");
        li.innerHTML = inputbox.value;
        listContainer.appendChild(li);
    }
    inputbox.value = " ";
}*/

document.getElementById("add").addEventListener("click", function(){

    let input = document.getElementById("item").value;

    if(input !== ""){                      // This line prevents empty items
        let li = document.createElement("li");
        li.textContent = input;

        document.getElementById("list").appendChild(li); // This line adds items in the list in a form of unordered list 
        document.getElementById("item").value = ""; 
    }

    let items = document.getElementById("list").getElementsByTagName("li"); // This getElementsByTagName is used to find and get html elements that share the same tag name

    for(let i = 0; i < items.length; i++){
        if(i % 2 === 0){
            items[i].style.backgroundColor = "white";  // This code it first loops through thr items in my to do list after it check the postion of of an item using index i  item[i]
                                    // then after it will check if the index of an item is odd or even using i % 2 === 0 if odd  color= white else if position is even color yellow
        }else{
            items[i].style.backgroundColor = "yellow";
        }
    }

});

// This block of code is to remove an item from the list 
document.getElementById("remove").addEventListener("click", function(){
    let input = document.getElementById("item").value;

    if(input !== ""){
        let list = document.getElementById("list");
        let items = list.getElementsByTagName("li");
        let results = document.getElementById("results");

        let removedItem = ""; 

        for(let i = 0; i < items.length; i++){
            if(items[i].textContent.toLowerCase() === input.toLowerCase()){  // This loop will loop to check if the word you want to remove is in the list of items if it is there it removes it 
                removedItem = items[i].textContent;     //  This it  stores  the text that will be removed 
                list.removeChild(items[i]);
                break; 
            }
        }                                                                         
        results.innerHTML = `The removed item is: ${removedItem}`;  
        document.getElementById("item").value = ""; 
    }   
});

