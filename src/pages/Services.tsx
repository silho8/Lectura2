import {
  ShieldAlert, FileText, LocateFixed, Network, Activity,
  ShieldCheck, Scale, AlertTriangle, GraduationCap, ClipboardCheck,
  Shield, Server, Search, Eye, Fingerprint, Lock,
  Users, Building, Calendar, ShieldBan, Crosshair, UserCheck,
  Globe, LineChart, Target, FileSearch, Map, Briefcase
} from 'lucide-react';
import { ServiceSection } from '../ServiceSection';
import type { Capability } from '../ServiceSection';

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

const ServicesPage = () => {
  return (
    <>
      <div className="pt-24 px-6 text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Security Services
        </h1>
        <p className="text-xl text-brand-text-muted">
          Comprehensive security solutions backed by national security expertise and cutting edge technology
        </p>
      </div>

      <ServiceSection
        title="Cybersecurity"
        subtitle="Advanced Digital Threat Protection"
        description="Protect your digital assets with enterprise grade cybersecurity solutions. Our team of experts provides comprehensive threat detection, incident response, and vulnerability management."
        capabilities={cyberCapabilities}
        isDarkerBackground={true}
      />

      <ServiceSection
        title="Physical Security"
        subtitle="Comprehensive Personnel & Asset Protection"
        description="Deploy highly trained security professionals for executive protection, facility security, and tactical response in high risk environments."
        capabilities={physicalCapabilities}
      />

      <ServiceSection
        title="Intelligence Services"
        subtitle="Strategic Intelligence & Analysis"
        description="Leverage our military intelligence background for comprehensive threat analysis, strategic planning, and informed decision-making."
        capabilities={intelligenceCapabilities}
        isDarkerBackground={true}
      />

      <ServiceSection
        title="Crisis Response"
        subtitle="Rapid Emergency & Incident Management"
        description="24/7 rapid deployment teams ready to respond to critical incidents, emergencies, and crisis situations worldwide."
        capabilities={crisisCapabilities}
      />

      <ServiceSection
        title="Security Consulting"
        subtitle="Expert Security Strategy & Planning"
        description="Comprehensive security assessments and strategic planning to enhance your organization's security posture and resilience."
        capabilities={consultingCapabilities}
        isDarkerBackground={true}
      />
    </>
  );
};

export default ServicesPage;
