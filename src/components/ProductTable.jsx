export default function ProductTable({ cart, updateQty, removeItem }) {
  const total = cart
    .reduce((sum, item) => sum + item.price * item.quantity, 0)
    .toFixed(2);

  return (
    <div className="table-container">
      <table className="product-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Product Name</th>
            <th>Price</th>
            <th>Brand</th>
            <th>Quantity</th>
            <th>Rating</th>
            <th>Sum</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {cart.map((item) => (
            <tr key={item.id}>
              <td>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="table-img"
                />
              </td>

              <td>{item.title}</td>
              <td>${item.price}</td>
              <td>{item.brand}</td>

              <td className="qty-cell">
                <button
                  className="qty-btn minus"
                  onClick={() => updateQty(item.id, "dec")}
                >
                  -
                </button>

                <span className="qty-number">{item.quantity}</span>

                <button
                  className="qty-btn plus"
                  onClick={() => updateQty(item.id, "inc")}
                >
                  +
                </button>
              </td>

              <td>{item.rating}</td>

              <td>${(item.price * item.quantity).toFixed(2)}</td>

              <td>
                <button
                  className="delete-btn"
                  onClick={() => removeItem(item.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="total-row">
        <strong>Total Sum:</strong> ${total}
      </div>
    </div>
  );
}
