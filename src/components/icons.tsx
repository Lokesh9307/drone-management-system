import type { SVGProps } from "react";

export const Icons = {
  logo: (props: SVGProps<SVGSVGElement>) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 12m-2 0a2 2 0 1 0 4 0 2 2 0 1 0-4 0" />
      <path d="M12 12L6 6" />
      <path d="M12 12l6 6" />
      <path d="M12 12l-6 6" />
      <path d="M12 12l6-6" />
      <path d="M5.5 5.5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0" />
      <path d="M18.5 18.5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0" />
      <path d="M5.5 18.5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0" />
      <path d="M18.5 5.5m-1 0a1 1 0 1 0 2 0 1 1 0 1 0-2 0" />
    </svg>
  ),
};
