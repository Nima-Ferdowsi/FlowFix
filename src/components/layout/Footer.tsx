import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest py-stack-lg border-t border-outline-variant/30">
      <div className="container mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter mb-12">
          <div className="col-span-1 md:col-span-1">
            <h4 className="font-headline-md-mobile text-headline-md-mobile font-black text-on-surface mb-6">
              FlowFix
            </h4>
            <p className="text-on-surface-variant mb-4">
              Your premier choice for professional plumbing and emergency repairs. Quality you can flow with.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <span className="material-symbols-outlined text-sm">public</span>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                aria-label="Social media"
              >
                <span className="material-symbols-outlined text-sm">thumb_up</span>
              </a>
            </div>
          </div>
          <div>
            <h5 className="font-title-lg text-title-lg text-on-surface mb-6">Services</h5>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Emergency Repair
                </a>
              </li>
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Drain Cleaning
                </a>
              </li>
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Water Filtration
                </a>
              </li>
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Sewer Line Repair
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-title-lg text-title-lg text-on-surface mb-6">Company</h5>
            <ul className="space-y-4">
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Reviews
                </a>
              </li>
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Service Areas
                </a>
              </li>
              <li>
                <a href="#" className="text-on-surface-variant hover:text-primary transition-colors">
                  Careers
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-title-lg text-title-lg text-on-surface mb-6">Contact</h5>
            <ul className="space-y-4 text-on-surface-variant">
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">call</span>
                <span>
                  (800) FLOW-FIX
                  <br />
                  <span className="text-xs opacity-70">24/7 Dispatch Center</span>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <span>
                  123 Pipeline Way,
                  <br />
                  Austin, TX 78701
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="material-symbols-outlined text-primary">mail</span>
                <span>service@flowfix.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-outline-variant/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-on-surface-variant font-body-md">&copy; 2024 FlowFix Plumbing. Licensed &amp; Insured.</p>
          <div className="flex gap-6 text-label-md text-on-surface-variant">
            <a href="#" className="hover:text-primary transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
