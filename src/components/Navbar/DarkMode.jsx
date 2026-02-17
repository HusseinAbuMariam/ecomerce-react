import React from 'react'
import lightButton from '/src/assets/lightButton.png'
 import darkButton from '/src/assets/darkButton.png'
const DarkMode = () => {
    const [mode, setMode] = React.useState(
        localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
    );
    const element = document.documentElement; // html element
    React.useEffect(() => {
        if (mode === "dark") {
            element.classList.add("dark");
            localStorage.setItem("theme", "dark");
        } else {
            element.classList.remove("dark");
            localStorage.setItem("theme", "light");
        }}, [mode, element]);
  return (
    <div className='relative'>
        {/* Dark Mode switch placeholder */}
        <img src={lightButton} onClick={() => setMode("light")} alt="lightButton" className={'w-12  cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300  absolute right-0 z-10 hover:scale-110 ' + (mode === "dark" ? "opacity-0" : "opacity-100")   } />
        <img src={darkButton} onClick={() => setMode("dark")} alt="darkButton" className={'w-12  cursor-pointer drop-shadow-[1px_1px_1px_rgba(0,0,0,0.1)] transition-all duration-300 hover:scale-110 ' + (mode === "light" ? "opacity-0" : "opacity-100")   } />
    </div>
  )}


export default DarkMode