import React from 'react'
import Container from './Container'
import Flex from './Flex'
import { GoDotFill } from "react-icons/go";
import Button from './Button';
import Images from './Images';
import codeImg from "../assets/Code.png";


const Banner = () => {
  return (
    <div className={"py-27.5 bg-[#0A0F1C]"}>
         <Container>
        <Flex className={"justify-between items-center gap-5"}>
            <div className="">
                <h5 className='flex text-[#22C55E] items-center'><GoDotFill/>Available for freelance & full-time roles</h5>
                <h1 className='text-white text-[68px] font-bold leading-[108%] pb-7'>Hi, I'm Sujana.<br/>I build full-stack<br/> <span className="text-[#22C55E]">MERN</span> web apps.</h1>
                <p className='text-[#94A3B8] leading-[165%] pb-9 text-[19px]'>Full-Stack Developer crafting fast, scalable and beautiful products<br/>with MongoDB, Express.js, React & Node.js — from pixel-perfect<br/>UI to secure REST/GraphQL APIs and cloud deployment.</p>
                <div className="flex items-center gap-4 mt-8">
                    <Button btnName="View My Work " className="bg-[#22C55E]! text-black! font-semibold px-7 py-3 rounded-[10px]"/>
                    <Button btnName="Let's Talk" className="bg-[#1E293B]! text-white! border border-[#334155] px-7 py-3 rounded-[10px]"/>
                </div>
            </div>
            <div className="">
                <Images imgSrc={codeImg} /> 
            </div>
        </Flex>
    </Container>
    </div>
   
  )
}

export default Banner