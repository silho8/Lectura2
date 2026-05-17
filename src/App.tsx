import './App.css';
import { Menu, ShieldAlert, FileText, LocateFixed, Network, Activity, ShieldCheck, Scale, AlertTriangle, GraduationCap, ClipboardCheck } from 'lucide-react';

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
              Crisis Response <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                Rapid Emergency & Incident Management
              </span>
            </h1>
            <p className="text-xl text-brand-text-muted mb-10 max-w-2xl mx-auto">
              24/7 rapid deployment teams ready to respond to critical incidents, emergencies, and crisis situations worldwide.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-brand-white text-brand-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all w-full sm:w-auto">
                Request Quote
              </button>
            </div>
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

        {/* Key Capabilities Section (Crisis Response) */}
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Key Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
                <ShieldAlert className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Emergency Response Teams</h3>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <FileText className="text-brand-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Crisis Management Planning</h3>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
                <LocateFixed className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Evacuation & Extraction Services</h3>
            </div>

            {/* Card 4 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <Network className="text-brand-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Incident Command Support</h3>
            </div>

            {/* Card 5 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
                <Activity className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Business Continuity Planning</h3>
            </div>

            {/* Card 6 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <FileText className="text-brand-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Post-Incident Analysis</h3>
            </div>
          </div>
        </section>

        {/* Security Consulting Section */}
        <section className="py-24 px-6 bg-brand-gray/10 relative overflow-hidden">
          <div className="absolute inset-0 z-0">
            {/* Abstract Background Gradient Graphic for second section */}
            <div className="absolute top-0 right-0 w-[600px] h-[300px] bg-gradient-to-l from-brand-secondary/10 to-transparent blur-[80px] rounded-full mix-blend-screen translate-x-1/2 -translate-y-1/2"></div>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
              Security Consulting <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-primary">
                Expert Security Strategy & Planning
              </span>
            </h2>
            <p className="text-xl text-brand-text-muted mb-10 max-w-2xl mx-auto">
              Comprehensive security assessments and strategic planning to enhance your organization's security posture and resilience.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button className="bg-brand-white text-brand-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all w-full sm:w-auto">
                Request Quote
              </button>
            </div>
          </div>
        </section>

        {/* Key Capabilities Section (Security Consulting) */}
        <section className="py-24 px-6 max-w-7xl mx-auto border-t border-white/10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Key Capabilities</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
                <ShieldCheck className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Program Development</h3>
            </div>

            {/* Card 2 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <FileText className="text-brand-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Policy & Procedure Design</h3>
            </div>

            {/* Card 3 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
                <Scale className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Regulatory Compliance Consulting</h3>
            </div>

            {/* Card 4 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <AlertTriangle className="text-brand-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Risk Assessment & Mitigation</h3>
            </div>

            {/* Card 5 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-primary/20 rounded-xl flex items-center justify-center mb-6">
                <GraduationCap className="text-brand-primary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Security Training Programs</h3>
            </div>

            {/* Card 6 */}
            <div className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
              <div className="w-12 h-12 bg-brand-secondary/20 rounded-xl flex items-center justify-center mb-6">
                <ClipboardCheck className="text-brand-secondary w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Third-Party Security Audits</h3>
            </div>
          </div>
        </section>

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

      <footer className="py-8 text-center text-brand-text-muted text-sm border-t border-white/10">
        © {new Date().getFullYear()} Apex Heritage Solutions. All rights reserved.
      </footer>
    </div>
  );
}

export default App;
