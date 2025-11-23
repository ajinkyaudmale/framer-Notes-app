import React from "react";

function background() {
  
  return (
    <>
      <div className="flex justify-between items-center w-full px-6 py-4">
        <h1 className="doto-font font-extrabold text-white text-[6vw] sm:text-[3vw]">
          Your Notes App
        </h1>
      </div>

      <h1
        className="sixtyfour-font hide-caret  absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12vw] tracking-tighter"
      >
        Notes
      </h1>
    </>
  );
}

export default background;
