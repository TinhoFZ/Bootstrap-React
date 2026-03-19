import ProductCard from './ProductCard.tsx';
import white_knuckle from '../assets/img/white_knuckle.jpg';
import ultrakill from '../assets/img/ultrakill.jpg';
import inscryption from '../assets/img/inscryption.jpg';
import osu from '../assets/img/osu.png';
import dota from '../assets/img/dota2.jpg';


function ProductGrid() {

    const games = [
        { id: 0, image: white_knuckle, name: 'White Knuckle', price: 14.99, sale: false},
        { id: 1, image: ultrakill, name: 'Ultrakill', price: 24.99, sale: false},
        { id: 2, image: inscryption, name: 'Inscryption', price: 19.99, sale: true},
        { id: 3, image: osu, name: 'osu!Lazer', price: 0.00, sale: false},
        { id: 4, image: dota, name: 'Dota 2', price: 0.00, sale: false}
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