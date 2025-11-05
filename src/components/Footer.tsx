const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 px-4 bg-card/50 border-t border-border">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-foreground/60 text-sm">
            © {currentYear} HM Dhananjaya Rao. All rights reserved.
          </p>
          <p className="text-foreground/40 text-xs mt-2">
            3D Animator | Game Developer | Character Artist
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
