import React from 'react';

function Footer() {
  return (
    <footer className='py-14'>
      <div className='footer-content mx-auto flex max-w-7xl flex-col items-center justify-center gap-4 border-t border-white/10 pt-8 text-center text-slate-400'>
        <p>Designed and developed by Peter Oyishoma</p>
        <p>© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;

