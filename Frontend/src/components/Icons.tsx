interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
  brand?: boolean;
}

export function Github({ size = 24, brand, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={brand ? "#181717" : "currentColor"}
      {...props}
    >
      <path d="M12 1.27a11 11 0 00-3.48 21.46c.55.09.73-.24.73-.53v-1.84c-3.03.66-3.67-1.46-3.67-1.46-.5-1.26-1.21-1.6-1.21-1.6-1-.7.08-1.36.08-1.36 1.1.07 1.68 1.13 1.68 1.13.98 1.68 2.58 1.19 3.21.9.1-.71.38-1.19.7-1.46-2.42-.27-4.96-1.21-4.96-5.38 0-1.19.43-2.16 1.13-2.92-.1-.28-.49-1.39.1-2.88 0 0 .91-.29 3 1.12A10.43 10.43 0 0112 5.5c.95 0 1.88.13 2.72.37 2.09-1.41 3-1.12 3-1.12.6 1.49.21 2.6.1 2.88.7.76 1.13 1.73 1.13 2.92 0 4.18-2.55 5.1-4.97 5.37.39.33.73.99.73 2v2.96c0 .3.18.63.74.52A11 11 0 0012 1.27"/>
    </svg>
  );
}

export function Linkedin({ size = 24, brand, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={brand ? "#0077b5" : "currentColor"}
      {...props}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a2.7 2.7 0 0 0-2.7-2.7c-1.2 0-2 .7-2.3 1.3V10H11v8.5h2.5v-4.5c0-.6.5-1.1 1.1-1.1.6 0 1.1.5 1.1 1.1v4.5h2.5M7 10h2.5v8.5H7V10m1.2-4c.9 0 1.5.7 1.5 1.5s-.7 1.5-1.5 1.5-1.5-.7-1.5-1.5.7-1.5 1.5-1.5"/>
    </svg>
  );
}

export function Email({ size = 24, brand, ...props }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={brand ? "#ea4335" : "currentColor"}
      {...props}
    >
      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
    </svg>
  );
}

