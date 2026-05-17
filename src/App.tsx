import './App.css';
import {
  Menu, ShieldAlert, FileText, LocateFixed, Network, Activity,
  ShieldCheck, Scale, AlertTriangle, GraduationCap, ClipboardCheck,
  Shield, Server, Search, Eye, Fingerprint, Lock,
  Users, Building, Calendar, ShieldBan, Crosshair, UserCheck,
  Globe, LineChart, Target, FileSearch, Map, Briefcase
} from 'lucide-react';
import { ServiceSection } from './ServiceSection';
import type { Capability } from './ServiceSection';

const cyberCapabilities: Capability[] = [
  { title: "24/7 Security Operations Center (SOC)", icon: Server, iconColor: "primary" },
  { title: "Advanced Threat Detection & Response", icon: Shield, iconColor: "secondary" },
  { title: "Penetration Testing & Vulnerability Assessment", icon: Search, iconColor: "primary" },
  { title: "Security Incident & Event Management (SIEM)", icon: Eye, iconColor: "secondary" },
  { title: "Digital Forensics & Investigation", icon: Fingerprint, iconColor: "primary" },
  { title: "Compliance & Risk Management", icon: Lock, iconColor: "secondary" }
];

const physicalCapabilities: Capability[] = [
  { title: "Executive & VIP Protection", icon: Users, iconColor: "primary" },
  { title: "Facility Security & Access Control", icon: Building, iconColor: "secondary" },
  { title: "Event Security Management", icon: Calendar, iconColor: "primary" },
  { title: "Tactical Response Teams", icon: ShieldBan, iconColor: "secondary" },
  { title: "Security Risk Assessments", icon: Crosshair, iconColor: "primary" },
  { title: "Armed & Unarmed Personnel", icon: UserCheck, iconColor: "secondary" }
];

const intelligenceCapabilities: Capability[] = [
  { title: "Open Source Intelligence (OSINT)", icon: Globe, iconColor: "primary" },
  { title: "Threat Intelligence Analysis", icon: LineChart, iconColor: "secondary" },
  { title: "Competitive Intelligence", icon: Target, iconColor: "primary" },
  { title: "Due Diligence Investigations", icon: FileSearch, iconColor: "secondary" },
  { title: "Geopolitical Risk Assessment", icon: Map, iconColor: "primary" },
  { title: "Strategic Planning Support", icon: Briefcase, iconColor: "secondary" }
];

const crisisCapabilities: Capability[] = [
  { title: "Emergency Response Teams", icon: ShieldAlert, iconColor: "primary" },
  { title: "Crisis Management Planning", icon: FileText, iconColor: "secondary" },
  { title: "Evacuation & Extraction Services", icon: LocateFixed, iconColor: "primary" },
  { title: "Incident Command Support", icon: Network, iconColor: "secondary" },
  { title: "Business Continuity Planning", icon: Activity, iconColor: "primary" },
  { title: "Post-Incident Analysis", icon: FileText, iconColor: "secondary" }
];

const consultingCapabilities: Capability[] = [
  { title: "Security Program Development", icon: ShieldCheck, iconColor: "primary" },
  { title: "Policy & Procedure Design", icon: FileText, iconColor: "secondary" },
  { title: "Regulatory Compliance Consulting", icon: Scale, iconColor: "primary" },
  { title: "Risk Assessment & Mitigation", icon: AlertTriangle, iconColor: "secondary" },
  { title: "Security Training Programs", icon: GraduationCap, iconColor: "primary" },
  { title: "Third-Party Security Audits", icon: ClipboardCheck, iconColor: "secondary" }
];

