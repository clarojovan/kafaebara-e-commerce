export default function ProductCard({ product }) {
    return (
        <div className="col-md-4 mb-4">
            <div className="card h-100">
                <img src={product.image} className="card-img-top" alt={product.name} />
                <div className="card-body text-center">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">{product.category}</p>
                    <p>₱{product.price}</p>
                    <button className="btn btn-primary">Add to Cart</button>
                </div>
            </div>
        </div>
    );
}