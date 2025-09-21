//   const mockProducts = [
//     { id: 1, name: 'iPhone 15 Pro Max', price: 1199, category: 'Electronics', brand: 'Apple', rating: 4.8, color: 'red', image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=300&h=300&fit=crop' },
//     { id: 2, name: 'MacBook Air M2', price: 1299, category: 'Electronics', brand: 'Apple', rating: 4.7, color: 'silver', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300&h=300&fit=crop' },
//     { id: 3, name: 'Nike Air Max 270', price: 149, category: 'Sports', brand: 'Nike', rating: 4.5, color: 'red', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=300&h=300&fit=crop' },
//     { id: 4, name: 'Adidas Ultraboost 22', price: 180, category: 'Sports', brand: 'Adidas', rating: 4.6, color: 'blue', image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop' },
//     { id: 5, name: 'Sony WH-1000XM4', price: 349, category: 'Electronics', brand: 'Sony', rating: 4.9, color: 'black', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop' },
//     { id: 6, name: 'Herman Miller Chair', price: 1395, category: 'Furniture', brand: 'Herman Miller', rating: 4.8, color: 'black', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop' },
//     { id: 7, name: 'Dyson V15 Vacuum', price: 749, category: 'Appliances', brand: 'Dyson', rating: 4.7, color: 'red', image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop' },
//     { id: 8, name: 'Stanley Tumbler', price: 45, category: 'Accessories', brand: 'Stanley', rating: 4.4, color: 'pink', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop' },
//     { id: 9, name: 'Samsung 65" QLED TV', price: 1799, category: 'Electronics', brand: 'Samsung', rating: 4.6, color: 'black', image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop' },
//     { id: 10, name: 'Lululemon Leggings', price: 128, category: 'Sports', brand: 'Lululemon', rating: 4.5, color: 'black', image: 'https://images.unsplash.com/photo-1506629905607-d75b2c19b024?w=300&h=300&fit=crop' },
//     { id: 11, name: 'AirPods Pro 2', price: 249, category: 'Electronics', brand: 'Apple', rating: 4.8, color: 'white', image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?w=300&h=300&fit=crop' },
//     { id: 12, name: 'Patagonia Jacket', price: 299, category: 'Sports', brand: 'Patagonia', rating: 4.7, color: 'blue', image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop' },
//   ];


import React, { useState, useEffect } from 'react';

const ProductSearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchResult, setSearchResult] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const productsPerPage = 50;

  const performAISearch = async (query, page = 1) => {
    setIsLoading(true);

    try {
      const response = await fetch('http://127.0.0.1:8000/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          search_message: query ? query : "",
          page_info: {
            page,
            limit: productsPerPage
          }
        })
      });

      const data = await response.json();
       console.log("api data is -----------", data);
      // Map API products to the keys used in UI
      const mappedProducts = (data.product || []).map(p => ({
        id: p._id,
        name: p.name,
        price: p.final_price || p.price,
        category: p.category,
        brand: p.brand,
        rating: p.rating,
        color: p.color,
        image: p.images && p.images.length > 0 ? p.images[0] : "https://via.placeholder.com/300"
      }));

      setProducts(mappedProducts);
      setTotalPages(data.page_info?.total_pages || 1);
      setCurrentPage(data.page_info?.page || 1);
    //   setIsLoading(false);
      // If tools_response has value, show it under search bar
      if (data.tools_response) {
        setSearchResult(data.tools_response);
      } else {
        setSearchResult(null);
      }
    //   searchResult("1232323");
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
      setSearchResult(null);
      setTotalPages(1);
    }

    setIsLoading(false);
  };

  const handleSearch = () => {
    performAISearch(searchQuery, 1);
  };

  useEffect(() => {
    performAISearch('', 1); // load default products on mount
  }, []);

  const getCurrentPageProducts = () => {
    return products;
  };

  return (
    <>
      <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" />
      
      <div style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif' }}>
        {/* Header */}
        <nav className="navbar navbar-expand-lg navbar-light bg-white border-bottom">
          <div className="container-fluid px-4">
            <a className="navbar-brand fw-bold fs-3" href="https://via.placeholder.com/300" style={{ color: '#ff6b35' }}>ShopAI</a>
            
            <div className="flex-grow-1 mx-5">
              <div className="position-relative">
                <input
                  type="text"
                  className="form-control form-control-lg pe-5"
                  placeholder="Ask AI to find products... 'red shoes under $200'"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  style={{ 
                    borderRadius: '25px', 
                    border: '2px solid #e9ecef',
                    paddingRight: '60px'
                  }}
                />
                <button 
                  className="btn position-absolute top-50 end-0 translate-middle-y me-2"
                  onClick={handleSearch} 
                  disabled={isLoading}
                  style={{ 
                    backgroundColor: '#ff6b35', 
                    color: 'white',
                    borderRadius: '20px',
                    border: 'none',
                    padding: '8px 20px'
                  }}
                >
                  {isLoading ? (
                    <span className="spinner-border spinner-border-sm"></span>
                  ) : (
                    '🔍'
                  )}
                </button>
              </div>
            </div>
            
            <div className="d-flex gap-3">
              <button className="btn btn-outline-dark">Account</button>
              <button className="btn btn-outline-dark">Cart (0)</button>
            </div>
          </div>
        </nav>

        {/* Tools Response Banner */}
        {searchResult && !isLoading && (
          <div className="container-fluid py-3" style={{ backgroundColor: '#e8f4fd' }}>
            <div className="container">
              <div className="d-flex align-items-center">
                <span className="me-3 fs-4">🤖</span>
                <div>
                  <strong style={{ color: '#0066cc' }}>
                    Smart Result :- {JSON.stringify(searchResult)} <br></br>
                  </strong>
                </div>
              </div>
            </div>
          </div>
        )
        }

        {/* Main Content */}
        <div className="container-fluid px-4 py-4">
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary mb-3" style={{ width: '4rem', height: '4rem' }}>
              </div>
              <h5 className="text-muted">AI is analyzing your request...</h5>
              <p className="text-muted">This may take a moment</p>
            </div>
          ) : (
            <>
              {/* Results Header */}
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                  <h4 className="mb-1">Products</h4>
                  <p className="text-muted mb-0">{products.length} results found</p>
                </div>
                <div className="text-muted">
                  Page {currentPage} of {totalPages}
                </div>
              </div>

              {/* Products Grid */}
              {products.length === 0 ? (
                <div className="text-center py-5">
                  <div className="mb-4">
                    <svg width="120" height="120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-muted">
                      <circle cx="11" cy="11" r="8"/>
                      <path d="M21 21l-4.35-4.35"/>
                    </svg>
                  </div>
                  <h5 className="text-muted">No products found</h5>
                  <p className="text-muted">Try a different search term</p>
                </div>
              ) : (
                <div className="row g-4">
                  {getCurrentPageProducts().map(product => (
                    <div key={product.id} className="col-6 col-sm-4 col-md-3 col-lg-3 col-xl-2">
                      <div className="card h-100 border-0 shadow-sm product-card">
                        <div className="position-relative">
                          <img
                            src={product.image}
                            className="card-img-top"
                            alt={product.name}
                            style={{ 
                              height: '220px', 
                              objectFit: 'cover',
                              borderTopLeftRadius: '8px',
                              borderTopRightRadius: '8px'
                            }}
                          />
                          <div 
                            className="position-absolute top-0 end-0 m-2 px-2 py-1 text-white"
                            style={{ 
                              backgroundColor: 'rgba(0,0,0,0.7)', 
                              borderRadius: '12px',
                              fontSize: '0.75rem'
                            }}
                          >
                            ⭐ {product.rating}
                          </div>
                        </div>
                        <div className="card-body p-3">
                          <h6 className="card-title mb-2" style={{ 
                            fontSize: '0.9rem',
                            fontWeight: '600',
                            lineHeight: '1.3',
                            height: '2.6rem',
                            overflow: 'hidden',
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical'
                          }}>
                            {product.name}
                          </h6>
                          <p className="text-muted mb-2" style={{ fontSize: '0.8rem' }}>
                            {product.brand}
                          </p>
                          <div className="d-flex justify-content-between align-items-center">
                            <div>
                              <span className="fw-bold fs-6" style={{ color: '#ff6b35' }}>
                                ${product.price}
                              </span>
                            </div>
                            <button 
                              className="btn btn-sm"
                              style={{ 
                                backgroundColor: '#ff6b35',
                                color: 'white',
                                borderRadius: '20px',
                                border: 'none',
                                padding: '6px 16px',
                                fontSize: '0.8rem'
                              }}
                            >
                              Add
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="d-flex justify-content-center mt-5">
                  <nav>
                    <ul className="pagination">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => performAISearch(searchQuery, Math.max(1, currentPage - 1))}
                        >
                          Previous
                        </button>
                      </li>
                      {[...Array(Math.min(5, totalPages))].map((_, i) => {
                        const pageNum = i + 1;
                        return (
                          <li key={pageNum} className={`page-item ${currentPage === pageNum ? 'active' : ''}`}>
                            <button 
                              className="page-link"
                              onClick={() => performAISearch(searchQuery, pageNum)}
                            >
                              {pageNum}
                            </button>
                          </li>
                        );
                      })}
                      <li className={`page-item ${currentPage === totalPages ? 'disabled' : ''}`}>
                        <button 
                          className="page-link"
                          onClick={() => performAISearch(searchQuery, Math.min(totalPages, currentPage + 1))}
                        >
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                </div>
              )}
            </>
          )}
        </div>

        <style jsx>{`
          .product-card {
            transition: all 0.3s ease;
            border-radius: 12px;
          }
          
          .product-card:hover {
            transform: translateY(-8px);
            box-shadow: 0 12px 24px rgba(0,0,0,0.15) !important;
          }
          
          .navbar-brand:hover {
            color: #e55a2b !important;
          }
          
          .form-control:focus {
            border-color: #ff6b35;
            box-shadow: 0 0 0 0.2rem rgba(255, 107, 53, 0.25);
          }
          
          .page-link {
            color: #ff6b35;
          }
          
          .page-item.active .page-link {
            background-color: #ff6b35;
            border-color: #ff6b35;
          }
          
          @media (max-width: 576px) {
            .flex-grow-1.mx-5 {
              margin-left: 1rem !important;
              margin-right: 1rem !important;
            }
          }
        `}</style>
      </div>
    </>
  );
};

export default ProductSearchPage;






