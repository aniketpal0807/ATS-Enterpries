import React from 'react';

// This component displays a contact information section with email and phone.
export default function Contact({BgColor , border}) {
  return (
    <section id="contact" className={`bg-${BgColor} ${border} text-white py-16 px-6`}>
      <div className="container mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Get in Touch</h2>
        <p className="text-lg max-w-2xl mx-auto mb-8">
          Interested in our products or have a question? Contact us today!
        </p>
        <div className="space-y-4 md:space-y-0 md:space-x-8">
          <p><strong>Email:</strong> info@atstrader.com</p>
          <p><strong>Phone:</strong> +91 7055412395</p>
        </div>
      </div>
    </section>
  );
};

