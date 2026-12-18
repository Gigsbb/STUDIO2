import React from 'react';

interface PageShellProps {
  children: React.ReactNode;
}

/**
 * Exact studiopat.pl outer frame:
 * Pure black (#000000) viewport background with a centered 1440px max-width page canvas
 * so colored bands (#EEEEEE, #242424, #FFFFFF) never stretch wider than 1440px on large monitors.
 */
export const PageShell: React.FC<PageShellProps> = ({ children }) => {
  return (
    <div className="min-h-screen w-full bg-black text-white">
      <div className="mx-auto w-full max-w-[1440px] bg-black overflow-x-clip">
        {children}
      </div>
    </div>
  );
};
