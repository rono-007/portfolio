import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          
          <div className="md:col-span-4">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border border-white/10 bg-neutral-900">
                <img 
                  src="assets/1000601855%20%281%29.jpg" 
                  alt="Ranajoy Nag" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white mb-1">Ranajoy Nag</h3>
                <p className="text-gray-400 text-sm">AI Researcher & Tech Innovator</p>
              </div>
            </div>
            <a href="mailto:iemrono2022@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm">
              iemrono2022@gmail.com
            </a>
          </div>

          <div className="md:col-span-4">
            <div className="grid grid-cols-2 gap-8">
              <div>
                <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-opacity-50">Navigate</h4>
                <ul className="space-y-3">
                  {['About', 'Work', 'Education'].map((item) => (
                    <li key={item}>
                      <a href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors text-sm">
                        {item}
                      </a>
                    </li>
                  ))}
                  <li>
                    <a href="mailto:iemrono2022@gmail.com" className="text-gray-400 hover:text-white transition-colors text-sm">Contact me</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider text-opacity-50">Connect</h4>
            <ul className="space-y-3">
              {[
                { name: 'Instagram', url: 'https://instagram.com/monoc_/' },
                { name: 'LinkedIn', url: 'https://linkedin.com/in/ranajoy-nag' },
                { name: 'GitHub', url: 'https://github.com/rono-007' }
              ].map((link) => (
                <li key={link.name}>
                  <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors text-sm flex items-center gap-2 group">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full group-hover:bg-white transition-all"></span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
        <div className="mt-16 pt-8 border-t border-white/5 text-center text-xs text-gray-600 font-mono tracking-tight">
            © {new Date().getFullYear()} Ranajoy Nag. Crafted with precision for the future of AI.
        </div>
      </div>
    </footer>
  );
};