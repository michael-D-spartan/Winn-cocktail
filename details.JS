const params = new URLSearchParams(window.location.search)
const id = params.get('id')
const url = 'https://www.thecocktaildb.com/api/json/v1/1/lookup.php?i='
const container = document.getElementById('container')


const fetchDetails = () =>{
    fetch(`${url}${id}`)
    .then(
        (resp)=>{
            if (resp.status === 200) {         
             return resp.json()   
            }
            else{
                return
            }
        }
    ).then((data) => {
                const drink = data.drinks[0];
                container.innerHTML += `
                <div class="Details">
                    <h3>${drink.strDrink}</h3>
                    <div class="detailing">
                        <div class="image">
                            <img src="${drink.strDrinkThumb}" alt="${drink.strDrink}">
                        </div>
                        <div class="description">
                            <div class="sub">
                                <span>Category:</span>
                                <span>${drink.strCategory}</span>
                            </div>
                            <div class="sub">
                                <span>Glass:</span>
                                <span>${drink.strGlass}</span>
                            </div>
                            <div class="sub">
                                <span>Instructions:</span>
                                <span>${drink.strInstructions}</span>
                            </div>
                        </div>
                    </div>
                    <div class="home-btn">
                        <a href="/">
                            <button>Back</button>
                        </a>
                    </div>
                </div>
                `;
            }
    );
}


fetchDetails();