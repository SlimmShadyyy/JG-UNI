import { Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">


        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-extrabold text-white mb-4 tracking-tight">
            JG <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">University</span>
          </h2>
          <p className="text-slate-400 max-w-md leading-relaxed mb-6">
            Excellence by choice. We aim to bring excellence in everything we do, providing students a real-life experience with an industry-relevant curriculum.
          </p>
        </div>


        <div>
          <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
          <ul className="space-y-3">
            <li><a href="#about" className="hover:text-red-400 transition-colors">About Us</a></li>
            <li><a href="#programs" className="hover:text-red-400 transition-colors">Programmes</a></li>
            <li><a href="#" className="hover:text-red-400 transition-colors">Admissions 2026</a></li>
            <li><a href="#testimonials" className="hover:text-red-400 transition-colors">Alumni Network</a></li>
          </ul>
        </div>


        <div>
          <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <MapPin size={20} className="text-red-500 shrink-0 mt-1" />
              <span className="text-sm">ASIA Campus, Drive In Rd, Thaltej, Ahmedabad-380054, Gujarat, India.</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-red-500 shrink-0" />
              <span className="text-sm">+91 7567 7567 58/59</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-red-500 shrink-0" />
              <span className="text-sm">connect@jguni.in</span>
            </li>
          </ul>
        </div>

      </div>


      <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-slate-800 text-sm text-center flex flex-col md:flex-row justify-between items-center gap-4">
        <p>&copy; {new Date().getFullYear()} JG University. All Rights Reserved.</p>
        <div className="space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
}