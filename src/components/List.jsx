import './List.css'

function ListElement({nameClass, index, ingredient, onClick}){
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


    //Condition && Affichage
    return <li index={index} className={nameClass} onClick={onClick} onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}> 
        {ingredient.inFridge ? ingredient.nom : <del>{ingredient.nom}</del>}
        {ingredient.inFridge && ' ✔️ '}
    </li>
     
}


function List({children, nameClass, tabIngredient}){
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
        <ul onMouseOver={(event)=>event.stopPropagation()} onMouseLeave={(event)=>event.stopPropagation()}>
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