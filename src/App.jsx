import './index.css'
import Header from "./Header";
import { ProductCategoryRow } from './products/ProductCategoryRow';
import { ProductRow } from './products/ProductRow';
import { useState } from 'react';

const PRODUITS = [
        {category: "Fruits", price: "100", stocked: true, name : "Banana"},
        {category: "Fruits", price: "100", stocked: false, name : "Apple"},
        {category: "Fruits", price: "500", stocked: true, name : "Watermellon"},
        {category: "Vegetables", price: "200", stocked: true, name : "Celery"},
        {category: "Vegetables", price: "400", stocked: true, name : "Peas"},
        {category: "Vegetables", price: "200", stocked: false, name : "Pumpkin"}
    ]


function App() {

    const [showStockedOnly, setShowStockedOnly] = useState(false);
    const [search, setSearch] = useState('');

    const visibleProducts = PRODUITS.filter(product => {
        if(showStockedOnly && !product.stocked){
            return false;
        }

        if(search.toLowerCase() && !product.name.toLowerCase().includes(search)){
            return false;
        }
        return true;
    })
    return (
        <div className='shadow-2xl border-2 border-cyan-200 w-5/12 mx-auto my-10 px-4 py-2'> {/*container my-3 */}
            <Header
                search={search}
                onSearchChange={setSearch} 
                showStockedOnly={showStockedOnly} 
                onStockedOnlyChange={setShowStockedOnly} 
            />

            <ProductTable products={visibleProducts} />

        </div>
    );
};

function ProductTable({products}){

    const rows = [];
    let lastCategory = null;

    for(let product of products){
        if(product.category !== lastCategory){
            rows.push(<ProductCategoryRow key={product.category} name={product.category}/>);
        }
        lastCategory = product.category;
        rows.push(<ProductRow product={product} key={product.name} />)
    }

    return <table className='w-full'>
        <thead>
            <tr className='flex justify-between'>
                <th>Nom</th>
                <th>Prix</th>
            </tr>
        </thead>
        <tbody>
            {rows}
        </tbody>
    </table>
}
export default App;