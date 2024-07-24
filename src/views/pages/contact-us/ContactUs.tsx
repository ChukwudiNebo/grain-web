import React from 'react'
import LayoutWrapper from '../../wrappers/layout/LayoutWrapper';
import HeroBG from '../../components/molecules/hero-bg/HeroBG';
import ContactUsForm from '../../components/organisms/contact-us-form/ContactUsForm';

const ContactUs = () => {
  return (
    <div>
      <LayoutWrapper>
        <HeroBG header='CONTACT US' />
        <ContactUsForm />
      </LayoutWrapper>
    </div>
  );
}

export default ContactUs
