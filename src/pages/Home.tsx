
const Home = () => {
  return (
    <>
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

      {/* Logo Cloud - Updated with requested partners */}
      <section className="border-y border-white/10 bg-brand-gray/20 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale">
          <span className="text-xl font-bold">CADBURY</span>
          <span className="text-xl font-bold">AT&T</span>
          <span className="text-xl font-bold">INTEL</span>
          <span className="text-xl font-bold">DELL</span>
          <span className="text-xl font-bold">ORACLE</span>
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
    </>
  );
};

export default Home;
