const recipeData = fetch('./data.json')
    .then(response => {
        if(!response.ok){
            throw new Error('Something went wrong!');
        }
        return response.json();
    })
    .then(data => data.map(recipe => {
        return recipe
    }))

console.log(recipeData)