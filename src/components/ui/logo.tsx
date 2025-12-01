import React from "react";
import LogoImage from "../images/logonavbarrrr.png"; // ⬅️ Ruta correcta

interface LogoProps {
  variant?: "full" | "icon";
  className?: string;
}

export const Logo = ({ variant = "full", className = "" }: LogoProps) => {
  return (
    <img
      src={LogoImage}
      alt="Logo"
      className={`h-14 w-auto ${className}`} // ajusta el tamaño si quieres
    />
  );
};