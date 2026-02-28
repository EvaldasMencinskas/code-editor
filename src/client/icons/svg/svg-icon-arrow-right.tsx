/* eslint-disable max-len */
import React from 'react';

export const SVGIconArrowRight = (props?: React.SVGProps<SVGSVGElement>) => {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <line
        x1="5"
        y1="12"
        x2="18"
        y2="12"
        stroke="#3d3d3d"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <polyline
        points="14,8 18,12 14,16"
        fill="none"
        stroke="#3d3d3d"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
