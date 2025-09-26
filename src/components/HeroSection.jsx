import Section from "./Section";
const HeroSection = () => {
    return (
    <>
    <div className="content">
        <Section
            preTitle = 'Fast. secure. hassle-free'
            title = {
                <>
                    Get Paid Faster{" "}
                    <span>
                        <img src="/images/Illustration.png" alt="Groth" />
                    </span>{" "}
                    Instant Cash for Businesses!
                </>
            }
            description = 'Stop waiting months for credit card payments. CASA helps business owners access cash instantly by converting card transactions into immediate funds.'
            
            showButton = {true}
        />
    </div> 
    </>
    );
}
export default HeroSection;