import React, { useState } from 'react'
import styled from 'styled-components'
import "./../App.css"
import { Image } from './includes/Chatdata'

export default function Account({ buttonClick }) {

  const [chatlist, setChatlist] = useState(Image);

  //rendering chats via mapping
  let renderChats = () => {
    return chatlist && chatlist.map((chat) => (
      <div className='hover' key={chat.id} onClick={buttonClick}>
        <Contact>
          <div className='img_3' style={{ backgroundColor: `${chat.bgcolor}` }}>
            <Profile_1 src={require(`./../Assets/${chat.src}`)} />
            <div className='blue-dot'></div>
          </div>
          <Contact_info>
            <Contact_name>{chat.name}</Contact_name>
            <Contact_chat style={{ color: `${chat.color}` }}>{chat.chat}</Contact_chat>
          </Contact_info>
          <Contact_status>
            <div className='dot'>
              <Dot src={require("./../Assets/grey dots.svg").default} />
            </div>
            <Time>12:45pm</Time>
          </Contact_status>
        </Contact>
      </div>
    ))
  }

  return (
    <>
      <div style={{ borderBottom: "1px solid #383c3f", borderTop: "1px solid #383c3f", height: "15vh", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 15px", margin: "0 auto" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <div style={{ width: "60px", height: "60px", borderRadius: "50%", backgroundColor: "#308d9c", textAlign: "center" }}>
            <Profile src={require("./../Assets/Property 1=Image 22.png")} />
          </div>
          <Myacc>
            <Name>Bujange bapak</Name>
            <Acc>My Account</Acc>
          </Myacc>
        </div>
        <div style={{ width: "55px", height: "55px", border: "1px solid #383c3f", borderRadius: "50%", textAlign: "center" }} className='hover'>
          <Options src={require("./../Assets/Option.svg").default} />
        </div>
      </div>

      <div style={{ height: "85vh" }}>
        <div className='search'>
          <Search>
            <Lens src={require("./../Assets/Music-dashboard-icons-1.svg").default} />
            <div className='input-bar'>
              <input id='input' placeholder='Search or start new chat...' />
            </div>
          </Search>
        </div>

        <div className='online'>
          <Active>
            <div className='flex'>
              <Online>Online now</Online>
              <div className='hover'>
                <More>
                  <More2>More</More2>
                  <div className='arrow'>
                    <Arrow src={require("./../Assets/Music-dashboard-icons.svg").default} />
                  </div>
                </More>
              </div>
            </div>
            <Members>
              <div className='condition'>
                <div className='img-1'><Profile_small src={require("./../Assets/Property 1=Image 1.png")} />
                </div>
                <div className='blue-dot'></div>
                <p style={{ opacity: "50%", color: "#373b3c" }}>More</p>
              </div>
              <div className='condition'>
                <div className='img-2'><Profile_1 src={require("./../Assets/Property 1=Image 10.png")} />
                </div>
                <div className='blue-dot'></div>
                <p style={{ opacity: "50%", color: "#373b3c" }}>More</p>
              </div>
              <div className='condition'>
                <div className='img-3'><Profile_1 src={require("./../Assets/Property 1=Image 11.png")} />
                </div>
                <div className='blue-dot'></div>
                <p style={{ opacity: "50%", color: "#373b3c" }}>More</p>
              </div>
              <div className='condition'>
                <div className='img-4'><Profile_1 src={require("./../Assets/Property 1=Image 12.png")} />
                </div>
                <div className='blue-dot'></div>
                <p style={{ opacity: "50%", color: "#373b3c" }}>More</p>
              </div>
              <div className='condition'>
                <div className='img-5'><Profile_1 src={require("./../Assets/Property 1=Image 16.png")} />
                </div>
                <div className='blue-dot'></div>
                <p style={{ opacity: "50%", color: "#373b3c" }}>More</p>
              </div>
            </Members>
          </Active>
        </div>

        <div className='messages'>
          <Messages>
            <Heading>Messages</Heading>
            <Number>
              <Count>24</Count>
            </Number>
          </Messages>

          <Contacts>
            {renderChats()}
          </Contacts>
        </div>
      </div>
    </>
  )
}

const Profile = styled.img`
  width:55px;
  height:60px;
  border-radius:100%;
  align-content:center
`
const Myacc = styled.div`
  color:#fff;
`
const Name = styled.h2`
  font-size:20px;
`
const Acc = styled.p`
  opacity:50%;
`
const Options = styled.img`
  width:45px;
  height:50px;
  cursor: pointer;
`

const Search = styled.div`
  background-color:#202427;
  border-radius:8px;
  display:flex;
  padding:10px 15px;
  margin-top:10px;
`
const Lens = styled.img`
  margin-right:20px;
`

const Active = styled.div`
  padding:0 15px;
`
const Online = styled.h2`
  font-size:20px;
  color:#fff;
`
const More = styled.div`
  display:flex;
  justify-content:space-between;
  gap:10px;
`
const More2 = styled.p`
  opacity:50%;
  color:#373b3c;
`
const Arrow = styled.img`
  width:100%;
`
const Members = styled.div`
  display:flex;
  justify-content:space-between;
`
const Profile_1 = styled.img`
width:100%
`
const Profile_small = styled.img`
  width:40px;
  height:40px;
`
const Messages = styled.div`
  display:flex;
  justify-content:space-between;
`
const Heading = styled.h2`
  font-size:20px;
  color:#fff;
`
const Number = styled.div`
  width:18px;
  height:12px;
  background-color: #47a5c3;
  border-radius:40%;
  text-align:center;
  position:absolute;
  top:8px;
  right:250px;
`
const Count = styled.p`
  color:#fff;
  font-size:10px;
  position:absolute;
  right:4px;
  top:-2px;
`
const Contacts = styled.div`

`
const Contact = styled.div`
  display:flex;
  justify-content:space-between;
  position:relative;
  padding:10px 0;
 
`
const Contact_info = styled.div`
  position:absolute;
  left:60px;
`
const Contact_status = styled.div`
  display:flex;
  justify-content:space-between
`
const Contact_name = styled.h3`
  color:#fff;
  font-size:18px;
`
const Contact_chat = styled.p`
  color:#858788;
  position:relative;
  bottom:5px;
`
const Dot = styled.img`
  width:100%;
  position:relative;
  right:5px;
  top:-2px;
`
const Time = styled.p`

`