import './List.css'
import { useState } from 'react';

function ListElement({nameClass, index, ingredient}){
    const [count, setCount] = useState(ingredient.number)
    
    //Gestionnaire d'Evenement au Click
    // function handleClick(message){
    //     alert(message);
    // }

    //Condition IF
    // if(ingredient.inFridge){
    //     return <li index={index} className={nameClass}>{ingredient.nom}</li>
    // }
    // return <li index={index} className={nameClass}><del>{ingredient.nom}</del></li>

    //Condition Ternaire
    //return <li index={index} className={nameClass}> {ingredient.inFridge ? ingredient.nom : <del>{ingredient.nom}</del>}</li>

    function handleClickMinus(){
        if(count > 0){
            setCount(count - 1)
        }
    }

    function handleClickPlus(){
        setCount(count + 1)
    }


    //Condition && Affichage
    return <li index={index} className={nameClass}  onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
        <button onClick={handleClickMinus}>-</button><button onClick={handleClickPlus}>+</button>
        x{count + " : "}
        {count > 0 ? ingredient.nom : <del>{ingredient.nom}</del>}
        {count > 0 && ' ✔️ '}
    </li>
     
}


function List({children, nameClass, tabIngredient, light}){
    console.log("List Rendu")
    //const LIST_INGREDIENT = [];

// tabIngredient.forEach((element, index) => {
//     LIST_INGREDIENT.push(<ListElement key={index} index={index} nameClass={nameClass} ingredient={element}/>)
// });

    //Gestionnaire d'Evenement au Click
    function handleClick(message,e){
        alert(message+" - event :"+e.target.innerText);
    }

    return (
    <>
        <ul className={light} onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
            {tabIngredient.map((element, index) => {
                return <ListElement key={index} index={index} nameClass={nameClass} ingredient={element} onClick={(event)=>handleClick(element.nom,event)} />
            })}
        </ul>
        <div onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
            {children}
        </div>
    </>
    )
}

export default List;