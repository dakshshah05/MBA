export default function Footer() {
    return (
        <footer className="bg-midnight-950 py-12 border-t border-white/5 text-slate-400 text-sm">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                <div>
                    <span className="font-serif text-lg font-bold text-white tracking-tight">
                        GLOBAL <span className="text-gold-500">MBA</span>
                    </span>
                    <p className="mt-2 text-xs">Defining the future of business leadership.</p>
                </div>
                
                <div className="flex gap-8">
                    <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-gold-400 transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-gold-400 transition-colors">Contact</a>
                </div>

                <div className="text-xs text-slate-500">
                    &copy; {new Date().getFullYear()} Global MBA. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
