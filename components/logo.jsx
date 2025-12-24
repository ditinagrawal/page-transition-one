import { forwardRef } from "react";

const Logo = forwardRef((props, ref) => {
  return (
    <svg ref={ref} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="4"
        y="4"
        width="16"
        height="16"
        fill="none"
        stroke="#323232"
        strokeWidth="2"
        rx="0"
        ry="0"
      />
    </svg>
  );
});

export default Logo;