import FeaturesSection from "../components/landing/FeaturesSection.jsx";
import HeroSection from "../components/landing/HeroSection.jsx";
import FooterSection from "../components/landing/FooterSection.jsx";
import Testimonial from "../components/landing/Testimonial.jsx";
import PricingSection from "../components/landing/PricingSection.jsx";
import {features, pricingPlans, testimonials} from "../assets/data.js";
import CTASection from "../components/landing/CTASection.jsx";
import {useClerk, useUser} from "@clerk/clerk-react";
import {useNavigate} from "react-router-dom";
import {useEffect} from "react";


const Landing = () =>{
    const {openSignIn, openSignUp} = useClerk();
    const {isSignedIn}= useUser();
    const navigate =useNavigate();

    useEffect(()=> {
        if(isSignedIn){
            navigate('/dashboard');
        }
    },[isSignedIn, navigate])
    return(
        <div className="landing-page bg-gradient-to-b from-gray-50 to gray-100">
            {/*Hero Section*/}
            <HeroSection openSignIn={openSignIn} openSignUp={openSignUp}/>
            {/*Features Section*/}
            <FeaturesSection features = {features}/>
            {/*Pricing Section*/}
            <PricingSection pricingPlans = {pricingPlans} openSignIn={openSignIn} openSignUp={openSignUp}/>
            {/*Testimonial Section*/}
            <Testimonial testimonials = {testimonials}/>
            {/*CTA Section*/}
            <CTASection openSignUp={openSignUp}/>
            {/*Footer Section*/}
            <FooterSection />
        </div>
    )

}
export default Landing;