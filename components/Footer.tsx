'use client'

export default function Footer() {
  return (
    <footer className="relative py-16 px-6 bg-vault-dark border-t border-gold/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold text-gold mb-4">Accrue Flow</h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Private equity liquidity intelligence for ultra-high-net-worth investors.
              Never miss a capital call. Never leave yield on the table.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-gold transition-colors">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Features</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Pricing</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Security</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">API Docs</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-gold transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">
            © 2025 Accrue Flow. All rights reserved.
          </p>

          <div className="flex gap-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-gold transition-colors">Disclaimer</a>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="mt-8 pt-8 border-t border-gold/10">
          <p className="text-xs text-gray-500 text-center max-w-4xl mx-auto">
            Accrue Flow is not a registered investment advisor. All performance figures are based on aggregate founding member data and do not guarantee future results.
            The Zero-Default Guarantee covers system failures only, subject to terms and conditions. Consult your financial advisor before making investment decisions.
          </p>
        </div>
      </div>
    </footer>
  )
}
