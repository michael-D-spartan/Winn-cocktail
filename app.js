const container = document.querySelector('.cocktail-list')
const input = document.getElementById('input')

const url  = 'https://www.thecocktaildb.com/api/json/v1/1/search.php?s='
let searchParam = 'apple'

function fetchCocktails() {
    const inputValue = input.value
   if (inputValue.length === 0) {
        searchParam = 'ca'
    } else {
        searchParam = inputValue
    }
    
    fetch(`${url}${searchParam}`)
    .then(
        (resp)=>{
            if (resp.status === 200) {         
             return resp.json()   
            }
            else{
                return
            }
        }
    )
    .then((data)=>{ 
        const drinksArray = data.drinks
        console.log(drinksArray);
       
        container.innerHTML = ''
       drinksArray.forEach(singleDrink => {
    container.innerHTML += `
        <article>
            <div class="image"><img src="${singleDrink.strDrinkThumb}" alt=""></div>
            <div class="description">
                <h4>${singleDrink.strDrink}</h4>
                <div class="sub">
                    <p>Category :</p> <p>${singleDrink.strCategory}</p>
                </div>
                <div class="sub">
                    <p>Serving glass :</p> <p>${singleDrink.strGlass}</p>
                </div>
                <a href="details.html?id=${singleDrink.idDrink}">
                    <button>More Details</button>
                </a>
                
            </div>
        </article>
    `;
});
    })
    
}
// fetchCocktails()
input.addEventListener('keyup', fetchCocktails)
document.addEventListener('DOMContentLoaded', fetchCocktails)