import React from 'react'
import styled from 'styled-components'
import "./../App.css"

export default function Nav() {

  return (
    <>
      <One>
        <a href=""><Logo1 src={require("./../Assets/chat (1).svg").default} /></a>
      </One>
      <Two>
        <a href="" className='hover'><Logo2 src={require("./../Assets/chats.svg").default} /></a>
        <a href="" className='hover'><Logo src={require("./../Assets/Property 1=phone.svg").default} /></a>
        <a href="" className='hover'><Logo src={require("./../Assets/Property 1=video-camera.svg").default} /></a>
        <a href="" className='hover'><Logo src={require("./../Assets/Property 1=users.svg").default} /></a>
        <a href="" className='hover'><Logo src={require("./../Assets/Property 1=setting (1).svg").default} /></a>
      </Two>
      <Three>
        <a href="" className='hover'><Logo3 src={require("./../Assets/icons.svg").default} /></a>
        <a href="" className='hover'><Logo4 src={require("./../Assets/Property 1=Image 8.png")} /></a>
      </Three>
    </>
  )
}

const One = styled.div`
    margin-bottom:80px;
    padding:30px 0;
`
const Logo = styled.img`
    width:30px;
    height:30px;
    margin-bottom:20px;
    
`
const Logo1 = styled.img`
    width:50px;
    height:50px;
    background-color: #fff;
    border-radius:50%;
    padding:10px;
`
const Logo2 = styled.img`
     width:40px;
    height:40px;
    margin-bottom:20px;
`
const Logo3 = styled.img`
     width:40px;
    height:40px;
    margin-bottom:20px;
    background-color: #797a7c;
    padding:5px;
    border-radius:50%;

`
const Logo4 = styled.img`
    width:50px;
    height:50px;
    background-color: #a8ff35;
    padding:1px;
    border-radius:50%;
`
const Two = styled.div`
    margin-bottom:120px;
    display:flex;
    flex-direction:column;
    align-items:center;
`
const Three = styled.div`
    display:flex;
    flex-direction:column;
    align-items:center;
`