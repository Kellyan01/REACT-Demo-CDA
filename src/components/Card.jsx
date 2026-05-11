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
    return <p id={id} onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
        {content}
    </p>
}

function Note(){
    return <p onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>8/10</p>
}

function Card(){
    function handleMouseLeave(event,className){
        event.target.classList.remove(className)
    }

    function handleMouseOver(event,className){
        event.target.classList.add(className)
    }

    return <article className="card"  onMouseOver={(event)=>handleMouseOver(event,'orange')} onMouseLeave={(event)=>handleMouseLeave(event,'orange')}>
        <h1 onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>Mon Parfait Kebab</h1>
        <List nameClass="ingredient" tabIngredient={INGREDIENTS} onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
            <Review id="great-review" content={"Super Recette, à s'en lécher les doigts"}/>
            <Note />
            <Review id="bad-review" content={"Le Tavernier qui me sert ça, il se prend une quiche dans la tête - Karadoc"}/>
        </List>

    </article>
}

export default Card