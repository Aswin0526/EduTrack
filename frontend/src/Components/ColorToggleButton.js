import * as React from "react";

export default function ColorToggleButton({ children }) {
  return (
    <div className="flex items-center rounded-2xl hover:cursor-pointer">
      {children}
    </div>
  );
}
