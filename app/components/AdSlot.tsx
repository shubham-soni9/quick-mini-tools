import React from 'react';

interface AdSlotProps {
  id: string;
  width?: number;
  height?: number;
  className?: string;
  sticky?: boolean;
  position?: 'left' | 'right';
}

const AdSlot = ({
  id,
  width = 160,
  height = 600,
  className = '',
  sticky = true,
  position,
}: AdSlotProps) => {
  // Combine base classes with any additional classes passed
  const baseClasses = `bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 ${
    position ? `border-${position === 'left' ? 'r' : 'l'}` : ''
  }`;
  
  const finalClasses = `${baseClasses} ${className}`.trim();

  return (
    <div 
      className={`hidden lg:block w-[${width}px] ${finalClasses}`}
      style={{ width: `${width}px` }}
    >
      <div className={`${sticky ? 'sticky top-0' : ''} flex items-center justify-center`}>
        {/* Actual ad container */}
        <div 
          id={id}
          className="bg-transparent"
          style={{ width: `${width}px`, height: `${height}px` }}
          aria-label="Advertisement"
        ></div>
      </div>
    </div>
  );
};

export default AdSlot;