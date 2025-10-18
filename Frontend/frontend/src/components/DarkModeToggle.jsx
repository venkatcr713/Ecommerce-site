// import { useEffect, useState } from "react";

// export default function DarkModeToggle() {
//   const [dark, setDark] = useState(() => {
//     // Check saved theme or system preference
//     if (localStorage.getItem("theme") === "dark") return true;
//     if (localStorage.getItem("theme") === "light") return false;
//     return window.matchMedia("(prefers-color-scheme: dark)").matches;
//   });

//   useEffect(() => {
//     const root = window.document.documentElement;

//     if (dark) {
//       root.classList.add("dark");
//       localStorage.setItem("theme", "dark");
//     } else {
//       root.classList.remove("dark");
//       localStorage.setItem("theme", "light");
//     }
//   }, [dark]);

//   return (
//     <button
//       onClick={() => setDark(!dark)}
//       className="p-2 text-2xl rounded-md border border-gray-400 dark:border-gray-600 hover:scale-110 transition-transform"
//       aria-label="Toggle dark mode"
//     >
//       {dark ? "🌙" : "☀️"}
//     </button>
//   );
// }


import { useEffect, useState } from "react";

export default function DarkModeToggle() {
  const [dark, setDark] = useState(() => {
    if (localStorage.getItem("theme") === "dark") return true;
    if (localStorage.getItem("theme") === "light") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [dark]);

  return (
    <button
      onClick={() => setDark(!dark)}
      className="p-2 text-2xl rounded-md border border-gray-400 hover:scale-110 transition-transform dark:border-gray-600"
      aria-label="Toggle dark mode"
    >
      {dark ? "🌙" : "☀️"}
    </button>
  );
}
