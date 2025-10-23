export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black border-t border-gray-800">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-pink-500 via-purple-500 to-blue-500 rounded-full"></div>
              <span className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">
                Aurora Coffee Co.
              </span>
            </div>
            <p className="text-gray-400 text-sm">
              Reimagining coffee for the digital age with AI-powered experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#menu" className="text-gray-400 hover:text-pink-400 transition-colors">Menu</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-purple-400 transition-colors">About Us</a></li>
              <li><a href="#rewards" className="text-gray-400 hover:text-blue-400 transition-colors">Rewards</a></li>
              <li><a href="#locations" className="text-gray-400 hover:text-pink-400 transition-colors">Locations</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">Press</a></li>
              <li><a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">Investors</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">Partnerships</a></li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex space-x-4">
              {/* WhatsApp contact */}
                <a href="https://wa.me/916281936617" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                  <span className="w-16 h-16 rounded-lg border-2 border-green-400 bg-white flex items-center justify-center group-hover:scale-110 transition-transform">
                    <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.52 3.48A12.07 12.07 0 0012 0C5.37 0 0 5.37 0 12a11.93 11.93 0 001.64 6.06L0 24l6.18-1.62A12.07 12.07 0 0012 24c6.63 0 12-5.37 12-12 0-3.21-1.25-6.23-3.48-8.52zM12 22a9.93 9.93 0 01-5.13-1.42l-.37-.22-3.67.96.98-3.58-.24-.37A9.93 9.93 0 012 12c0-5.52 4.48-10 10-10s10 4.48 10 10-4.48 10-10 10zm5.2-7.8c-.28-.14-1.65-.81-1.9-.9-.25-.09-.43-.14-.61.14-.18.28-.7.9-.86 1.08-.16.18-.32.2-.6.07-.28-.14-1.18-.44-2.25-1.4-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.34.42-.51.14-.17.18-.29.28-.48.09-.18.05-.36-.02-.5-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47-.16-.01-.36-.01-.56-.01-.2 0-.52.07-.8.34-.28.28-1.06 1.04-1.06 2.54 0 1.5 1.09 2.95 1.24 3.16.15.21 2.14 3.28 5.19 4.47.73.31 1.3.5 1.75.64.74.24 1.41.21 1.94.13.59-.09 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.12-.25-.19-.53-.33z"/>
                    </svg>
                  </span>
                  <span className="mt-2 text-green-500 text-xs font-semibold group-hover:underline">+91 62819 36617</span>
              </a>
              {/* Instagram QR and handle */}
              <a href="https://instagram.com/hari_korra_" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center group">
                <img src="/instagram-qr-hari_korra.png" alt="Instagram QR for @hari_korra_" className="w-16 h-16 rounded-lg border-2 border-pink-400 group-hover:scale-110 transition-transform" />
                <span className="mt-2 text-pink-400 text-xs font-semibold group-hover:underline">@HARI_KORRA_</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Aurora Coffee Co. All rights reserved. Powered by AI.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="text-gray-400 hover:text-pink-400 text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-purple-400 text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-blue-400 text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
