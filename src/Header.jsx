import { Search_bar, Checkbox } from "./components/Search_bar";

function Header({showStockedOnly, onStockedOnlyChange, search, onSearchChange}){

    return(
        <div className="h-20 mt-4">
            <Search_bar 
                value={search} 
                onChange={onSearchChange} 
                placeholder="Rechercher..." 
            />
            <Checkbox 
                checked={showStockedOnly} 
                id="stocked" 
                onChange={onStockedOnlyChange} 
                label="N'afficher que les produits en stock" 
            />
        </div>
    )
}

export default Header;