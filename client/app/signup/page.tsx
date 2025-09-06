'use client'

import { useEffect, useRef, useState } from "react";
import { Roboto_Mono } from 'next/font/google'
import { gsap } from "gsap";

import {GoogleIcon,AppleIcon,
ArrowRightAltIcon,
VisibilityIcon,
VisibilityOffIcon,
FacebookIcon,
LinkedInIcon,
TwitterIcon} from "../../components/muiIcons/muiIcons"
import {FormData} from "../util/typeCheck"

const roboto = Roboto_Mono({
  weight: '400',
  subsets: ['latin'],
})

export default function SignInCard() {

  const [isVisible, setisVisible] = useState<boolean>(false)
  const containerRef1 = useRef<HTMLDivElement | null>(null);
  const containerRef2 = useRef<HTMLDivElement | null>(null);
  const signInRef = useRef<HTMLDivElement | null>(null);
  const signUpRef = useRef<HTMLDivElement | null>(null);
  const helloRef = useRef<HTMLDivElement | null>(null);
  const welcomeRef = useRef<HTMLDivElement | null>(null);
  const mobileSignInRef = useRef<HTMLDivElement | null>(null);
  const mobileSignUpRef = useRef<HTMLDivElement | null>(null);
  const [sign_up_in, setSign_up_in] = useState<boolean | null>(null);
  

  const [formData, setFormData] = useState<FormData>({
    username: "",
    email: "",
    password: ""
  });
 const handleInput = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  useEffect(()=>{
    if (window.innerWidth >= 640) {
      if (containerRef1.current) {
          gsap.fromTo(containerRef1.current,
            { opacity: 0, y: -100 },
            { opacity: 1, y: 0, duration: 1 }
          );
        }
    }else{
      if (containerRef2.current) {
        gsap.fromTo(containerRef2.current,
          { opacity: 0, x: -100 },
          { opacity: 1, x: 0, duration: 1 }
        );
      }
    }
  },[])
  useEffect(() => {
    if (sign_up_in === null) return;
    if (window.innerWidth >= 640) {
      Animations(sign_up_in);
    } else {
      mobileAnimations(sign_up_in);
    }
  }, [sign_up_in]);

  function Animations(sign_up_in: boolean | null){
    if (sign_up_in) {
      if (helloRef.current) {
        gsap.to(helloRef.current, {
          xPercent: -100,
          duration: 1,
          ease: "power2.inOut"
        });
      }
      if (welcomeRef.current) {
        gsap.to(welcomeRef.current, {
          xPercent: -100,
          zIndex:20,
          duration: 1,
          ease: "power2.inOut"
        });
      }
      if (signInRef.current) {
        gsap.to(signInRef.current, {
          xPercent: 100,
          
          duration: 1,
          ease: "power2.inOut"
        });
      }
      if (signUpRef.current) {
        gsap.to(signUpRef.current, {
          xPercent: 100,
           zIndex:20,
          duration: 1,
          ease: "power2.inOut"
        });
      }
    }
    else if(!sign_up_in) {
      if (helloRef.current) {
        gsap.to(helloRef.current, {
          xPercent: 0,
          duration: 1,
          ease: "power2.inOut"
        });
      }
      if (welcomeRef.current) {
        gsap.to(welcomeRef.current, {
          xPercent: 0,
          zIndex:0,
          duration: 1,
          ease: "power2.inOut"
        });
      }
      if (signInRef.current) {
        gsap.to(signInRef.current, {
          xPercent: 0,
          duration: 1,
          ease: "power2.inOut"
        });
      }
      if (signUpRef.current) {
        gsap.to(signUpRef.current, {
          xPercent: 0,
          zIndex:0,
          duration: 1,
          ease: "power2.inOut"
        });
      }
    }
    else{
      return
    }
  }

  function mobileAnimations(sign_up_in: boolean | null){
    if (sign_up_in) {
      if (mobileSignInRef.current) {
        gsap.to(mobileSignInRef.current, {
          rotationY: 180,
          zIndex:0,
          opacity:0,
          duration: 2,
          ease: "power2.inOut"
        });
      }
      if (mobileSignUpRef.current) {
        gsap.fromTo(mobileSignUpRef.current, {
           rotationY: 180,
           zIndex:0,
           opacity:0,
          duration: 2,
          ease: "power2.inOut"
        },{
          rotationY: 0,
          zIndex:20,
           opacity:1,
          duration: 2,
          ease: "power2.inOut"
        });
      }
    }
    else if(!sign_up_in) {
      if (mobileSignUpRef.current) {
        gsap.to(mobileSignUpRef.current, {
          rotateY: 180,
          zIndex:0,
          opacity:0,
          duration: 2,
          ease: "power2.inOut"
        });
      }
      if (mobileSignInRef.current) {
        gsap.to(mobileSignInRef.current, {
          rotateY: 0,
          zIndex:20,
          opacity:1,
          duration: 2,
          ease: "power2.inOut"
        });
      }
    }
    else{
      return
    }
  }
 return (
      <>
        <div ref={containerRef1}className="relative hidden sm:flex mx-auto rounded-2xl shadow-[0_5px_15px_rgba(0,0,0,0.35)] w-[768px] min-h-[480px] overflow-hidden">
          <div ref={signInRef} className=" absolute w-full  sm:w-1/2 bg-white F:bg-red-500 px-8 py-5 z-10">
            <form action="#" className="min-h-[480px] flex flex-col items-center justify-center">
              <h1 className="text-2xl font-bold mb-4">Sign In</h1>
              <div className="flex gap-2 p-2 mb-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><FacebookIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><LinkedInIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><TwitterIcon /></div>
              </div>
              <span className="text-sm mb-2">or use your account</span>
              <input 
                type="email" 
                name="email"
                value={formData.email}
                placeholder="Email" 
                onChange={handleInput}
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none" />
              <div className="relative flex items-center w-full">
                <input 
                  type={isVisible?"text":"password"} 
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInput} 
                  className="w-full bg-[#eee] 
                  rounded-lg text-sm px-4 py-2 my-2 outline-none"
                />
                <span onClick={()=>{setisVisible(prev=>!prev)}} className="absolute right-0 mr-2">{isVisible?<VisibilityIcon  sx={{ color: "grey" }}/>:<VisibilityOffIcon  sx={{ color: "grey" }}/>}</span>
              </div>              
              <p className="p-4 text-sm font-sans">Forgot your password?</p>
              <button className="mt-3 bg-[#400889] text-white text-sm font-semibold tracking-wide uppercase px-11 py-2.5 rounded-lg border border-white cursor-pointer">Sign In</button>
            </form>
          </div>
          <div ref={signUpRef}  className="absolute w-full  sm:w-1/2 bg-white px-8 py-5 ">
            <form action="#" className="min-h-[480px] flex flex-col items-center justify-center">
              <h1 className="text-2xl font-bold mb-4">Create Account</h1>
              <div className="flex gap-2 p-2 mb-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><FacebookIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><LinkedInIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><TwitterIcon /></div>
              </div>
              <span className="text-sm mb-2">or use your email for registration</span>
              <input type="text" 
                placeholder="Name" 
                name="username"
                value={formData.username}
                onChange={handleInput}
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none"/>
              <input type="email" 
                placeholder="Email" 
                name="email"
                value={formData.email}
                onChange={handleInput}
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none"/>
              <div className="relative flex items-center w-full">
                <input 
                  type={isVisible?"text":"password"} 
                  name="password"
                  placeholder="Password"
                  value={formData.password}
                  onChange={handleInput} 
                  className="w-full bg-[#eee] 
                  rounded-lg text-sm px-4 py-2 my-2 outline-none"
                />
                <span onClick={()=>{setisVisible(prev=>!prev)}} className="absolute right-0 mr-2">{isVisible?<VisibilityIcon  sx={{ color: "grey" }}/>:<VisibilityOffIcon  sx={{ color: "grey" }}/>}</span>
              </div>                
              <button className="mt-3 bg-[#400889] text-white text-sm font-semibold tracking-wide uppercase px-11 py-2.5 rounded-lg border border-white cursor-pointer">Sign Up</button>
            </form>
          </div>
          <div className="absolute right-0 top-0 w-full  sm:w-1/2 bg-[#e2bb88] text-white ">
            <div ref={helloRef}  className="absolute min-h-[480px] flex flex-col 
            items-center justify-center px-8 py-5 text-center text-white 
            bg-gradient-to-r from-[#5548B2] via-[#5336AC] to-[#512DA7] z-10">
              <h1 className="text-2xl font-bold">Hello, Friend!</h1>
              <p className="text-sm mt-3">Enter your personal details and start journey with us</p>
              <button className="mt-6 bg-transparent text-white text-sm font-semibold tracking-wide
                uppercase px-11 py-2.5 rounded-lg border border-white 
                cursor-pointer"  onClick={()=>setSign_up_in(prev => !prev)}>Sign Up</button>
            </div>
            <div ref={welcomeRef}  className=" absolute min-h-[480px] flex flex-col items-center 
            justify-center px-8 py-5 text-center text-white 
            bg-gradient-to-r from-[#5548B2] via-[#5336AC] to-[#512DA7]">
              <h1 className="text-2xl font-bold">Welcome Back!</h1>
              <p className="text-sm mt-3">To keep connected with us please login with your personal info</p>
              <button className="mt-6 bg-transparent text-white text-sm font-semibold 
              tracking-wide uppercase px-11 py-2.5 rounded-lg border border-white 
              cursor-pointer" onClick={()=>setSign_up_in(prev => !prev)}>Sign In</button>
            </div>
          </div>
        </div>
        <div ref={containerRef2} className="relative sm:hidden min-w-[320px] max-w-[480px] mx-auto w-[95%] rounded-2xl shadow-[0_5px_15px_rgba(0,0,0,0.35)] min-h-[480px] overflow-hidden">
          <div ref={mobileSignInRef} className=" absolute w-full  sm:w-1/2 bg-white F:bg-red-500 px-8 z-10">
            <form action="#" className="min-h-[480px] flex flex-col mt-10 items-center justify-center">
              <h1 className="text-2xl font-bold mb-4">Sign In</h1>
              <div className="flex gap-2 p-2 mb-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><FacebookIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><LinkedInIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><TwitterIcon /></div>
              </div>
              <span className="text-sm mb-2">or use your account</span>
              <input type="text" 
                placeholder="Name" 
                name="username"
                value={formData.username}
                onChange={handleInput}
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none"
              />
              <input type="email" 
                placeholder="Email" 
                name="email"
                value={formData.email}
                onChange={handleInput}
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none"
              />             
              <p className="p-4 text-sm font-sans">Forgot your password?</p>
              <button type="button" className="mt-3 bg-[#400889] text-white text-sm font-semibold tracking-wide uppercase px-11 py-2.5 rounded-lg border border-white cursor-pointer">Sign In</button>
              <button type="button" onClick={()=>setSign_up_in(prev => !prev)} className=" px-5 py-2 rounded-md mt-4 mb-10  flex gap-2 hover:bg-[#EEEEEE]"><span>Don't have a account?</span><ArrowRightAltIcon /></button>
            </form>
          </div>
          <div ref={mobileSignUpRef} className="absolute w-full opacity-0  sm:w-1/2 bg-white px-8 ">
            <form action="#" className="min-h-[480px]  mt-10 flex flex-col items-center justify-center">
              <h1 className="text-2xl font-bold mb-4">Create Account</h1>
              <div className="flex gap-2 p-2 mb-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><FacebookIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><LinkedInIcon /></div>
                <div className="w-7 h-7 rounded-full flex items-center justify-center"><TwitterIcon /></div>
              </div>
              <span className="text-sm mb-2">or use your email for registration</span>
              <input type="text" 
                placeholder="Name"
                name="username"
                value={formData.username}
                onChange={handleInput} 
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none"/>
              <input 
                type="email" 
                placeholder="Email" 
                name="email"
                value={formData.email}
                onChange={handleInput}
                className="w-full bg-[#eee] rounded-lg text-sm px-4 py-2 my-2 outline-none"/>
              <div className="relative flex items-center w-full">
                <input 
                  type={isVisible?"text":"password"} 
                  placeholder="Password" 
                  name="password"
                  value={formData.password}
                  onChange={handleInput}
                  className="w-full bg-[#eee] 
                  rounded-lg text-sm px-4 py-2 my-2 outline-none"
                />
                <span onClick={()=>{setisVisible(prev=>!prev)}} className="absolute right-0 mr-2">{isVisible?<VisibilityIcon  sx={{ color: "grey" }}/>:<VisibilityOffIcon  sx={{ color: "grey" }}/>}</span>
              </div>
              <button type="button" className="mt-3 bg-[#400889] text-white text-sm font-semibold tracking-wide uppercase px-11 py-2.5 rounded-lg border border-white cursor-pointer">Sign Up</button>
              <button type="button" onClick={()=>setSign_up_in(prev => !prev)}  className="px-5 py-2 rounded-md mt-4 mb-10  flex gap-2 hover:bg-[#EEEEEE]"><span>or have an account?</span><ArrowRightAltIcon /></button>
            </form>
          </div>
        </div>
      </>
      );
    }