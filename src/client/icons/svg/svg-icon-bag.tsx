/* eslint-disable max-len */
import React from 'react';

export const SVGIconBag = (props?: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <path
        d="M8 6V5C8 3.34315 9.34315 2 11 2H13C14.6569 2 16 3.34315 16 5V6"
        stroke="#3d3d3d"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <rect
        x="3"
        y="6"
        width="18"
        height="15"
        rx="2"
        stroke="#3d3d3d"
        strokeWidth="1.5"
      />
    </svg>
  );
};
