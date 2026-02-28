/* eslint-disable max-len */
import React from 'react';

export const SVGIconProfile = (props?: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <circle cx="12" cy="8" r="4" stroke="#3d3d3d" strokeWidth="1.5" />
      <path
        d="M6 20C6 16.6863 8.68629 14 12 14C15.3137 14 18 16.6863 18 20"
        stroke="#3d3d3d"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
};
