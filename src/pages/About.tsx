import { ShieldCheck, Target, Award, Crosshair } from 'lucide-react';

const About = () => {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          About APEX HERITAGE SOLUTIONS
        </h1>
        <p className="text-xl text-brand-text-muted max-w-3xl mx-auto">
          Enterprise grade security and digital asset protection for businesses, governments, and institutions worldwide
        </p>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Our Mission</h2>
        <div className="space-y-6 text-lg text-brand-text-muted leading-relaxed">
          <p>
            APEX HERITAGE SOLUTIONS delivers enterprise grade security and cybersecurity solutions to governments and corporations worldwide. Founded by experienced national security and cybersecurity professionals, we bring disciplined leadership, operational excellence, and a commitment to ethics and compliance to every engagement.
          </p>
          <p>
            With over 10,000 trained personnel operating in more than 10 countries, we provide mission critical protection, digital threat response, blockchain security, and digital asset consulting services. Our team combines decades of national security intelligence, cyber defense, and strategic security operations experience to deliver unmatched results.
          </p>
          <p>
            Whether protecting critical infrastructure, responding to cyber threats, securing digital assets and blockchain systems, or providing executive protection in high risk environments, APEX HERITAGE SOLUTIONS maintains a zero compromise approach to security. We are licensed, certified, and fully compliant with international security standards.
          </p>
        </div>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5">
            <Award className="w-10 h-10 text-brand-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Excellence</h3>
            <p className="text-brand-text-muted">Enterprise grade standards in every operation, every time</p>
          </div>
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5">
            <ShieldCheck className="w-10 h-10 text-brand-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2">Integrity</h3>
            <p className="text-brand-text-muted">Ethical conduct and transparency in all client relationships</p>
          </div>
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5">
            <Target className="w-10 h-10 text-brand-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Expertise</h3>
            <p className="text-brand-text-muted">Decades of combined national security, cybersecurity, and digital asset experience</p>
          </div>
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5">
            <Crosshair className="w-10 h-10 text-brand-secondary mb-4" />
            <h3 className="text-xl font-bold mb-2">Results</h3>
            <p className="text-brand-text-muted">Mission success through disciplined execution</p>
          </div>
        </div>
      </div>

      <div className="mb-24">
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Leadership</h2>
        <div className="bg-gradient-to-br from-brand-gray/40 to-brand-gray/10 p-10 rounded-3xl border border-white/10">
          <h3 className="text-2xl font-bold mb-2">Afolarin David William</h3>
          <p className="text-brand-primary font-semibold mb-6">Founder & CEO | Former U.S. National Security Officer | Digital Asset Strategy Advisor</p>
          <div className="space-y-4 text-brand-text-muted">
            <p>
              Afolarin David William is a cybersecurity specialist and digital asset strategist with a decade of experience in U.S. national security, where he served as a High Level Intelligence Analyst focused on cyber intelligence and infrastructure protection.
            </p>
            <p>
              He is the founder of APEX HERITAGE SOLUTIONS, a global security and cybersecurity firm operating across 10 countries with over 10,000 personnel, providing military grade protection for businesses, governments, and institutions.
            </p>
            <p>
              A recognized leader in the digital asset space, Afolarin advises on secure blockchain adoption, risk management, and regulatory compliance, helping clients safeguard their digital assets while unlocking long term value.
            </p>
            <p>
              Under his leadership, APEX HERITAGE SOLUTIONS' Digital Asset Division delivers end to end cybersecurity and risk solutions including secure wallets and exchange level protection, blockchain forensics, and compliance auditing, bridging traditional finance and the digital currency frontier with integrity, discipline, and strategic vision.
            </p>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Certifications & Compliance</h2>
        <div className="flex flex-wrap gap-4">
          <span className="bg-brand-primary/20 text-brand-primary px-6 py-3 rounded-full font-semibold border border-brand-primary/30">ISO 27001 Certified</span>
          <span className="bg-brand-secondary/20 text-brand-secondary px-6 py-3 rounded-full font-semibold border border-brand-secondary/30">Licensed Security Provider</span>
          <span className="bg-brand-primary/20 text-brand-primary px-6 py-3 rounded-full font-semibold border border-brand-primary/30">GDPR Compliant</span>
          <span className="bg-brand-secondary/20 text-brand-secondary px-6 py-3 rounded-full font-semibold border border-brand-secondary/30">Fully Insured</span>
        </div>
      </div>
    </div>
  );
};

export default About;
