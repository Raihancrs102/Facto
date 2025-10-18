const FeatureArea = () => {

    const cardsData = [
    {
        title: 'Sales overview from Previous Day',
        icon: 'images/Icon info.png',
        image: 'images/Chart.png',
        imageAlt: 'Chart',
        footer: {
            icon: 'images/Icon.png',
            text: 'Avg. sale: $104.16 / per transaction',
        },
        className: 'cardsales',
    },
    {
        title: 'Factoring Possible Amount',
        icon: 'images/Icon amount.png',
        image: 'images/card content.png',
        imageAlt: 'Available Amount',
        footer: null,
        className: 'cardamount',
    },
    {
        title: 'Secure & Streamlined Workflow',
        icon: 'images/Icon workflow.png',
        image: 'images/Card contet3.png',
        imageAlt: 'Total Balance',
        footer: null,
        className: 'cardworkflow',
    },
];


    return (
        <div className="container">
            <div className="row m-0 d-flex justify-content-between">
                {cardsData.map((card, index) => (
                    <div key={index} className={`col ${card.className} d-flex flex-column`}>
                        <div className="cardtitle d-flex">
                            <span><img src={card.icon} alt="icon" /></span>
                            <h3>{card.title}</h3>
                        </div>
                        <div className="cardimg">
                            <img src={card.image} alt={card.imageAlt} />
                        </div>
                        {card.footer && (
                            <div className="cardfooter d-flex align-items-center">
                                <span><img src={card.footer.icon} alt="footer icon" /></span>
                                <p>{card.footer.text}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};


export default FeatureArea;