const HeroSection = () => {
    return (
    <>
        <main className="container">
            <div className="text-container">
                <p className="ptitle">Fast. secure. hassle-free</p>
                <h1>Get Paid Faster<span><img src="/images/Illustration.png" alt="Groth" /></span>Instant Cash for Businesses!</h1>
                <p>Stop waiting months for credit card payments. CASA helps business owners access cash instantly by converting card transactions into immediate funds.</p>
                <div className="get-btn d-flex">
                    <button type="button">Get Started</button>
                </div>
            </div>
            <div className="row m-0 d-flex justify-content-between">
                <div className="col cardsales d-flex flex-column">
                    <div className="cardtitle d-flex">
                        <span><img src="images/Icon info.png" alt="icon info" /></span>
                        <h3>Sales overview from Previous Day</h3>
                    </div>
                    <div className="cardimg">
                        <img src="images/Chart.png" alt="Chart" />
                    </div>
                    <div className="cardfooter d-flex align-items-center">
                        <span><img src="images/Icon.png" alt="icon" /></span>
                        <p>Avg. sale: $104.16 / per transection </p>
                    </div>
                </div>
                <div className="col cardamount d-flex flex-column">
                    <div className="cardtitle d-flex">
                        <span><img src="images/Icon amount.png" alt="icon info" /></span>
                        <h3>Factoring Possible Amount.</h3>
                    </div>
                    <div className="cardimg">
                        <img src="images/card content.png" alt="Chart" />
                    </div>
                </div>
                <div className="col cardamount d-flex flex-column cardworkflow">
                    <div className="cardtitle d-flex">
                        <span><img src="images/Icon workflow.png" alt="icon info" /></span>
                        <h3>Secure & Streamlined Workflow</h3>
                    </div>
                    <div className="cardimg">
                        <img src="images/Card contet3.png" alt="Chart" />
                    </div>
                </div>
            </div>
        </main>
        <div className="companies d-flex align-items-center">
            <div className="container d-flex">
                <p>Trusted by Top Companies</p>
            <div className="logo d-flex justify-content-between align-items-center">
                <img src="images/1.png" alt="Cubyn"/>
                <img src="images/3.png" alt="Cubyn"/>
                <img src="images/4.png" alt="Cubyn"/>
                <img src="images/5.png" alt="Cubyn"/>
                <img src="images/6.png" alt="Cubyn"/>
            </div>
            </div>
        </div>
    </>
    );
}
export default HeroSection;