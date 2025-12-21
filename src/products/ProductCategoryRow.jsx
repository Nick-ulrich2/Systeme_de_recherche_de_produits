/**
 * 
 * @param {string} name
 */

export function ProductCategoryRow({name}){
    return <tr>
        <td colSpan={2} className="flex justify-center" >
            <strong>{name}</strong>
        </td> {/*colSpan={2} permet de faire en sorte que la cellule s'etende sur 2 cellules*/}
    </tr>
}