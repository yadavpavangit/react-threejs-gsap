import React from "react";

function Footer() {
  return (
    <footer className="relative max-w-full z-40 px-5 sm:px-10 sm:px-25 sm:flex sm:justify-between sm:items-center my-10 py-6 bg-gray-800">
      <div className="w-full flex items-center gap-5 text-sm">
        <strong>I'd love to hear from you</strong>
        <span className="w-10 h-px bg-red-600"></span>
        <b>yadavp07.07@gmail.com</b>
      </div>
      <div className="text-sm  w-full  text-center md:text-right">
        <p>© 2026 All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
