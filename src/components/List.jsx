import './List.css'

function ListElement({nameClass, index, ingredient="L'ingrédient Mystère"}){
    return <li index={index} className={nameClass}>{ingredient}</li>
}


function List({children, nameClass, tabIngredient}){
const LIST_INGREDIENT = [];

tabIngredient.forEach(element => {
    LIST_INGREDIENT.push(<ListElement key={tabIngredient.indexOf(element)} index={tabIngredient.indexOf(element)} nameClass={nameClass} ingredient={element}/>)
});


    return (
    <>
        <ul>
            {LIST_INGREDIENT}
        </ul>
        <div>
            {children}
        </div>
    </>
    )
}

export default List;