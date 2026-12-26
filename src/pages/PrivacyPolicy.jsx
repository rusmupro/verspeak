import React from "react";
import { motion } from "framer-motion";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Image Section */}
      <div className="relative h-96 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1920&q=80"
          alt="Privacy Policy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-5xl font-bold text-white">PRIVACY POLICY</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <img 
              src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/6968be971d65409963f20edb/e415e2dbc_verspeaklogo.png"
              alt="VERSPEAK Logo"
              className="h-24 mx-auto mb-8"
            />
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold mb-4 text-orange-500">Privacy Policy</h2>
            
            <p className="mb-6">
              This privacy policy ("Policy") describes how VERSPEAK ("VERSPEAK", "we", "us" or "our") collects, protects and uses the personally identifiable information ("Personal Information") you ("User", "you" or "your") may provide through the VERSPEAK website or mobile application and any of its related products and services (collectively, "Services").
            </p>

            <p className="mb-6">
              It also describes the choices available to you regarding our use of your Personal Information and how you can access and update this information. This Policy does not apply to the practices of companies that we do not own or control, or to individuals that we do not employ or manage.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Collection of personal information</h3>
            <p className="mb-6">
              We receive and store any information you knowingly provide to us when you create an account, publish content, make a purchase, or fill any forms on the Services. When required, this information may include your email address, name, phone number, address, credit card information, or other Personal Information. You can choose not to provide us with certain information, but then you may not be able to take advantage of some of the Services' features.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Use of collected information</h3>
            <p className="mb-6">
              Any of the information we collect from you may be used to personalize your experience; improve our Services; improve customer service and respond to queries and emails of our customers; process transactions; send notification emails such as password reminders, updates, etc; run and operate our Services. Information collected automatically is used only to identify potential cases of abuse and establish statistical information regarding the usage of our Services. This statistical information is not otherwise aggregated in such a way that would identify any particular user of the system.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Privacy of children</h3>
            <p className="mb-6">
              We do not knowingly collect any Personal Information from children under the age of 13. If you are under the age of 13, please do not submit any Personal Information through the Services. We encourage parents and legal guardians to monitor their children's Internet usage and to help enforce this Policy by instructing their children never to provide Personal Information through the Services without their permission.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Information security</h3>
            <p className="mb-6">
              We secure information you provide on computer servers in a controlled, secure environment, protected from unauthorized access, use, or disclosure. We maintain reasonable administrative, technical, and physical safeguards in an effort to protect against unauthorized access, use, modification, and disclosure of Personal Information in its control and custody. However, no data transmission over the Internet or wireless network can be guaranteed.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Data breach</h3>
            <p className="mb-6">
              In the event we become aware that the security of the Services has been compromised or Users' Personal Information has been disclosed to unrelated third parties as a result of external activity, including, but not limited to, security attacks or fraud, we reserve the right to take reasonably appropriate measures, including, but not limited to, investigation and reporting, as well as notification to and cooperation with law enforcement authorities.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Changes and amendments</h3>
            <p className="mb-6">
              We reserve the right to modify this Policy or its terms related to the Services at any time at our discretion. When we do, we will revise the updated date at the bottom of this page. We may also provide notice to you in other ways at our discretion, such as through the contact information you have provided.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Acceptance of this policy</h3>
            <p className="mb-6">
              You acknowledge that you have read this Policy and agree to all its terms and conditions. By accessing and using the Services you agree to be bound by this Policy. If you do not agree to abide by the terms of this Policy, you are not authorized to access or use the Services.
            </p>

            <h3 className="text-xl font-bold mb-3 mt-8">Contacting us</h3>
            <p className="mb-6">
              If you have any questions, concerns, or complaints regarding this Policy, the information we hold about you, or if you wish to exercise your rights, we encourage you to contact us using the details below:
            </p>
            <p className="mb-6">
              <a href="mailto:info@verspeak.com" className="text-violet-600 hover:underline">info@verspeak.com</a>
            </p>

            <p className="text-gray-500 text-sm mt-12">
              This document was last updated on January 01, 2026
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}