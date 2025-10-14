import "../src/CSS/Section4.css";
// import Miuc from "./Miuc";
import { Rating } from "@mui/material";

const Sect4 = (props) => {
    const Sec4Item = props.sec40;

    return (
        <>
            <section className="sec4-main">
                <div className="main-sec4 d-flex justify-content-center mt-5">
                    <div className="head-sec4 d-flex">
                        <div className="sec41h">Spring Pet Collection</div>
                        <div className="sec42h">
                            <ul className="sec42-ul list-unstyled d-flex justify-content-between">
                                <button className="btn w-25 w-sm-50" id="butt42">
                                    Top Rating
                                </button>
                                <li>
                                    <a
                                        href="#"
                                        className="text-decoration-none a42"
                                    >
                                        Best Sellers
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="#"
                                        className="text-decoration-none a42"
                                    >
                                        Featured Products
                                    </a>
                                </li>
                                <li className="d-lg-block d-none">
                                    <a
                                        href="#"
                                        className="text-decoration-none a42"
                                    >
                                        All Items
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="sec4-body">
                        <div className="row">
                            {Sec4Item.map((s, index) => {
                                return (
                                    <>
                                        <div className="col-12 col-sm-6 col-md-4 col-lg-3">
                                            <div className="bx1 d-flex justify-content-center">
                                                <div className="bx-main d-flex justify-content-center">
                                                    <div className="bx-cr">
                                                        <button
                                                            className="btn btn-danger m-3"
                                                            id="butt-ho"
                                                        >
                                                            Hot
                                                        </button>
                                                    </div>
                                                    <div className="w-100">
                                                    <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
                                                    </div>
                                                    <div className="bx-cr1 w-100">
                                                        Lorem ipsum dolor sit
                                                        amet, consectetur
                                                        adipisicing elit.
                                                        Inventore, praesentium
                                                        enim sunt qui nemo,
                                                    </div>
                                                    <div className="bx-pr w-100">
                                                        $60.00
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="col-sm-6 col-md-4 col-lg-3 d-none d-sm-block">
                                            <div className="bx1 d-flex justify-content-center">
                                                <div className="bx-main d-flex justify-content-center">
                                                    <div className="bx-cr2">
                                                        <button
                                                            className="btn btn-danger m-3"
                                                            id="butt-ho"
                                                        >
                                                            Hot
                                                        </button>
                                                    </div>
                                                    <div className="w-100">
                                                    <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
                                                    </div>
                                                    <div className="bx-cr1 w-100">
                                                        Lorem ipsum dolor sit
                                                        amet, consectetur
                                                        adipisicing elit.
                                                        Inventore, praesentium
                                                        enim sunt qui nemo,
                                                    </div>
                                                    <div className="bx-pr w-100">
                                                        $60.00
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="col-4 col-lg-3 d-none d-md-block">
                                            <div className="bx1 d-flex justify-content-center">
                                                <div className="bx-main d-flex justify-content-center">
                                                    <div className="bx-cr3">
                                                        <button
                                                            className="btn btn-danger m-3"
                                                            id="butt-ho"
                                                        >
                                                            Hot
                                                        </button>
                                                    </div>
                                                    <div className="w-100">
                                                    <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
                                                    </div>
                                                    <div className="bx-cr1 w-100">
                                                        Lorem ipsum dolor sit
                                                        amet, consectetur
                                                        adipisicing elit.
                                                        Inventore, praesentium
                                                        enim sunt qui nemo,
                                                    </div>
                                                    <div className="bx-pr w-100">
                                                        $60.00
                                                    </div>
                                                </div>
                                            </div>
                                        </div>


                                        <div className="col-3 d-none d-lg-block">
                                            <div className="bx1 d-flex justify-content-center">
                                                <div className="bx-main d-flex justify-content-center">
                                                    <div className="bx-cr4">
                                                        <button
                                                            className="btn btn-danger m-3"
                                                            id="butt-ho"
                                                        >
                                                            Hot
                                                        </button>
                                                    </div>
                                                    <div className="w-100">
                                                    <Rating name="half-rating" defaultValue={2.5} precision={0.5} />
                                                    </div>
                                                    <div className="bx-cr1 w-100">
                                                        Lorem ipsum dolor sit
                                                        amet, consectetur
                                                        adipisicing elit.
                                                        Inventore, praesentium
                                                        enim sunt qui nemo,
                                                    </div>
                                                    <div className="bx-pr w-100">
                                                        $60.00
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Sect4;
