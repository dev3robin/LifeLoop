'use client'
import React, { useEffect, useRef, useState } from "react"
import { useTranslations } from 'next-intl'
import { useRouter } from 'next/navigation'
import Link from 'next/link';
import {MenuIcon,LanguageIcon,MoreVertIcon,SearchIcon,
  KeyboardArrowDownIcon,AccountCircleIcon,Close} from "./muiIcons/muiIcons"
import { sections } from "./sectionData";
import { useOutsideClick } from '@/hooks/outsideclickHooks';
import gsap from 'gsap';

const Nav = () => {
  const [locale,setLocale]=useState<string>('')
  const [isLogged, setisLogged] = useState(false)
  const [moreOpt, setmoreOpt] = useState(false)
  const router=useRouter();

  const t=useTranslations("NavTitle")

  const [sideBar,setSideBar]=useState<boolean>(false)
  const [isDark, setIsDark] = useState<boolean>(false)
  const [open, setOpen] = useState<string | null>(null);

  const [langOpt, setlangOpt] = useState<boolean> (false)

  const asideRef = useRef<HTMLBaseElement>(null);
  useOutsideClick( asideRef ,()=>setSideBar(false))

  const divRef = useRef<HTMLDivElement | null >(null);
  useOutsideClick( divRef ,()=>setmoreOpt(false))

  
  const changeLocale=(newLocale:string)=>{
    document.cookie =`MYNEXTAPP_LOCALE=${newLocale}`;
    setLocale(newLocale)
    setlangOpt(false)
    router.refresh();
  }
  
  const toggle = (id: string) => {
    setOpen(prev => (prev === id ? null : id));
  };
  useEffect(()=>{    
    const themeMode=localStorage.getItem("theme");
    if(themeMode ==="light"){
      setIsDark(false)
    }else{
      setIsDark(true)
    }
  },[])
  const ToggleTheme=()=>{
    const root=document.documentElement
    const currentTheme=root.getAttribute('data-theme')
    const mode=currentTheme === 'dark'?'light':"dark"
    root.setAttribute('data-theme',mode)
    localStorage.setItem('theme',mode)
    if(mode ==="light"){
      setIsDark(false)
    }else{
      setIsDark(true)
    }
  }
  useEffect(() => {
    if (asideRef.current) {
      if (sideBar) {
        gsap.fromTo(
          asideRef.current,
          { xPercent: -100,
            opacity:1
           },
          { xPercent: 0, duration: 0.5, ease: "power3.out" }
        );
      } else {
        gsap.to(
          asideRef.current,
          { xPercent: 0 ,
            opacity:0,
            duration: 1, 
            ease: "power0.out" }
        );
      }
    }
  }, [sideBar]);

  const toggleSidebar=()=>{
    setSideBar(!sideBar)
  }
  return (
    <div className='bg-[var(--NavColor)] fixed w-full top-0 z-50  flex items-center justify-between shadow-sm text-[var(--tColor)] p-4'>
      <menu className='relative'>
        <div onClick={toggleSidebar}><MenuIcon/></div>
        <aside 
          ref={asideRef} 
          className={`opacity-0 transform transition-transform ${sideBar ? '-left-[15px]' : 'opacity-0 -left-[315px]'} transition-all  absolute top-11 h-screen bg-[var(--NavColor)] p-4 w-[300px]`}>
          <div className="flex items-center justify-between mb-5">
            <p>Category</p>
            <button onClick={toggleSidebar}><Close /></button>
          </div>
          <div>
            {sections.map((section)=>{
              return(
                <section className="cursor-default  mb-4"key={section.id}>
                  <h2 className="flex items-center gap-1"
                    onClick={() => toggle(section.id)}>
                    {section.icon} {section.title}</h2>
                  {open === section.id &&
                    <ul className=" flex flex-col ml-5 mt-2 text-xs text-nowrap gap-1 ">
                      {section.items.map((item)=>{
                        return(
                          <Link href={item.href}>
                            <li onClick={()=>setSideBar(false)} className="flex items-center  gap-1 p-1 rounded-sm hover:bg-[var(--liHovColor)]">
                              {item.icon} {item.text}
                            </li>
                          </Link>
                        )
                      })}
                    </ul>
                  }
                </section>
              )
            })}
          </div>
        </aside>
      </menu>
      <div>
        <Link href={'/home'}>
          <h1 id='rgbText'>
            {t("title")}
          </h1>
        </Link>
      </div>
      <div className='flex gap-1 items-center justify-end'>
        <div className='relative'>
          <input type="text"
          className='h-8 w-8  border-1 rounded-full
          focus-within:w-auto transition-all px-2'
          />
          <span className='absolute right-[3px] top-1 -z-2'><SearchIcon /></span>
        </div>
        <div className='flex gap-1' ref={divRef}>
          {isLogged?
            <div className='flex items-center'>
              <button><AccountCircleIcon sx={{fontSize:"38px"}}/></button>
              <div className='relative'>
                <button onClick={()=>setmoreOpt(!moreOpt)}><KeyboardArrowDownIcon /></button>
                {moreOpt &&
                <div className='absolute transition-all shadow-2xl -right-4 w-[200px] top-11 bg-[var(--NavColor)] rounded-md flex flex-col gap-1 p-3'>
                  <p>email@gmail.com</p>
                  <button  className=' bg-[#363C3D] text-xs p-1 rounded-sm' >Switch accounts</button>
                  <div className='flex items-center justify-between hover:bg-amber-200 hover:text-black p-1 rounded-sm'>
                    <p>Language</p>
                    <div className='relative'>
                      <button onClick={()=>setlangOpt(!langOpt)}><LanguageIcon /></button>
                      <div className={`absolute z-100 ${langOpt ? "flex" : "hidden"} bg-[var(--NavColor)] flex-col gap-1`}>
                        <button onClick={()=>changeLocale("en")} className={`border p-1 font-bold rounded-md text-sm ${locale === "en" && "bg-white text-black"}`}>en</button>
                        <button onClick={()=>changeLocale("bn")}className={`border p-1 font-bold rounded-md text-sm ${locale === "bn" && "bg-white text-black"}`}>bn</button>
                        <button onClick={()=>changeLocale("fr")} className={`border p-1 font-bold rounded-md text-sm ${locale === "fr" && "bg-white text-black"}`}>fr</button>
                      </div>
                    </div>
                  </div>
                  <div className='flex items-center justify-between hover:bg-amber-200 hover:text-black p-1 rounded-sm'>
                    <p>Mode</p>
                    <div className="switch-div z-10">
                      <label className="switch" >
                        <input type="checkbox" 
                          checked={isDark} 
                          onChange={ToggleTheme}/>
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                  <div className='flex items-center justify-between'>
                    <button>Settings</button>
                    <span>Gear icon</span>
                  </div>
                  <button  className='hover:bg-red-300 bg-[#363C3D] hover:text-black p-1 rounded-sm' >Log Out</button>
                </div>
              }
              </div>
            </div>
            :
            <div className='relative'>
              <button onClick={()=>setmoreOpt(!moreOpt)}><MoreVertIcon /></button>
              {moreOpt &&
                <div className='absolute transition-all shadow-2xl -right-4 w-[200px] top-11 bg-[var(--NavColor)] rounded-md flex flex-col gap-1 p-3'>
                  <Link className='hover:bg-amber-200 hover:text-black p-1 rounded-sm' href={'/signup'}>Sign Up</Link>
                  <Link  className='hover:bg-amber-200 hover:text-black p-1 rounded-sm' href={'/login'}>Log In</Link>
                  <div role='button' onClick={()=>setlangOpt(!langOpt)} className='flex items-center justify-between hover:bg-amber-200 hover:text-black p-1 rounded-sm'>
                    <p>Language</p>
                    <div className='relative z-10 '>
                      <button ><LanguageIcon /></button>
                      <div className={`absolute p-2 right-0 w-[5rem] rounded-xl ${langOpt ? "flex" : "hidden"} bg-[var(--NavColor)] flex-col gap-1`}>
                        <button onClick={()=>changeLocale("en")} className={`border p-1 font-bold rounded-md text-sm ${locale === "en" && "bg-white text-black"}`}>en</button>
                        <button onClick={()=>changeLocale("bn")}className={`border p-1 font-bold rounded-md text-sm ${locale === "bn" && "bg-white text-black"}`}>bn</button>
                        <button onClick={()=>changeLocale("fr")} className={`border p-1 font-bold rounded-md text-sm ${locale === "fr" && "bg-white text-black"}`}>fr</button>
                      </div>
                    </div>
                  </div>
                  <div className='flex items-center justify-between hover:bg-amber-200 hover:text-black p-1 rounded-sm'>
                    <p>Mode</p>
                    <div className="switch-div">
                      <label className="switch" >
                        <input type="checkbox" 
                          checked={isDark} 
                          onChange={ToggleTheme}/>
                        <span className="slider"></span>
                      </label>
                    </div>
                  </div>
                </div>
              }
            </div>
          }
        </div>
      </div>
    </div>
  )
}

export default Nav