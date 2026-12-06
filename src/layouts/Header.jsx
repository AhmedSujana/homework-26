import React from 'react'
import Flex from '../components/Flex'
import Container from '../components/Container'
import Logo from "../assets/logo.png"
import Images from '../components/Images'
import { Link } from 'react-router-dom'
import Button from '../components/Button'

const Header = () => {
  return (
    <div className="py-5 bg-[#243049] border-b border-b-[#94a3b8]">
      <Container>
      <Flex className={"justify-between"}>
      <div className="">
        <Images imgSrc={Logo}/>
      </div>
      <div className="">
        <ul className="flex gap-x-10 items-center text-[#94A3B8]">
          <li className={"hover:text-red-500"}><Link to={"/"}>Home</Link></li>
          <li className={"hover:text-red-500"}><Link to={"/about"}>About</Link></li>
          <li className={"hover:text-red-500"}>Skills</li>
          <li className={"hover:text-red-500"}>Projects</li>
          <li className={"hover:text-red-500"}>Experience</li>
          <li className={"hover:text-red-500"}>Contact</li>
        </ul>
      </div>
      <div className="">
        <Button btnName={'Download CV'} />
      </div>
    </Flex>
    </Container>
    </div>
  );
};






export default Header