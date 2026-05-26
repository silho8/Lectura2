import React from 'react';
import type { LucideIcon } from 'lucide-react';

export interface Capability {
  title: string;
  icon: LucideIcon;
  iconColor: 'primary' | 'secondary';
}

export interface ServiceSectionProps {
  id?: string;
  title: string;
  subtitle: string;
  description: string;
  ctaText?: string;
  capabilities: Capability[];
  isDarkerBackground?: boolean;
}

export const ServiceSection: React.FC<ServiceSectionProps> = ({
  id,
  title,
  subtitle,
  description,
  ctaText = "Request Quote",
  capabilities,
  isDarkerBackground = false,
}) => {
  return (
    <>
      <section id={id} className={`py-24 px-6 relative overflow-hidden ${isDarkerBackground ? 'bg-brand-gray/10' : ''}`}>
        {isDarkerBackground && (
          <div className="absolute inset-0 z-0">
            <div className="absolute top-0 right-0 w-[600px] h-[300px] bg-gradient-to-l from-brand-secondary/10 to-transparent blur-[80px] rounded-full mix-blend-screen translate-x-1/2 -translate-y-1/2"></div>
          </div>
        )}

        <div className="relative z-10 max-w-4xl mx-auto text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {title} <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-secondary to-brand-primary">
              {subtitle}
            </span>
          </h2>
          <p className="text-xl text-brand-text-muted mb-10 max-w-2xl mx-auto">
            {description}
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="bg-brand-white text-brand-black px-8 py-4 rounded-full text-lg font-semibold hover:bg-opacity-90 transition-all w-full sm:w-auto">
              {ctaText}
            </button>
          </div>
        </div>
      </section>

      <section className={`py-24 px-6 max-w-7xl mx-auto ${isDarkerBackground ? 'border-t border-white/10' : ''}`}>
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Key Capabilities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap, index) => {
            const Icon = cap.icon;
            const isPrimary = cap.iconColor === 'primary';
            return (
              <div key={index} className="bg-brand-gray/30 border border-white/10 rounded-2xl p-8 hover:bg-brand-gray/50 transition-colors">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${isPrimary ? 'bg-brand-primary/20' : 'bg-brand-secondary/20'}`}>
                  <Icon className={`w-6 h-6 ${isPrimary ? 'text-brand-primary' : 'text-brand-secondary'}`} />
                </div>
                <h3 className="text-xl font-semibold mb-3">{cap.title}</h3>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};
