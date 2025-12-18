export default function Modal({ product, closeModal }) {
  if (!product) return null;

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h2>{product.title}</h2>

        <img
          src={product.thumbnail}
          alt={product.title}
          className="modal-img"
        />

        <div className="modal-content">
          <p><b>Brand:</b> {product.brand || "N/A"}</p>
          <p><b>Price:</b> ${product.price}</p>
          <p><b>Rating:</b> {product.rating}</p>

          <p><b>Description:</b></p>
          <p>{product.description}</p>
        </div>

        <button className="btn-close" onClick={closeModal}>
          Close
        </button>
      </div>
    </div>
  );
}
