import { Shield, ShieldAlert, Globe, Crosshair, Users, LineChart } from 'lucide-react';

const Portfolio = () => {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Case Studies & Portfolio
        </h1>
        <p className="text-xl text-brand-text-muted max-w-3xl mx-auto">
          Proven results protecting governments, corporations, and critical infrastructure worldwide
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-32">
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <div className="text-4xl font-bold text-brand-primary mb-2">500+</div>
          <div className="text-brand-text-muted">Successful Operations</div>
        </div>
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <div className="text-4xl font-bold text-brand-secondary mb-2">100+</div>
          <div className="text-brand-text-muted">Enterprise Clients</div>
        </div>
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <div className="text-4xl font-bold text-brand-primary mb-2">50+</div>
          <div className="text-brand-text-muted">Countries Served</div>
        </div>
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <div className="text-4xl font-bold text-brand-secondary mb-2">99.9%</div>
          <div className="text-brand-text-muted">Success Rate</div>
        </div>
      </div>

      <div className="space-y-12 mb-32">
        {/* Case Study 1 */}
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3">
            <div className="w-14 h-14 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
              <Globe className="text-brand-primary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">International Security</h3>
            <p className="text-brand-text-muted mb-4">Critical Infrastructure Protection</p>
            <div className="text-sm font-semibold text-brand-secondary">Confidential - Energy Sector</div>
          </div>
          <div className="md:w-2/3 space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Challenge</h4>
              <p className="text-brand-text-muted">Multinational energy facility required comprehensive physical and cyber security for critical infrastructure in a politically unstable region.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Solution</h4>
              <p className="text-brand-text-muted">Deployed integrated security team of 200+ personnel with 24/7 monitoring, cyber defense systems, and tactical response capabilities.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Results</h4>
              <ul className="list-disc list-inside text-brand-text-muted space-y-1">
                <li>Zero security breaches over 24 month operation</li>
                <li>Successfully defended against 15+ cyber attack attempts</li>
                <li>Maintained 99.9% operational uptime</li>
                <li>Full regulatory compliance achieved</li>
              </ul>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Physical Security</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Cybersecurity</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Critical Infrastructure</span>
            </div>
          </div>
        </div>

        {/* Case Study 2 */}
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3">
            <div className="w-14 h-14 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
              <Shield className="text-brand-secondary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Cybersecurity</h3>
            <p className="text-brand-text-muted mb-4">Enterprise Threat Neutralization</p>
            <div className="text-sm font-semibold text-brand-primary">Confidential - Fortune 500 Financial Institution</div>
          </div>
          <div className="md:w-2/3 space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Challenge</h4>
              <p className="text-brand-text-muted">Advanced persistent threat (APT) targeting financial systems with sophisticated multi-vector attack.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Solution</h4>
              <p className="text-brand-text-muted">Rapid deployment of cyber incident response team, forensic analysis, and implementation of advanced threat detection systems.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Results</h4>
              <ul className="list-disc list-inside text-brand-text-muted space-y-1">
                <li>Threat identified and neutralized within 48 hours</li>
                <li>Prevented estimated $50M+ in potential losses</li>
                <li>Zero data exfiltration</li>
                <li>Enhanced security posture preventing future attacks</li>
              </ul>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Cybersecurity</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Incident Response</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Financial Services</span>
            </div>
          </div>
        </div>

        {/* Case Study 3 */}
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3">
            <div className="w-14 h-14 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
              <ShieldAlert className="text-brand-primary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Crisis Response</h3>
            <p className="text-brand-text-muted mb-4">Emergency Extraction Operation</p>
            <div className="text-sm font-semibold text-brand-secondary">Confidential - International Corporation</div>
          </div>
          <div className="md:w-2/3 space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Challenge</h4>
              <p className="text-brand-text-muted">Civil unrest outbreak requiring immediate extraction of 120+ personnel from high risk urban environment.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Solution</h4>
              <p className="text-brand-text-muted">24 hour emergency deployment of extraction team with coordinated air and ground transportation, security escorts, and medical support.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Results</h4>
              <ul className="list-disc list-inside text-brand-text-muted space-y-1">
                <li>100% successful extraction of all personnel</li>
                <li>Zero casualties or injuries</li>
                <li>Completed within 36 hour window</li>
                <li>Maintained operational continuity</li>
              </ul>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Crisis Response</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Extraction</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Emergency Services</span>
            </div>
          </div>
        </div>

        {/* Case Study 4 */}
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3">
            <div className="w-14 h-14 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
              <LineChart className="text-brand-secondary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Intelligence</h3>
            <p className="text-brand-text-muted mb-4">Strategic Due Diligence Investigation</p>
            <div className="text-sm font-semibold text-brand-primary">Confidential - Private Equity Firm</div>
          </div>
          <div className="md:w-2/3 space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Challenge</h4>
              <p className="text-brand-text-muted">High-value acquisition target required comprehensive background investigation and risk assessment across multiple jurisdictions.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Solution</h4>
              <p className="text-brand-text-muted">Multi week intelligence operation utilizing OSINT, human intelligence, and financial analysis across 8 countries.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Results</h4>
              <ul className="list-disc list-inside text-brand-text-muted space-y-1">
                <li>Identified critical undisclosed liabilities</li>
                <li>Prevented $200M+ problematic acquisition</li>
                <li>Comprehensive risk assessment delivered</li>
                <li>Client avoided regulatory violations</li>
              </ul>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Intelligence</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Due Diligence</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Risk Assessment</span>
            </div>
          </div>
        </div>

        {/* Case Study 5 */}
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3">
            <div className="w-14 h-14 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
              <Users className="text-brand-primary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Physical Security</h3>
            <p className="text-brand-text-muted mb-4">High Profile Event Security</p>
            <div className="text-sm font-semibold text-brand-secondary">Confidential - International Summit</div>
          </div>
          <div className="md:w-2/3 space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Challenge</h4>
              <p className="text-brand-text-muted">Multi-day international conference with 5,000+ attendees including heads of state and corporate executives requiring comprehensive security.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Solution</h4>
              <p className="text-brand-text-muted">Coordinated security operation with 300+ personnel, advanced screening systems, threat intelligence, and rapid response capabilities.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Results</h4>
              <ul className="list-disc list-inside text-brand-text-muted space-y-1">
                <li>Zero security incidents over 4 day event</li>
                <li>Seamless coordination with local authorities</li>
                <li>5,000+ attendees securely managed</li>
                <li>Enhanced client reputation for future events</li>
              </ul>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Event Security</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Executive Protection</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Operations</span>
            </div>
          </div>
        </div>

        {/* Case Study 6 */}
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/10 flex flex-col md:flex-row gap-10">
          <div className="md:w-1/3">
            <div className="w-14 h-14 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
              <Crosshair className="text-brand-secondary w-7 h-7" />
            </div>
            <h3 className="text-2xl font-bold mb-2">Consulting</h3>
            <p className="text-brand-text-muted mb-4">Enterprise Security Transformation</p>
            <div className="text-sm font-semibold text-brand-primary">Confidential - Global Technology Company</div>
          </div>
          <div className="md:w-2/3 space-y-6">
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Challenge</h4>
              <p className="text-brand-text-muted">Outdated security program failing to meet modern threat landscape and regulatory requirements.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Solution</h4>
              <p className="text-brand-text-muted">Comprehensive 6 month security program redesign including policy development, technology implementation, and personnel training.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-2 text-brand-white/90">Results</h4>
              <ul className="list-disc list-inside text-brand-text-muted space-y-1">
                <li>Complete security program overhaul</li>
                <li>Full regulatory compliance achieved</li>
                <li>50% reduction in security incidents</li>
                <li>Enhanced employee security awareness</li>
              </ul>
            </div>
            <div className="flex gap-3 pt-4 border-t border-white/10">
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Consulting</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Security Strategy</span>
              <span className="text-xs bg-brand-gray/40 px-3 py-1 rounded-full text-brand-text-muted">Compliance</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-brand-gray/20 rounded-3xl p-8 border border-white/5 text-center max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold mb-4">Client Confidentiality</h3>
        <p className="text-brand-text-muted leading-relaxed">
          Due to the sensitive nature of our work, many case studies are presented with anonymized details. Additional references and detailed case studies are available upon request with appropriate NDA in place. We maintain the highest standards of client confidentiality and operational security.
        </p>
      </div>
    </div>
  );
};

export default Portfolio;
