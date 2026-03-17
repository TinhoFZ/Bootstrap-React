import ProductCard from './ProductCard.tsx'

function ProductGrid() {

    const games = [
        { id: 0, image: '', name: 'White Knuckle', price: 14.99, sale: false},
        { id: 1, image: '', name: 'Ultrakill', price: 24.99, sale: false},
        { id: 2, image: '', name: 'Inscryption', price: 19.99, sale: true},
        { id: 3, image: '', name: 'osu!Lazer', price: 0.00, sale: false}
    ]

    return(
        <div className='container text-center mt-4'>
            <div className='row row-cols-3 g-5'>
                {games.map(game => (
                    <div className='col' key={game.id}>
                        <div className='card'>
                            <ProductCard 
                                image={game.image}
                                name={game.name}
                                price={game.price}  
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default ProductGrid;