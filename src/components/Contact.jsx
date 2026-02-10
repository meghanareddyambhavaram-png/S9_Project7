import { Link , useLocation } from "react-router-dom";
import "../components/contact.css";



function Contact() {
     const location = useLocation();
    return (
        <>
            <div className="head">
                <nav className="nav">
                    <Link to="/">Main</Link>
                    <Link to="/home">Home</Link>
                    <Link to="/about">About</Link>
                    <Link to="/contact">Contact</Link>
                </nav>

             
            </div>

            <div className="contact-container">
                <div className="contact-card">

                    

                    <div className="info-section">
                         
                        <p><span>ID Number:</span> 2500032093</p>
                        <p><span>Name:</span> AMBHAVARAM MEGHANA</p>
                        <p><span>Phone:</span> 7893xxxxxx</p>
                        <p><span>Email:</span> meghana@gmail.com</p>
                        <p><span>Address:</span> Guntur , Andhra Pradesh</p>
                        <p><span>Department:</span> CSE</p>
                        <p><span>College:</span>KL UNIVERSITY</p>
                    </div>
                    
        
                </div>
            </div>
            
        </>
    );
}

export default Contact;
