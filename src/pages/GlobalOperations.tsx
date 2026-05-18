import { Map, Users, Globe, Building2, Zap, MonitorPlay, Crosshair, Network, FileCheck } from 'lucide-react';

const GlobalOperations = () => {
  return (
    <div className="py-24 px-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-24">
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
          Global Operations
        </h1>
        <p className="text-xl text-brand-text-muted max-w-3xl mx-auto">
          10,000+ personnel across 10+ countries delivering 24/7 security solutions worldwide
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-24">
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <Globe className="w-8 h-8 text-brand-primary mx-auto mb-4" />
          <div className="text-4xl font-bold text-brand-primary mb-2">10+</div>
          <div className="text-brand-text-muted font-medium">Countries</div>
        </div>
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <Users className="w-8 h-8 text-brand-secondary mx-auto mb-4" />
          <div className="text-4xl font-bold text-brand-secondary mb-2">10,000+</div>
          <div className="text-brand-text-muted font-medium">Personnel</div>
        </div>
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <Zap className="w-8 h-8 text-brand-primary mx-auto mb-4" />
          <div className="text-4xl font-bold text-brand-primary mb-2">24/7</div>
          <div className="text-brand-text-muted font-medium">Operations</div>
        </div>
        <div className="bg-brand-gray/20 p-8 rounded-2xl text-center border border-white/5">
          <Building2 className="w-8 h-8 text-brand-secondary mx-auto mb-4" />
          <div className="text-4xl font-bold text-brand-secondary mb-2">5</div>
          <div className="text-brand-text-muted font-medium">Regional HQs</div>
        </div>
      </div>

      {/* Map Section */}
      <div className="mb-24">
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Our Global Footprint</h2>
        <div className="bg-brand-gray/10 rounded-3xl p-10 border border-white/5 text-center min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
          {/* Abstract Map Background Effect */}
          <div className="absolute inset-0 z-0 opacity-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-primary/20 via-brand-gray/10 to-transparent blur-md"></div>
          </div>

          <div className="relative z-10 max-w-2xl">
            <Map className="w-16 h-16 text-brand-text-muted mx-auto mb-6 opacity-50" />
            <h3 className="text-2xl font-bold mb-4">Global Operations Map</h3>
            <p className="text-brand-text-muted mb-4">
              Interactive map visualization showing our presence across 10+ countries with real-time operational status
            </p>
            <p className="text-sm font-semibold text-brand-primary bg-brand-primary/10 inline-block px-4 py-2 rounded-full border border-brand-primary/20">
              Full interactive map available in production deployment
            </p>
          </div>
        </div>
      </div>

      {/* Regional Operations */}
      <div className="mb-24">
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Regional Operations</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {/* North America */}
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-colors">
            <h3 className="text-xl font-bold mb-6 text-brand-primary">North America</h3>
            <ul className="space-y-4">
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Countries</span>
                <span className="font-medium">United States, Canada</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Personnel</span>
                <span className="font-medium">3,500+</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Regional HQ</span>
                <span className="font-medium">Washington, D.C., USA</span>
              </li>
            </ul>
          </div>

          {/* Europe */}
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5 hover:border-brand-secondary/30 transition-colors">
            <h3 className="text-xl font-bold mb-6 text-brand-secondary">Europe</h3>
            <ul className="space-y-4">
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Countries</span>
                <span className="font-medium">United Kingdom, Germany, France</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Personnel</span>
                <span className="font-medium">2,200+</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Regional HQ</span>
                <span className="font-medium">London, UK</span>
              </li>
            </ul>
          </div>

          {/* Middle East */}
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-colors">
            <h3 className="text-xl font-bold mb-6 text-brand-primary">Middle East</h3>
            <ul className="space-y-4">
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Countries</span>
                <span className="font-medium">United Arab Emirates, Saudi Arabia</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Personnel</span>
                <span className="font-medium">2,000+</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Regional HQ</span>
                <span className="font-medium">Dubai, UAE</span>
              </li>
            </ul>
          </div>

          {/* Asia Pacific */}
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5 hover:border-brand-secondary/30 transition-colors">
            <h3 className="text-xl font-bold mb-6 text-brand-secondary">Asia Pacific</h3>
            <ul className="space-y-4">
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Countries</span>
                <span className="font-medium">Singapore, Japan</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Personnel</span>
                <span className="font-medium">1,800+</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Regional HQ</span>
                <span className="font-medium">Singapore</span>
              </li>
            </ul>
          </div>

          {/* Africa */}
          <div className="bg-brand-gray/20 p-8 rounded-2xl border border-white/5 hover:border-brand-primary/30 transition-colors">
            <h3 className="text-xl font-bold mb-6 text-brand-primary">Africa</h3>
            <ul className="space-y-4">
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Countries</span>
                <span className="font-medium">South Africa</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Personnel</span>
                <span className="font-medium">500+</span>
              </li>
              <li>
                <span className="block text-sm text-brand-text-muted mb-1">Regional HQ</span>
                <span className="font-medium">Johannesburg, SA</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Global Capabilities */}
      <div>
        <h2 className="text-3xl font-bold mb-8 border-b border-white/10 pb-4">Global Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 shrink-0 bg-brand-primary/20 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Rapid Deployment</h3>
              <p className="text-brand-text-muted leading-relaxed">Global response teams can be deployed to any location within 24 to 48 hours. Pre positioned assets and local partnerships enable immediate crisis response.</p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 shrink-0 bg-brand-secondary/20 rounded-xl flex items-center justify-center">
              <MonitorPlay className="w-6 h-6 text-brand-secondary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">24/7 Operations Centers</h3>
              <p className="text-brand-text-muted leading-relaxed">Five regional operations centers providing round the clock monitoring, coordination, and support for all global operations and client engagements.</p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 shrink-0 bg-brand-primary/20 rounded-xl flex items-center justify-center">
              <Crosshair className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Local Expertise</h3>
              <p className="text-brand-text-muted leading-relaxed">In-country personnel with deep local knowledge, language capabilities, and established relationships with regional authorities and stakeholders.</p>
            </div>
          </div>

          <div className="flex gap-6 items-start">
            <div className="w-12 h-12 shrink-0 bg-brand-secondary/20 rounded-xl flex items-center justify-center">
              <Network className="w-6 h-6 text-brand-secondary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Integrated Technology</h3>
              <p className="text-brand-text-muted leading-relaxed">Unified technology platform connecting all regional operations with real time communication, threat intelligence sharing, and resource coordination.</p>
            </div>
          </div>

          <div className="flex gap-6 items-start md:col-span-2 mt-4 p-6 bg-brand-gray/10 rounded-2xl border border-white/5">
            <div className="w-12 h-12 shrink-0 bg-brand-primary/20 rounded-xl flex items-center justify-center">
              <FileCheck className="w-6 h-6 text-brand-primary" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-3">Licensed & Compliant</h3>
              <p className="text-brand-text-muted leading-relaxed">All operations are fully licensed and compliant with local regulations and international security standards. We maintain comprehensive insurance coverage and adhere to the highest ethical and professional standards in every jurisdiction where we operate.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default GlobalOperations;
