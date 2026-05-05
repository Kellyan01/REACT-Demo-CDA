import './List.css'

function ListElement({nameClass, index, ingredient}){
    //Condition IF
    // if(ingredient.inFridge){
    //     return <li index={index} className={nameClass}>{ingredient.nom}</li>
    // }
    // return <li index={index} className={nameClass}><del>{ingredient.nom}</del></li>

    //Condition Ternaire
    //return <li index={index} className={nameClass}> {ingredient.inFridge ? ingredient.nom : <del>{ingredient.nom}</del>}</li>


    //Condition && Affichage
    return <li index={index} className={nameClass}> 
        {ingredient.inFridge ? ingredient.nom : <del>{ingredient.nom}</del>}
        {ingredient.inFridge && ' ✔️ '}
    </li>
     
}


function List({children, nameClass, tabIngredient}){
    //const LIST_INGREDIENT = [];

// tabIngredient.forEach((element, index) => {
//     LIST_INGREDIENT.push(<ListElement key={index} index={index} nameClass={nameClass} ingredient={element}/>)
// });

    return (
    <>
        <ul>
            {tabIngredient.map((element, index) => {
                return <ListElement key={index} index={index} nameClass={nameClass} ingredient={element} />
            })}
        </ul>
        <div>
            {children}
        </div>
    </>
    )
}

export default List;