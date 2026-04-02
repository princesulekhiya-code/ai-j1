import Link from "next/link";
import { Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black border-t border-zinc-800 py-12 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="text-xl font-semibold text-white mb-4">JOBRA</div>
            <p className="text-sm text-zinc-400 mb-4">
              Advancing career insights through cutting-edge AI technology. Empowering professionals to excel in their career journeys.
            </p>
            <div className="flex gap-3">
              <Link href="#" className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <Twitter className="w-4 h-4 text-zinc-400" />
              </Link>
              <Link href="#" className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <Linkedin className="w-4 h-4 text-zinc-400" />
              </Link>
              <Link href="#" className="w-8 h-8 bg-zinc-900 rounded-full flex items-center justify-center hover:bg-zinc-800 transition-colors">
                <Instagram className="w-4 h-4 text-zinc-400" />
              </Link>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Navigation</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-zinc-400 hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">About us</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Product</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">Resources</h3>
            <ul className="space-y-2">
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Resources</Link></li>
              <li><Link href="#" className="text-sm text-zinc-400 hover:text-white transition-colors">Blog</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-zinc-500">
            © 2025 CAREER CHOICE JOBRA CHOICE LLC. • BUILT BY MARFLUX
          </p>
          <div className="flex gap-6 text-xs text-zinc-500">
            <Link href="#" className="hover:text-zinc-400 transition-colors">TERMS OF SERVICES</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors">FAIR DEVELOPMENT PRACTICES</Link>
            <Link href="#" className="hover:text-zinc-400 transition-colors">JOIN OUR COMMUNITY</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
