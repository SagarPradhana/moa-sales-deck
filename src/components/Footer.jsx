const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background py-16 border-t border-gold/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-12">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 border-2 border-gold flex items-center justify-center font-bold text-gold text-xl">
              M
            </div>
            <span className="text-xl font-bold tracking-[0.2em] text-white">
              MALL OF AMERICA
            </span>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {["Privacy Policy", "Terms of Use", "Accessibility", "Press inquiries"].map((link, i) => (
              <a 
                key={i} 
                href="#" 
                className="text-muted text-xs tracking-widest uppercase hover:text-gold transition-colors"
                onClick={(e) => e.preventDefault()}
              >
                {link}
              </a>
            ))}
          </div>
        </div>

        <div className="text-center md:text-left pt-12 border-t border-gold/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted text-[10px] tracking-widest uppercase">
            © {currentYear} Mall of America. All Rights Reserved.
          </p>
          <p className="text-muted text-[10px] tracking-widest uppercase">
            Designed for Commercial Excellence
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
