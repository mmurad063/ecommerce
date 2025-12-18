export default function ProductCard({ product, added, addToTable,openModal }) {
return (
<div className="card">
    <img src={product.thumbnail} alt={product.title} />
    <h4>{product.title}</h4>
               <p>Price: ${product.price}</p>
               <p>Rating: {product.rating}</p>
               <p>Brand: {product.brand}</p>

<div className="btn-group">
 {added ? (<button className="btn-in-table"  disabled>in Table</button>) :           

(<button    className="btn-add" onClick={() => addToTable(product)}>Add to Table</button>)}
      <button
          className="btn-details"
          onClick={() => openModal(product)}
        >
          View Details
        </button>
      </div>
    </div>
  );
}