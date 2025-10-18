import Button from "./Button";

const aboutData = {
  title: 'Revolutionizing Cash Flow for Business Owners!',
  description: 'Empowering businesses with faster cash access, CASA provides a secure, fast, and flexible solution to get early payments for credit card sales.',
  buttonText: 'Join Now',
  cards: [
    {
      title: 'Secure and Instant Cash Advances',
      imgSrc: '/images/cash.png',
      imgAlt: 'Secure Cash',
      text: 'No more waiting weeks—convert daily credit card transactions into cash within 24 hours to keep your business running smoothly.',
    },
    {
      title: 'Transparent and Fair Pricing Process',
      imgSrc: '/images/pricing.png',
      imgAlt: 'Fair Pricing',
      text: 'No Hidden Fees, No Surprises. Enjoy clear, upfront pricing with flexible funding options, so you always know what to expect.',
    },
    {
      title: 'Flexible and Secure Payout Options',
      imgSrc: '/images/payout.png',
      imgAlt: 'Secure Payout',
      text: 'We offer flexible and easy payout options tailored to your needs, ensuring quick access to your funds. Choose from multiple payment methods.',
    },
  ],
};

const AboutArea = () => {
  const cardItems = [];

  for (let index = 0; index < aboutData.cards.length; index++) {
    const card = aboutData.cards[index];
    cardItems.push(
      <div key={index} className="aboutcard">
        <h3>{card.title}</h3>
        <img src={card.imgSrc} alt={card.imgAlt} style={{ width: 56, height: 56 }} />
        <p>{card.text}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="about d-flex justify-content-between">
        <div>
          <p className="ptitle">About Casa Service</p>
          <h2>{aboutData.title}</h2>
        </div>
        <div className="joinnow">
          <p>{aboutData.description}</p>
          <Button type='button' className='joinnow' label={aboutData.buttonText}/>
        </div>
      </div>

      <div className="carditems d-flex justify-content-between">
        {cardItems}
      </div>
    </div>
  );
};

export default AboutArea;



