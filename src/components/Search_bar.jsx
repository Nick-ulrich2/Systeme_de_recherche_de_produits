/**
 * @param {string} placeholder
 * @param {string} value 
 * @param {(s: string) => void} onChange
 */

export function Search_bar({placeholder, value, onChange}){
    return(
        <div>   
            <input 
                type="text" 
                placeholder={placeholder} 
                className="h-8 text-sm p-2 border w-full my-2 "
                value={value}
                onChange={(e) => onChange(e.target.value)} // Recoit la valeur qui est entree directement dans le champ
                />
        </div>
    )
}

/**
 * @param {string} checked
 * @param {string} label 
 * @param {(s: string) => void} onChange
 * @param {string} id
 */

export function Checkbox({checked, label, onChange, id}){
    return(
        <div className="flex justify-between">
            <input 
                type="checkbox"
                id={id} 
                checked={checked} 
                onChange={(e) => onChange(e.target.e)} 
            />             
            <label 
                htmlFor={id} 
                className="text-sm">
                {label}
            </label>
        </div>
    )
}