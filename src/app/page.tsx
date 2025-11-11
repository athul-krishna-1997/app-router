import React from "react";

export default function Page() {
  return (
    <div className="bg-light">

      
      <section className="py-5 bg-dark text-white" id="home">
        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold">Summer Collection 2025</h1>
              <p className="lead opacity-75">
                Discover the latest trends with up to 50% off on selected items.
                Limited time offer!
              </p>

              <button className="btn btn-light">
                Shop Now <i className="bi bi-arrow-right ms-1"></i>
              </button>

              <button className="btn btn-outline-light ms-2">
                View Collection
              </button>
            </div>

            <div className="col-lg-6 text-center d-none d-lg-block">
              <i className="bi bi-bag-check" style={{ fontSize: "15rem", opacity: "0.2" }}></i>
            </div>

          </div>
        </div>
      </section>

    
      <section className="py-5" id="categories">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Shop by Category</h2>
            <p className="text-muted">Explore our wide range of products</p>
          </div>

          <div className="row g-4">

            <div className="col-md-3 col-sm-6">
              <div className="card text-center p-4 shadow-sm border-0">
                <i className="bi bi-phone display-4 mb-2"></i>
                <h5>Electronics</h5>
                <p className="text-muted mb-0">2,543 Products</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="card text-center p-4 shadow-sm border-0">
                <i className="bi bi-person-standing display-4 mb-2"></i>
                <h5>Men's Fashion</h5>
                <p className="text-muted mb-0">4,231 Products</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="card text-center p-4 shadow-sm border-0">
                <i className="bi bi-gem display-4 mb-2"></i>
                <h5>Jewelery</h5>
                <p className="text-muted mb-0">1,876 Products</p>
              </div>
            </div>

            <div className="col-md-3 col-sm-6">
              <div className="card text-center p-4 shadow-sm border-0">
                <i className="bi bi-person-standing-dress display-4 mb-2"></i>
                <h5>Women's Fashion</h5>
                <p className="text-muted mb-0">923 Products</p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
