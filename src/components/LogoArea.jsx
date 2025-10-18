const LogoArea = () => {
    const companyLogo = [
        {
            logoImage: 'images/1.png',
            alt: 'Cubyn',
        },
        {
            logoImage: 'images/3.png',
            alt: 'Bastion',
        },
        {
            logoImage: 'images/4.png',
            alt: 'Digits',
        },
        {
            logoImage: 'images/5.png',
            alt: 'Pipe',
        },
        {
            logoImage: 'images/6.png',
            alt: 'Ramp',
        }
        
    ]
    return (
    <>
    <div className="companies d-flex align-items-center">
                <div className="container d-flex justify-content-between">
                    <h4>Trusted by<br/> Top Companies</h4>
                    <span></span>
                    <div className="logo d-flex justify-content-between align-items-center">
                        {companyLogo.map((logo, index) => (
                            <img key={index} src={logo.logoImage} alt={logo.alt} style={{width: 168, height: 36}}/>
                        ))}
                    </div>
                </div>
    </div>
    </>
    )
}
export default LogoArea;