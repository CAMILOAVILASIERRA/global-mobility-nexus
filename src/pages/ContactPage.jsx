import React from 'react';
import Contact from '../components/Contact';
import '../components/Contact.css'; // Ensure CSS is available here too if needed, though mostly inside Contact

const ContactPage = () => {
    return (
        <div className="contact-page-wrapper">
            <Contact />
        </div>
    );
};

export default ContactPage;
