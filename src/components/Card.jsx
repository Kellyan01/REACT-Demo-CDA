import List from './List.jsx'
import './Card.css'
import {useState} from 'react'

const INGREDIENTS = [
    {
        nom:'Salade',
        number : 5,
        inFridge:true
    },
    {
        nom :'Tomate',
        number : 3,
        inFridge: true
    },
    {
        nom: 'Oignon',
        number : 0,
        inFridge:false
    },
    {
        nom: 'Sauce Blanche',
        number : 0,
        inFridge: false
    }
]

//Hook => Forbidden !

function Review({id, content}){
    //Hook => OK
    return <p id={id} onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
        {content}

        {/*Hook => Forbidden !*/}
    </p>
}

function Note(){
    return <p onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>8/10</p>
}

function Card(){
    console.log("Card Rendu")
    //Hook => OK
    const [light, setLight] = useState("light")

    function handleMouseLeave(event,className){
        event.target.classList.remove(className)
    }

    function handleMouseOver(event,className){
        /*Hook => Forbidden !*/
        event.target.classList.add(className)
    }

    function handleClick(){
        switch(light){
            case "light" :
                setLight("dark")
                break
            case "dark" :
                setLight("light")
                break
        }
    }
    
    //Hook => OK

    return <article className="card"  onMouseOver={(event)=>handleMouseOver(event,'orange')} onMouseLeave={(event)=>handleMouseLeave(event,'orange')}>
        <button onClick={handleClick}>{light}</button>
        <h1 onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>Mon Parfait Kebab</h1>
        <List light={light} nameClass="ingredient" tabIngredient={INGREDIENTS} onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
            <Review id="great-review" content={"Super Recette, à s'en lécher les doigts"}/>
            <Note />
            <Review id="bad-review" content={"Le Tavernier qui me sert ça, il se prend une quiche dans la tête - Karadoc"}/>
        </List>

    </article>
}

export default Card