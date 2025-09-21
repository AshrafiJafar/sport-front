"use client"
import{ BsArrowLeftShort, BsChevronDown, BsFillImageFill, BsPerson, BsReverseLayoutSidebarReverse, BsSearch } from 'react-icons/bs';
import{ AiFillEnvironment, AiFillSetting, AiOutlineBarChart, AiOutlineFileText, AiOutlineLogout } from 'react-icons/ai';
import {  useState } from 'react';
import { RiDashboard2Fill } from 'react-icons/ri';
export default function Home() {

const [isOpen, setIsOpen] = useState(true);
const [isSubMenuOpen, setIsSubMenuOpen] = useState(false);

const Menues = [
  {title: "Dashboard"},
  {title: "Pages" , icon: <AiOutlineFileText /> },
  {title: "Media", icon: <BsFillImageFill />, spacing: true },
  {
    title: "Projects",
    icon: <BsReverseLayoutSidebarReverse />,
    SubMenu: true,
    SubMenuItems:[{title:"Submenu1"}, {title:"Submenu2"}, {title:"Submenu3"}],
   },
   {title: "Analytics", icon: <AiOutlineBarChart /> },
   {title: "Files", icon: <AiOutlineFileText /> },
   {title: "Profile", icon: <BsPerson />, spacing: true },
   {title: "Setting", icon: <AiFillSetting />},
   {title: "Logout", icon: <AiOutlineLogout />},
];

  return (
   <div className="flex">
    <div
     className={`bg-dark-purple h-screen p-5 pt-8 ${isOpen ? "w-72" : "w-20"} duration-300 relative`}
     >
      <BsArrowLeftShort className={`bg-white text-dark-purple text-3xl rounded-full absolute -right-3 top-9 border hover:cursor-pointer border-dark-purple cursor-pointer ${!isOpen && "rotate-180" } hover:bg-white hover:text-dark-purple`} onClick={() => setIsOpen(!isOpen)}/>
        <div className="inline-flex">
          <AiFillEnvironment className={`bg-amber-300 text-4xl rounded cursor-pointer block float-left mr-2 duration-500 ${!isOpen && "rotate-[360deg]"}`}></AiFillEnvironment>
          <h1 className={`text-white origin-left font-medium text-2xl duration-300 ${!isOpen && "scale-0"} pointer-events-none`}> Sport App</h1>
        </div>

        <div
         className={`flex items-center rounded-md bg-light-white mt-6 ${!isOpen ? "px-2.5" : "px-4"} py-2 `}
         >
          <BsSearch className={`text-white text-lg block float-left cursor-pointer ${isOpen && "mr-2"}`}/>
          <input type="search" placeholder="Search" className={`text-base bg-transparent w-full text-white focus:outline-none ${!isOpen && "hidden"}`}/>
        </div>

        <ul className='pt-2'>
      {Menues.map((menu, index) => (
        <> 
        <li key={index} className={`text-gray-300 text-sm flex items-center gap-x-4 cursor-pointer p-2 hover:bg-light-white rounded-md ${menu.spacing ? "mt-9" : "mt-2"}`}>
          <span className='text-2xl block float-left'>
            {menu.icon ? menu.icon : <RiDashboard2Fill />}
          </span>
          <span className={`text-base font-medium flex-1 duration-200 ${!isOpen && "hidden"}` }>
            {menu.title}
          </span>
          {menu.SubMenu && isOpen && (
            <BsChevronDown className={`duration-200 ${isSubMenuOpen && "rotate-180" }`} onClick={() =>{setIsSubMenuOpen(!isSubMenuOpen)}}/>
          )}
        </li>
        {menu.SubMenu && isSubMenuOpen && isOpen &&(
          <ul>
            {menu.SubMenuItems.map((SubMenuItem, index) => (
              <li key={index} className={`text-gray-300 text-sm flex items-center gap-x-4 cursor-pointer p-2 px-5 hover:bg-light-white rounded-md`}>
                {SubMenuItem.title}
              </li>
            ))}
          </ul>
        )}
        </>
      ))}
    </ul>

    </div>
    
    <div className="p-7"><h1 className="text-2xl font-semibold">Home Page</h1></div>
   </div>
  );
}
