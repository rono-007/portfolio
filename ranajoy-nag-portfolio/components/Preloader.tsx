import React from 'react';
import { EncryptedText } from './ui/encrypted-text';

export const Preloader: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-6">
      <div className="text-center">
        <EncryptedText
          text="Welcome to my Portfolio"
          className="text-xl md:text-3xl font-mono tracking-tighter uppercase"
          encryptedClassName="text-indigo-900/40"
          revealedClassName="text-white"
          revealDelayMs={50}
        />
        <div className="mt-6 flex justify-center">
            <div className="w-64 h-[1px] bg-white/10 relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-500/50 animate-[marquee_2s_linear_infinite]" />
            </div>
        </div>
      </div>
    </div>
  );
};