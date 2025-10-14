import "../src/CSS/Footer.css";

const Footer = (props) => {
    const FooterItems = props.foots;
    return (
        <>
            {FooterItems.map((f) => {
                return (
                    <>
                        <footer className="foot-main">
                            <div className="main-foot">
                                <div className="row">
                                    <div className="col-12 col-md-6 col-lg-3 pt-4">
                                        <div className="ft1">
                                            <div className="Footr-1">
                                                {f.Foothd1}
                                            </div>
                                            <div className="Footr-12 w-75">
                                                {f.Foothd12}
                                            </div>
                                            <div>
                                                <div className="ip-ft d-flex justify-content-between">
                                                    <input
                                                        type="email"
                                                        id="ft-ip"
                                                        placeholder="Enter Your Email..."
                                                    />
                                                    <i
                                                        class="bi bi-envelope"
                                                        id="en-ft"
                                                    ></i>
                                                </div>
                                            </div>
                                            <div className="foot-img1">
                                                <img src={f.payimg} alt="" />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-12 col-md-6 col-lg-3 pt-4">
                                        <div className="ft-2">
                                            <div className="Footr-1">
                                                {f.Foothd2}
                                            </div>
                                            <div className="Footr-12 w-50">
                                                {f.Foothd21}
                                            </div>
                                            <div className="Foot-no">
                                                {f.Footn2}
                                            </div>
                                            <div>
                                                <div className="Footr-1 w-100">
                                                    {f.Foothd22} <br />
                                                </div>
                                                <div className="FOl">
                                                    <i class="bi bi-instagram"></i>
                                                    <i class="bi bi-facebook"></i>
                                                    <i class="bi bi-twitter-x"></i>
                                                    <i class="bi bi-youtube"></i>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-12 col-md-6 col-lg-3 pt-4">
                                        <div className="ft-3">
                                            <div className="Footr-1">
                                                {f.shophd}
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Shdog}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Shcat}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Shbr}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Ons}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.AutD}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Aussi}
                                                </a>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-12 col-md-6 col-lg-3 pt-4">
                                        <div className="ft-4">
                                            <div className="Footr-1">
                                                {f.Cushd}
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.TrO}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Ret}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.SHipIf}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Rec}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.PetSt}
                                                </a>
                                            </div>

                                            <div className="Footr-12 w-50">
                                                <a
                                                    href="#"
                                                    className="text-decoration-none ft-a"
                                                >
                                                    {f.Hlp}
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="main-foot2">
                                
                            </div>
                        </footer>
                    </>
                );
            })}
        </>
    );
};

export default Footer;
