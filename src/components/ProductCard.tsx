function ProductCard(props) {

    return(
        <div className="card-body pb-5 border border-1 border-black shadow">
            <img className="card-title" src={props.image} />
            <h4 className="card-text">{props.name}</h4>
            <h5 className="card-text">${props.price}</h5>
            <button className="card-text">Purchase Copy</button>
        </div>
    )
}

export default ProductCard;