var movies = [
    { name: "Inception", genre: "Sci-Fi", rating: 9 },
    { name: "Interstellar", genre: "Sci-Fi", rating: 8.5 },
    { name: "Avengers", genre: "Action", rating: 8 }
];
recommendMovies("Sci-Fi");

function recommendMovies(genre) {
    console.log("Recommended Movies for genre: " + genre);

    // Local scope for filtered movies
    const filtered = movies.filter(m => m.genre === genre);

    // Block scope for loop condition
    if(filtered.length > 0){
        for(let i = 0; i < filtered.length; i++){
            console.log((i+1) + ". " + filtered[i].name + " - Rating: " + filtered[i].rating);
        }
    } else {
        console.log("No movies found in this genre.");
    }
}

// --- addMovie using push ---
function addMovie(name, genre, rating) {
    movies.push({ name: name, genre: genre, rating: rating });
    console.log("Movie Added: " + name);
}
addMovie("The Dark Knight", "Action", 9);
addMovie("The Matrix", "Sci-Fi", 9.5);

function rateMovie(name, newRating) {
    console.log("Old rating before assignment: " + rating); 
    var rating;

    let movie = movies.find(m => m.name === name);
    if(movie){
        rating = newRating;
        movie.rating = rating;
        console.log("Updated rating for " + name + ": " + rating);
    } else {
        console.log("Movie not found: " + name);
    }
}
rateMovie("Inception", 9.2);

//filter
let actionMovies = movies.filter(m => m.genre === "Action");
console.log("Action Movies after filter:", actionMovies.map(m => m.name).join(", "));

//map
let movieNames = movies.map(m => m.name);
console.log("All Movies:", movieNames.join(", "));

//reduce
let averageRating = movies.reduce((sum, m) => sum + m.rating, 0) / movies.length;
console.log("Average Rating:", averageRating.toFixed(2));

//some
let hasTopRated = movies.some(m => m.rating > 9);
console.log("Any movie rated above 9:", hasTopRated);

// sort
let sortedByRating = movies.slice().sort((a,b) => b.rating - a.rating);
console.log("Movies sorted by rating:", sortedByRating.map(m => m.name).join(", "));

//join
let uiDisplay = movies.map(m => m.name + " (" + m.rating + ")").join(" | ");
console.log("UI Display: " + uiDisplay);
