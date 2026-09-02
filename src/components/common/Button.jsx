
import { ArrowUpRight } from "lucide-react";

const Button = ({
  text = "Button",
  path = "#",
  variant = "black",
  icon = <ArrowUpRight size={15} />,
  iconPosition = "right",
  className = "",
}) => {
  const variants = {
    black: `
      bg-black
      text-white
      hover:bg-gray-800
      dark:bg-white
      dark:text-black
      dark:hover:bg-gray-200
    `,

    white: `
      bg-white
      text-black
      border
      border-gray-200
      hover:bg-gray-50
      dark:bg-gray-900
      dark:text-white
      dark:border-gray-800
      dark:hover:bg-gray-800
    `,

    outline: `
      bg-transparent
      text-black
      border
      border-gray-300
      hover:bg-black
      hover:text-white
      hover:border-black
      dark:text-white
      dark:border-gray-700
      dark:hover:bg-white
      dark:hover:text-black
      dark:hover:border-white
    `,
  };

  return (
    <a
      href={path}
      className={`
        group
        inline-flex
        items-center
        justify-center
        gap-3
        rounded-full
        px-5
        py-3
        text-sm
        font-semibold
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-0.5

        ${variants[variant] || variants.black}

        ${className}
      `}
    >
      {/* Left Icon */}
      {icon && iconPosition === "left" && (
        <span className="transition-transform duration-300 group-hover:-translate-x-0.5">
          {icon}
        </span>
      )}

      {/* Text */}
      <span>{text}</span>

      {/* Right Icon */}
      {icon && iconPosition === "right" && (
        <span
          className="
            flex
            h-7
            w-7
            items-center
            justify-center
            rounded-full
            bg-white
            text-black
            transition-transform
            duration-300
            group-hover:rotate-45

            dark:bg-black
            dark:text-white
          "
        >
          {icon}
        </span>
      )}
    </a>
  );
};

export default Button;