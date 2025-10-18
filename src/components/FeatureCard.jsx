const FeatureCard = () => {

    const cardsData = [
    {
        title: 'Connect Your Business',
        text: 'Sign up and link your credit card processor or POS system with CASA. We support all major payment providers.',
        image: 'images/Sign up form.png',
        imageAlt: 'Sign Up',
        footer: {
            icon: 'images/checkicon.png',
            text1: 'Fast approval & easy integration',
            text2: 'No impact on your credit score',
        },
        className: 'connect',
    },
    {
        title: 'Transactions for Early Payment',
        text: 'Every morning, your previous day’s credit card transactions are automatically submitted for funding.',
        image: 'images/transaction.png',
        imageAlt: 'Transaction',
        footer: {
            icon: 'images/checkicon.png',
            text1: 'Fast approval & easy integration',
            text2: 'No impact on your credit score',
        },
        className: 'transaction',
    },
    {
        title: 'Receive Funds & Grow',
        text: 'Every morning, your previous day’s credit card transactions are automatically submitted for funding.',
        image: 'images/recent user.png',
        imageAlt: 'Recent User',
        footer: {
            icon: 'images/checkicon.png',
            text1: 'Same-day or next-day payouts',
            text2: 'Flexible repayment from future sales',
        },
        className: 'receive',
    },
];


    return (
        <div className="container carditems">
            <div className="row m-0 d-flex justify-content-between">
                {cardsData.map((card, index) => (
                    <div key={index} className={`col ${card.className}`}>
                        <div className="cardimg">
                            <img src={card.image} alt={card.imageAlt} />
                        </div>
                        <div className="cardtext d-flex flex-column">
                            <h4>{card.title}</h4>
                            <p>{card.text}</p>
                            {card.footer && (
                                <div className="cardfooter">
                                    <ul className="list-unstyled m-0">
                                        <li className="d-flex align-items-center">
                                            <img src={card.footer.icon} alt="footer icon" />
                                            <p className="m-0">{card.footer.text1}</p>
                                        </li>
                                        <li className="d-flex align-items-center">
                                            <img src={card.footer.icon} alt="footer icon" />
                                            <p className="m-0">{card.footer.text2}</p>
                                        </li>
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


export default FeatureCard;