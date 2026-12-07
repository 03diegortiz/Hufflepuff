/* ADD FAVORITES */
//call the display function
displayFavorites();

//function called when add to favorites OR notes button is pressed
function addToFavorites() {
    //checks for saved hikes from local storage, split the string and store in new array
    let favoriteHikes = [];
    let savedHikes = localStorage.getItem("favorites");
    if (savedHikes !== null && savedHikes !== "") {
        favoriteHikes = savedHikes.split(",");
    }

    //makes sure it does not include selected hike already, then add it to our array, then updated localStorage
    if (!favoriteHikes.includes(selectedHike.id)) {
        favoriteHikes.push(selectedHike.id);
        localStorage.setItem("favorites", favoriteHikes);
    }
    
    console.log(localStorage.getItem("favorites"));
}
//function that displays trail-cards
function displayFavorites() {
    //check for saved hikes in local storage
    let favoriteHikes = [];
    let savedHikes = localStorage.getItem("favorites");
    if (savedHikes !== null && savedHikes !== "") {
        favoriteHikes = savedHikes.split(",");
    }

    //check for saved notes in local storage
    let savedNotes = [];
    let storedNotes = localStorage.getItem("hikeNotes");

    if (storedNotes !== null && storedNotes !== "") {
        savedNotes = storedNotes.split("|");
    }

    //select favorites container
    const favCards = document.querySelector("#fav-container");
    if (favCards === null) return;

    if (favoriteHikes.length > 0) {
    favCards.textContent = "";
    }
    
    //loop through hike data, if IDs match, update innerHTML to show hike info
    for(let hike of hikes) {
        if(favoriteHikes.includes(hike.id)) {

            //create article element
            const article = document.createElement("article");
            article.className = "favorite-card";
            article.innerHTML = `
                <a href="trailPage.html?id=${hike.id}">
                    <img src="${hike.image}" alt="${hike.name}">
                </a>
                <h2><a href="trailPage.html?id=${hike.id}">${hike.name}</a></h2>
                <p>Difficulty: ${hike.difficulty}</p>
                <p>Distance: ${hike.distance} miles</p>
                <p>Location: ${hike.location}</p>
                <button class="remove-btn">Remove Hike</button>
            `;//creates remove btn in html


            const notesContainer = document.createElement("div");
            notesContainer.className = "card-notes";

            //loop through notes, split, and save the notes container
            for (const note of savedNotes) {
                let noteSplit = note.split(": ");

                if (noteSplit[0] === hike.name) {
                    const hikeNote = document.createElement("p");
                    hikeNote.textContent = "- " + noteSplit[1];
                    notesContainer.appendChild(hikeNote);
                }
            }

            //Only display notes section if the hike has notes
            if (notesContainer.children.length > 0) {
                const notesTitle = document.createElement("h3");
                notesTitle.textContent = "Personal Notes";

                notesContainer.prepend(notesTitle);

                const removeNotes = document.createElement("button");
                removeNotes.textContent = "Remove Notes";
                removeNotes.className = "remove-notes-btn";

                notesContainer.appendChild(removeNotes);

                removeNotes.addEventListener("click", () => {

                //Loop backwards through saved notes
                for (let i = savedNotes.length - 1; i >= 0; i--) {
                    let noteSplit = savedNotes[i].split(": ");

                    if (noteSplit[0] === hike.name) {
                        savedNotes.splice(i, 1);
                    }
                }

                //Update local storage
                localStorage.setItem("hikeNotes", savedNotes.join("|"));

                //Remove the notes container
                notesContainer.remove();
            });

                article.appendChild(notesContainer);
            }

            article.appendChild(article.querySelector(".remove-btn"));

            //add article as child of favorites container
            favCards.appendChild(article);

            //select remove btn
            const removeBtn = article.querySelector(".remove-btn");

            //gets index of hike, removes it from array using splice, then updates local storage
            removeBtn.addEventListener("click", function(){
                let index = favoriteHikes.indexOf(hike.id);
                
                favoriteHikes.splice(index, 1);
                localStorage.setItem("favorites", favoriteHikes);
                //Remove all notes associated with the hike
                for (let i = savedNotes.length - 1; i >= 0; i--) {
                    let noteSplit = savedNotes[i].split(": ");

                    if (noteSplit[0] === hike.name) {
                        savedNotes.splice(i, 1);
                    }
                }

                //Update saved notes in local storage
                localStorage.setItem("hikeNotes", savedNotes.join("|"));

                article.remove();

                if (favoriteHikes.length === 0) {
                    favCards.textContent = "No hikes saved";
                } 
            });
            
        }
    }
}


/* ADD NOTES */
function addNotes() {
    const notes = document.getElementById("hikeNotes").value;
    
    let savedNotes = [];
    let storedNotes = localStorage.getItem("hikeNotes");

    if (storedNotes !== null && storedNotes !== "") {
        savedNotes = storedNotes.split("|");
    }

    let newNote = selectedHike.name + ": " + notes;

    savedNotes.push(newNote);

    localStorage.setItem("hikeNotes", savedNotes.join("|"));

    //Automatically add hike to favorites
    addToFavorites();

    //Clear textarea after saving note
    document.getElementById("hikeNotes").value = "";
}


/* ADD GUIDE NOTES */
function addGuideNotes() {
    const guideNoteInput = document.getElementById("guideNotes").value;
    const guideNotesUL =  document.getElementById("guideNotesUL");

    const defaultText = document.getElementById("defaultText");

    if (defaultText !== null) {
        defaultText.remove();
    }

    const guideNote = document.createElement("li");
    guideNote.textContent = guideNoteInput;

    guideNotesUL.appendChild(guideNote);

    //Clear textarea after saving note
    document.getElementById("guideNotes").value = "";
}

function removeGuideNote() {
    const guideNotesUL = document.getElementById("guideNotesUL");

    if (guideNotesUL.children.length > 0) {
        guideNotesUL.lastElementChild.remove();
    }

    if (guideNotesUL.children.length === 0 &&
        document.getElementById("defaultText") === null) {

        const defaultText = document.createElement("p");
        defaultText.id = "defaultText";
        defaultText.textContent = "No notes.";

        guideNotesContainer.appendChild(defaultText);
    }

}