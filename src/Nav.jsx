import "../src/CSS/Nav.css";

const Nav = (props) => {
  const MenuItems = props.menus;

  return (
    <>
      {MenuItems.map((x, index) => (
        <section className="Nav-section" key={index}>
          <header className="w-100">
            <nav className="nav-m d-flex justify-content-between bg-light">
              <div
                className="menu-nav d-flex justify-content-center"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvas"
                aria-controls="offcanvas"
              >
                <i className="bi bi-list" id="Menubar"></i>
              </div>

              <div className="nav-logo d-flex justify-content-center">
                <img src={x.logoimg} alt="Logo" id="l-img" />
              </div>

              <div className="nav-last d-flex justify-content-center">
                <div
                  className="nav-h d-flex justify-content-center"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvas2"
                  aria-controls="offcanvas2"
                >
                  <i className="bi bi-handbag-fill" id="i-hnav"></i>
                </div>
              </div>
            </nav>
          </header>

          <div className="w-100" id="main1">
            <div
              id="carouselExampleIndicators"
              className="carousel slide"
              data-bs-ride="carousel"
            >
              <div className="carousel-indicators">
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="0"
                  className="active"
                  aria-current="true"
                  aria-label="Slide 1"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="1"
                  aria-label="Slide 2"
                ></button>
                <button
                  type="button"
                  data-bs-target="#carouselExampleIndicators"
                  data-bs-slide-to="2"
                  aria-label="Slide 3"
                ></button>
              </div>

              <div className="carousel-inner">
                {/* Hamster Slide */}
                <div className="carousel-item active" id="caro-1">
                  <div className="carom1 mt-sm-5">
                    <div className="sli-1 row">
                      <div className="col-12 col-sm-7">
                        <div className="slid-1 d-flex justify-content-center">
                          <div className="sl-crd d-flex flex-column text-center text-sm-start">
                            <div className="hd-1">Hamster</div>
                            <div className="hd-2">Seeds for Parrots</div>
                            <div className="hd-4 d-none d-sm-block">
                              Food Bowls Are Containers for Food And Water For
                              Dogs And Cats. They Help Ensure That Pets Always
                              Have A Clean Source Of Food...
                            </div>
                            <div className="hd-3 w-100">
                              <a href="#">
                                <button className="btn" id="caro-bt1">
                                  Shop Now{" "}
                                  <i
                                    className="bi bi-arrow-right-circle-fill"
                                    id="btn-i1"
                                  ></i>
                                </button>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-sm-5">
                        <div className="slid-12 d-flex justify-content-center">
                          <div className="img-sl">
                            <img src={x.hamimg} alt="Hamster" id="ham-img" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Cat Slide */}
                <div className="carousel-item" id="caro-2">
                  <div className="carom1 mt-sm-5">
                    <div className="sli-2 row">
                      <div className="col-12 col-sm-7">
                        <div className="slid-2 d-flex justify-content-center">
                          <div className="sl-crd d-flex flex-column text-center text-sm-start">
                            <div className="hd-1">For Cats</div>
                            <div className="hd-2">Cat food with fresh</div>
                            <div className="hd-4 d-none d-sm-block">
                              Food Bowls Are Containers for Food And Water For
                              Dogs And Cats. They Help Ensure That Pets Always
                              Have A Clean Source Of Food...
                            </div>
                            <div className="hd-3 w-100">
                              <a href="#">
                                <button className="btn" id="caro-bt1">
                                  Shop Now{" "}
                                  <i
                                    className="bi bi-arrow-right-circle-fill"
                                    id="btn-i1"
                                  ></i>
                                </button>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-sm-5">
                        <div className="slid-12 d-flex justify-content-center">
                          <div className="img-sl">
                            <img src={x.catimg} alt="Cat" id="ham-img" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Dog Slide */}
                <div className="carousel-item" id="caro-3">
                  <div className="carom1 mt-sm-5">
                    <div className="sli-3 row">
                      <div className="col-12 col-sm-7">
                        <div className="slid-3 d-flex justify-content-center">
                          <div className="sl-crd d-flex flex-column text-center text-sm-start">
                            <div className="hd-1">For Dogs</div>
                            <div className="hd-2">Healthy Digestion</div>
                            <div className="hd-4 d-none d-sm-block">
                              Food Bowls Are Containers for Food And Water For
                              Dogs And Cats. They Help Ensure That Pets Always
                              Have A Clean Source Of Food...
                            </div>
                            <div className="hd-3 w-100">
                              <a href="#">
                                <button className="btn" id="caro-bt1">
                                  Shop Now{" "}
                                  <i
                                    className="bi bi-arrow-right-circle-fill"
                                    id="btn-i1"
                                  ></i>
                                </button>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="col-12 col-sm-5">
                        <div className="slid-12 d-flex justify-content-center">
                          <div className="img-sl">
                            <img src={x.dogimg} alt="Dog" id="ham-img" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <button
                className="carousel-control-prev"
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide="prev"
              >
                <span
                  className="carousel-control-prev-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Previous</span>
              </button>

              <button
                className="carousel-control-next"
                type="button"
                data-bs-target="#carouselExampleIndicators"
                data-bs-slide="next"
              >
                <span
                  className="carousel-control-next-icon"
                  aria-hidden="true"
                ></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>

          {/* Offcanvas Menu */}
          <div
            className="offcanvas offcanvas-start"
            tabIndex="-1"
            id="offcanvas"
            aria-labelledby="offcanvasLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasLabel">
                Menus
              </h5>
              <button
                type="button"
                className="btn-close text-reset"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                {[x.home, x.shop, x.Products, x.Blogs, x.Page].map(
                  (item, i) => (
                    <li
                      className="nav-item d-flex justify-content-between"
                      key={i}
                      id="nav-me"
                    >
                      <a className="nav-link" href="#">
                        {item}
                      </a>
                      <i className="bi bi-caret-right text-dark"></i>
                    </li>
                  )
                )}
              </ul>
            </div>
          </div>

          {/* Offcanvas Cart */}
          <div
            className="offcanvas offcanvas-end"
            tabIndex="-1"
            id="offcanvas2"
            aria-labelledby="offcanvasLabel"
          >
            <div className="offcanvas-header">
              <h5 className="offcanvas-title" id="offcanvasLabel">
                Shopping Cart(0)
              </h5>
              <button
                type="button"
                className="btn-close text-reset"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              ></button>
            </div>
            <div className="offcanvas-body">
              <div className="off-bod d-flex">
                <i className="bi bi-cart-check" id="cr-off"></i>
                <p className="p-off">Your cart is currently empty.</p>
                <a href="#">
                  <button type="button" className="btn" id="sh-bt">
                    Shop all Products
                  </button>
                </a>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default Nav;
