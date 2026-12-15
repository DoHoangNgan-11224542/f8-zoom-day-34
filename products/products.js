function ProductsList() {
  const [products, setProducts] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [selectedProduct, setSelectedProduct] = React.useState(null);
  React.useEffect(() => {
    setTimeout(() => {
      fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
        .then((res) => res.json())
        .then((products) => setProducts(products))
        .finally(() => {
          setLoading(false);
        });
    }, 2000);
  }, []);

  const capitalize = (text) => {
    if (!text) {
      return "";
    }
    return text.charAt(0).toUpperCase() + text.slice(1);
  };

  const truncate = (text) => {
    if (text.length <= 100) {
      return text;
    }
    return text.slice(0, 100).trimEnd() + "...";
  };

  const handleSeeDetail = (id) => {
    const product = products.find((item) => item.id === id);
    setSelectedProduct(product);
  };

  const handleClose = () => {
    setSelectedProduct(null);
  };

  return (
    <div className="products-container">
      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p className="loading-text">Đang tải...</p>
        </div>
      )}
      <ul className="products-list">
        {products.map((product) => (
          <li key={product.id} className="product-item">
            <span className="product-id">ID: {product.id}</span>
            <h2 className="product-title">{capitalize(product.title)}</h2>
            <p className="product-body">{truncate(product.body)}</p>
            <button
              type="button"
              className="btn-detail"
              onClick={() => handleSeeDetail(product.id)}
            >
              Xem chi tiết
            </button>
          </li>
        ))}
      </ul>
      {selectedProduct && (
        <div className="modal-overlay" onClick={handleClose}>
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="btn-close"
              onClick={handleClose}
              aria-label="Đóng"
            >
              &times;
            </button>
            <span className="product-id">ID: {selectedProduct.id}</span>
            <h2 id="modal-title">{capitalize(selectedProduct.title)}</h2>
            <p className="modal-body">{selectedProduct.body}</p>
            <button type="button" className="btn-detail" onClick={handleClose}>
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const app = (
  <>
    <header className="page-header">
      <h1>Product List</h1>
    </header>
    <main>
      <ProductsList />
    </main>
  </>
);

const root = ReactDOM.createRoot(document.querySelector("#root"));
root.render(app);
