import "../src/CSS/Section5.css";

const Section5 = (props) => {
    const Sect5Items = props.sec50;

    return (
        <>
            {Sect5Items.map((t) => {
                return (
                    <>
                        <section className="sec5-main">
                            <div className="main5-sec">
                                <div className="row">
                                    <div className="col-12 col-sm-6">
                                        <div className="sec51 d-flex justify-content-center">
                                            <div id="sectt">
                                                <img
                                                    src={t.sec5im}
                                                    alt=""
                                                    id="sectimg51"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-12 col-sm-6">
                                        <div className="sec52 d-flex justify-content-center">
                                            <div className="sec52-main d-flex">
                                                <div className="sec52t w-100">
                                                    {t.sec5t}
                                                </div>

                                                <div className="sec52t2 w-50">
                                                    {t.sec5t2}
                                                </div>

                                                <div className="sec52t3">
                                                    {t.sec5t3}
                                                </div>

                                                <div className="sec52but w-100">
                                                    <button className="btn btn-light" id="butt52">
                                                        Shop Now
                                                    </button>
                                                </div>


                                            </div>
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

export default Section5;
