import List from './List.jsx'
import './Card.css'

const INGREDIENTS = [
    {
        nom:'Salade',
        inFridge:true
    },
    {
        nom :'Tomate',
        inFridge: true
    },
    {
        nom: 'Oignon',
        inFridge:false
    },
    {
        nom: 'Sauce Blanche',
        inFridge: false
    }
]

function Review({id, content}){
    return <p id={id}>
        {content}
    </p>
}

function Note(){
    return <p>8/10</p>
}

function Card(){
    return <article className="card">
        <h1>Mon Parfait Kebab</h1>
        <List nameClass="ingredient" tabIngredient={INGREDIENTS} >
            <Review id="great-review" content={"Super Recette, à s'en lécher les doigts"}/>
            <Note />
            <Review id="bad-review" content={"Le Tavernier qui me sert ça, il se prend une quiche dans la tête - Karadoc"}/>
        </List>

    </article>
}

export default Card