import React from 'react'
import { Fackbook, Googleplay, Microsoft } from '../common/icon'
import Loginimg from '../assets/images/webp/Loginimg.png'
const Login = () => {
  return (
    <section className='bg-black'>
        <div className="container py-[90px]">
            <div className="flex flex-wrap flex-row mx-[-12px]">
                <div className="w-7/12 px-3 lg:block hidden">
                    <img src={Loginimg} alt="" />
                
                </div>
                <div className="lg:w-5/12 px-3">
                <div className="">


                    <form>
                        <input type="text" placeholder='Phone number, username, or email' className='text-[12px] font-medium py-[15px] px-[11px] border-solid border-[#CACACA] border-[1px] w-full' />
                        <input type="password" placeholder='Password' className='text-[12px] font-medium py-[15px] px-[11px] border-solid border-[#CACACA] border-[1px] w-full mt-2' />
                        <input type="submit" value='Log in' className='mt-5 font-semibold text-[18px] bg-[#0095F6] py-1 rounded-[10px] text-white w-full' />
                    </form>
                    <div className="pt-[23px] flex gap-[22px] justify-center items-center">
                        <span className='h-[1px] max-w-[110px] bg-[#CACACA] block w-full' > </span>
                        <h6 className='text-[18px] font-medium '>OR</h6>
                        <span className='h-[1px] max-w-[110px] bg-[#CACACA] block w-full' ></span>
                    </div>
                    <div className="flex gap-[10px] pt-[35px] justify-center">
                        <Fackbook/>
                        <a href="" className='text-[#3D5A98] text-[15px] font-semibold'>Log in with facebook</a>                        
                    </div>
                    <div className="flex justify-center pt-[33px]">
                    
                    <a href="" className='text-[#3D5A98] text-[15px] font-medium '>Forgot password?</a>
                    </div>                    
                    
                </div> 
                <div className="px-[90px] py-[29px] mt-[14px] border-[1px] border-[#CACACA] border-solid flex justify-center">
                    <h6 className='text-[#000000] text-[18px] font-semibold'>Don’t have an account? <a href="" className='text-[#0095F6] text-[18px] font-medium'>Sign up</a></h6>    
                    
                </div>     

                     
                
                
                </div>
            </div>     
            <div className="flex justify-center gap-[22px] flex-wrap pt-[91px]">
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Meta</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>About</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Blog</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Jobs</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Help</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>API</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Privacy</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Terms</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Locations</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Instagram Lite</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Threads</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Contact Uploading & Non-User</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>Meta Verified</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>English</a>
                <a href="" className='text-[15px] font-normal text-[#6E6E6E]'>© 2025 Instagram from Meta</a>
       
                
            </div>                   
        </div>
    </section>
  )
}

export default Login