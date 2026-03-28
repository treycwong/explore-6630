interface TreeIconProps {
  className?: string;
}

export function TreeIcon({ className = "w-6 h-6" }: TreeIconProps) {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5" 
      className={className}
    >
      <path d="M12 3L4 15h4v6h8v-6h4L12 3z" />
    </svg>
  );
}

export default TreeIcon;
