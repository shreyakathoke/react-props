import "../src/CSS/Sect2.css";
import "../src/CSS/Nav.css";

const Sect2 = (props) => {
    const Sec3Item = props.sec30;
    const Sec31Item=props.sec31;

    return (
        <>
            {Sec3Item.map((t) => {
                return (
                    <>
                        <section className="sect2-main">
                            <div className="main-sect2 d-flex justify-content-center">
                                <div className="sect2-body1 d-flex justify-content-center">
                                    <div className="sect2-i d-flex justify-content-center w-100">
                                        <div className="sec2img">
                                            <img
                                                src={t.sect2img}
                                                alt=""
                                                className="imgs2"
                                            />
                                        </div>
                                        <div className="sectinf">
                                            Pamper Your Pet with Our Premium
                                            Products
                                        </div>

                                        <div className="sect2-bt">
                                            <a href="#">
                                                <button
                                                    className="btn"
                                                    id="caro-bt1"
                                                >
                                                    Shop Now
                                                    <i
                                                        class="bi bi-arrow-right-circle-fill"
                                                        id="btn-i1"
                                                    ></i>
                                                </button>
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                <div className="sect-body2 w-100 mt-5">
                                    <div className="sect21hd d-flex justify-content-between">
                                        <div className="top d-flex">
                                            <img
                                                src={t.sect222}
                                                alt=""
                                                className="img2222"
                                            />
                                            <div className="topc mt-3">
                                                Top Categories
                                            </div>
                                        </div>
                                        <div className="sec22hd mt-3">
                                            view all
                                            <i class="bi bi-arrow-right-circle-fill"></i>
                                        </div>
                                    </div>

                                    <div className="sectb22 mt-3">
                                        <div className="row" id="rw21">
                                            

                                            {Sec31Item.map((d, index) => {
                                                return (
                                                    <>
                                                        <div key={index}
                                                            className="col-12 col-sm-6 col-md-4 col-lg-2"
                                                            id="cl21"
                                                        >
                                                            <div className="img221">
                                                                <img
                                                                    src={
                                                                        d.img222
                                                                    }
                                                                    alt=""
                                                                    id="img221"
                                                                />
                                                            </div>

                                                            <div className="img-tl1 text-center">
                                                                {d.textb2}
                                                            </div>
                                                        </div>
                                                    </>
                                                );
                                            })}
                                        </div>

                                    </div>
                                </div>
                            </div>
                        </section>
                    </>
                );
            })}
        </>
    );
};

export default Sect2;
