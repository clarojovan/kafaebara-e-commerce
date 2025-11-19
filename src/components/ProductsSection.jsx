import products from "./Products";
import okinawa from '../assets/okinawa.jpg';
import spanish from '../assets/spanish.jpg';
import croissant from '../assets/croissant.jpg';

function handleClick() {
    alert("Added to Cart!");
}

export default function ProductSection() {
    return (
        <div className="product-section my-4">
            <h3 className="mb-3 text-center" style={{fontFamily: "unbounded, san serif"}}>Featured Products</h3>
            <div class="album py-5"> 
                <div class="container"> 
                    <div class="row row-cols-1 row-cols-sm-2 row-cols-md-3 g-3"> 

                        <div class="col"> 
                            <div class="card shadow-sm"> 
                                <img src={okinawa} aria-label="Placeholder: Thumbnail" class="bd-placeholder-img card-img-top" height="225" preserveAspectRatio="xMidYMid slice" role="img" width="100%" xmlns="http://www.w3.org/2000/svg"/>
                                <rect width="100%" height="100%" fill="#55595c"></rect>
                                <div class="card-body">
                                    <h5>OKINAWA MILKTEA</h5>  
                                    <p class="card-text">A traditional milk tea with tapioca pearls.</p>
                                    <h6>₱100</h6>  
                                    <div class="d-flex justify-content-between align-items-center"> 
                                        <div class="btn-group"> 
                                            <button onClick={handleClick} type="button" class="btn btn-sm btn-outline-secondary">Add to Cart</button> 
                                        </div> 
                                    </div>
                                </div>
                            </div>
                        </div> 

                        <div class="col"> 
                            <div class="card shadow-sm"> 
                                <img src={spanish} aria-label="Placeholder: Thumbnail" class="bd-placeholder-img card-img-top" height="225" preserveAspectRatio="xMidYMid slice" role="img" width="100%" xmlns="http://www.w3.org/2000/svg"/>
                                <rect width="100%" height="100%" fill="#55595c"></rect>
                                <div class="card-body">
                                    <h5>SPANISH LATTE</h5>  
                                    <p class="card-text">Freshly brewed iced coffee with a hint of sweetness.</p>
                                    <h6>₱110</h6> 
                                    <div class="d-flex justify-content-between align-items-center"> 
                                        <div class="btn-group"> 
                                            <button onClick={handleClick} type="button" class="btn btn-sm btn-outline-secondary">Add to Cart</button> 
                                        </div> 
                                    </div>
                                </div>
                            </div>
                        </div> 

                        <div class="col"> 
                            <div class="card shadow-sm"> 
                                <img src={croissant} aria-label="Placeholder: Thumbnail" class="bd-placeholder-img card-img-top" height="225" preserveAspectRatio="xMidYMid slice" role="img" width="100%" xmlns="http://www.w3.org/2000/svg"/>
                                <rect width="100%" height="100%" fill="#55595c"></rect>
                                <div class="card-body">
                                    <h5>CHOCOLATE CROISSANT</h5> 
                                    <p class="card-text">Flaky croissant filled with rich chocolate.</p>
                                    <h6>₱80</h6>  
                                    <div class="d-flex justify-content-between align-items-center"> 
                                        <div class="btn-group"> 
                                            <button onClick={handleClick} type="button" class="btn btn-sm btn-outline-secondary">Add to Cart</button> 
                                        </div> 
                                    </div>
                                </div>
                            </div>
                        </div> 

                    </div>      
                </div>
            </div>
        </div>
    );
}