function App() {
  return (
    <div className="min-h-screen bg-brand-black text-brand-white font-sans">
      <nav className="flex items-center justify-between px-6 py-4 border-b border-white/10 max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          {/* Logo Icon Placeholder */}
          <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg"></div>
          <span className="font-bold text-xl tracking-tight">Apex Heritage Solutions</span>
        </div>

        <div className="hidden md:flex items-center space-x-8 text-sm font-medium">
          <a href="#" className="hover:text-brand-primary transition-colors">Support</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Company</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Blog</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Partners</a>
          <a href="#" className="hover:text-brand-primary transition-colors">Contacts</a>
        </div>

        <div className="hidden md:block">
          <button className="bg-brand-white text-brand-black px-5 py-2 rounded-full text-sm font-semibold hover:bg-opacity-90 transition-all">
            Sign up
          </button>
        </div>

        <div className="md:hidden">
          <button className="p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-32 overflow-hidden px-6">
          <div className="absolute inset-0 z-0">
            {/* Abstract Background Gradient Graphic */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 blur-[100px] rounded-full mix-blend-screen"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight">
              APEX HERITAGE <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                SOLUTIONS
              </span>
            </h1>
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 text-brand-white">
              Security Services
            </h2>
            <p className="text-xl text-brand-text-muted mb-10 max-w-2xl mx-auto">
              Comprehensive security solutions backed by national security expertise and cutting edge technology
            </p>
          </div>
        </section>

        {/* Logo Cloud Placeholder */}
        <section className="border-y border-white/10 bg-brand-gray/20 py-8 px-6">
          <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale">
            <span className="text-xl font-bold">AIRBUS</span>
            <span className="text-xl font-bold">Henkel</span>
            <span className="text-xl font-bold">Zalando</span>
            <span className="text-xl font-bold">SIEMENS</span>
            <span className="text-xl font-bold">PFIZER</span>
          </div>
        </section>

        <ServiceSection
          title="Cybersecurity"
          subtitle="Advanced Digital Threat Protection"
          description="Protect your digital assets with enterprise grade cybersecurity solutions. Our team of experts provides comprehensive threat detection, incident response, and vulnerability management."
          capabilities={cyberCapabilities}
        />

        <ServiceSection
          title="Physical Security"
          subtitle="Comprehensive Personnel & Asset Protection"
          description="Deploy highly trained security professionals for executive protection, facility security, and tactical response in high risk environments."
          capabilities={physicalCapabilities}
          isDarkerBackground={true}
        />

        <ServiceSection
          title="Intelligence Services"
          subtitle="Strategic Intelligence & Analysis"
          description="Leverage our military intelligence background for comprehensive threat analysis, strategic planning, and informed decision-making."
          capabilities={intelligenceCapabilities}
        />

        <ServiceSection
          title="Crisis Response"
          subtitle="Rapid Emergency & Incident Management"
          description="24/7 rapid deployment teams ready to respond to critical incidents, emergencies, and crisis situations worldwide."
          capabilities={crisisCapabilities}
          isDarkerBackground={true}
        />

        <ServiceSection
          title="Security Consulting"
          subtitle="Expert Security Strategy & Planning"
          description="Comprehensive security assessments and strategic planning to enhance your organization's security posture and resilience."
          capabilities={consultingCapabilities}
        />

        {/* Bottom CTA Section */}
        <section className="py-24 px-6 relative overflow-hidden bg-brand-black">
           <div className="absolute inset-0 z-0 opacity-40">
             <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-t from-brand-primary to-brand-secondary blur-[120px] rounded-full mix-blend-screen"></div>
           </div>

           <div className="relative z-10 max-w-4xl mx-auto text-center bg-brand-gray/20 border border-white/10 rounded-3xl p-12 backdrop-blur-md">
             <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
               Need a Custom Security Solution?
             </h2>
             <p className="text-xl text-brand-text-muted mb-10 max-w-2xl mx-auto">
               Contact our team to discuss your specific security requirements and receive a tailored proposal
             </p>
             <button className="bg-brand-white text-brand-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all w-full sm:w-auto shadow-[0_0_20px_rgba(255,255,255,0.3)]">
               Contact Security Experts
             </button>
           </div>
        </section>
      </main>

      <footer className="bg-brand-gray/10 border-t border-white/10 pt-20 pb-10 px-6 mt-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

            {/* Column 1: Brand */}
            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-lg"></div>
                <span className="font-bold text-xl tracking-tight leading-tight">
                  APEX HERITAGE<br/>SOLUTIONS
                </span>
              </div>
              <p className="text-brand-text-muted">
                Global Security. Unmatched Expertise. Total Protection.
              </p>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
              <ul className="space-y-4 text-brand-text-muted">
                <li><a href="#" className="hover:text-brand-primary transition-colors">Home</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Services</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Portfolio</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Global Operations</a></li>
              </ul>
            </div>

            {/* Column 3: Services */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Services</h4>
              <ul className="space-y-4 text-brand-text-muted">
                <li><a href="#" className="hover:text-brand-primary transition-colors">Cybersecurity</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Physical Security</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Intelligence</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Consulting</a></li>
                <li><a href="#" className="hover:text-brand-primary transition-colors">Crisis Response</a></li>
              </ul>
            </div>

            {/* Column 4: Contact */}
            <div>
              <h4 className="text-lg font-semibold mb-6">Contact</h4>
              <ul className="space-y-4 text-brand-text-muted">
                <li><a href="mailto:Support@theapexheritage.com" className="hover:text-brand-primary transition-colors">Support@theapexheritage.com</a></li>
                <li><a href="tel:2023434453" className="hover:text-brand-primary transition-colors">202 343 4453</a></li>
                <li className="pt-4 border-t border-white/10">
                  <span className="block font-semibold text-brand-white mb-1">Global Headquarters</span>
                  Washington, D.C., USA
                </li>
              </ul>
            </div>

          </div>

          {/* Footer Bottom */}
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-sm text-brand-text-muted">
            <p className="mb-4 md:mb-0">
              © 2026 APEX HERITAGE SOLUTIONS. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-brand-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-brand-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-brand-white transition-colors">Compliance</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
