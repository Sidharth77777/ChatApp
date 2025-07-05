import React, { useState } from 'react'
import styled from 'styled-components'
import "./../App.css"

export default function Chatting({ renderDetails }) {

  const [input, setInput] = useState("");
  const [items, setItems] = useState([]);

  const Submitted = (event) => {
  if (event.key === "Enter" && input.trim() !== "") {
    setItems([...items, input.trim()]);
    setInput("");
  }
}


let renderChats = () => {
  return items.map((msg, index) => (
    <div key={index} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ width: "50%" }}></div>
      <div style={{ width: "50%" }}>
        <div style={{ width: "fit-content", marginBottom: "24px", marginLeft: "auto" }}>
          <MyChatdiv>
            <ChatMessaged>{msg}</ChatMessaged>
          </MyChatdiv>
          <div style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
            <div style={{ width: "15px", height: "15px" }}>
              <Blue src={require("./../Assets/Blue dots.svg").default} />
            </div>
            <div>
              <p style={{ fontSize: "10px" }}>12:45pm</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  ));
}


  return (
    <>
      <div style={{ borderBottom: "1px solid #383c3f", borderTop: "1px solid #383c3f", borderRight: "1px solid #383c3f", height: "15vh", padding: "20px 15px 20px 15px" }}>
        <Person>
          <Person_status onClick={renderDetails}>
            <ImgDiv>
              <PersonImg src={require("./../Assets/Property 1=Image 14.png")} />
            </ImgDiv>
            <Person_info>
              <PersonName>Michael</PersonName>
              <PersonType>Typing...</PersonType>
            </Person_info>
          </Person_status>
          <Person_options>
            <OptionDiv className='hover'>
              <OptionImg src={require("./../Assets/Property 1=phone.svg").default} />
            </OptionDiv>
            <OptionDiv className='hover'>
              <OptionImg src={require("./../Assets/Property 1=video-camera.svg").default} />
            </OptionDiv>
            <OptionDiv className='hover'>
              <OptionImg src={require("./../Assets/Option.svg").default} />
            </OptionDiv>
          </Person_options>
        </Person>
      </div>

      <div style={{ height: "70vh", backgroundColor: "#0a0e0f", overflow: "hidden", overflowY: "scroll", borderRight: "1px solid #383c3f" }} className='chat_box'>
        <div className='fixed'><div className='today'><p>Today</p></div></div>
        <Chatbox>
          <div style={{ width: "100%" }}>
            <div style={{ width: "50%" }}>
              <div style={{ width: "fit-content", position: "relative", marginBottom: "24px" }}>
                <ChatDiv>
                  <ChatMessage>Hi ..Nizzar Ali</ChatMessage>
                </ChatDiv>
                <p style={{ fontSize: "10px", position: "absolute", right: "0" }}>12:45pm</p>
              </div></div></div>

          <div style={{ width: "100%", display: "flex", gap: "5px" }}>
            <div style={{ width: "50%" }}>
              <div style={{ width: "fit-content", position: "relative", marginBottom: "24px" }}>
                <ChatDiv>
                  <ChatMessage>Good afternoon, may i ask your help to make me a real estate landing page, for more details i will send as soon as you approve it. thanks!
                  </ChatMessage>
                </ChatDiv>
                <div style={{ display: "flex" }}>
                  <div style={{ display: "flex" }}>
                    <div className='react_img hover'>
                      <div className='reaction'><Reaction src={require("./../Assets/Group 3465375.svg").default} /></div>
                    </div>
                    <div className='react_img hover'>
                      <div className='reaction'><Reaction src={require("./../Assets/emojione_thumbs-up.svg").default} /></div>
                    </div>
                  </div>
                  <p style={{ fontSize: "10px", position: "absolute", right: "0" }}>12:45pm</p>
                </div>
              </div></div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <ChatReact>
                <div className='react_img hover'>
                  <Reaction src={require("./../Assets/Property 1=white share.svg").default} />
                </div>
                <div className='react_img hover'>
                  <Reaction src={require("./../Assets/Group 3465392.svg").default} />
                </div>
                <div className='react_img hover'>
                  <Reaction src={require("./../Assets/White Option.svg").default} />
                </div>
              </ChatReact>
              <div>
                <div className='send_icon'>
                  <SendImg className="hover" src={require("./../Assets/white send.svg").default} />
                </div>
              </div>
            </div>
            <div>
            </div>
          </div>

          <div style={{ width: "100%" }}>
            <div style={{ width: "50%" }}>
              <div style={{ width: "fit-content", position: "relative", marginBottom: "24px" }}>
                <ChatDiv>
                  <Pdf>
                    <Attachment>
                      <div className='pdf'>
                        <PdfImg src={require("./../Assets/Component 96.svg").default} /></div>
                      <PdfName>Brief Project Real Es...</PdfName>
                    </Attachment>
                    <PdfTime>
                      <Doc>Docs</Doc>
                      <Doc>32KB</Doc>
                    </PdfTime>
                  </Pdf>
                </ChatDiv>
                <p style={{ fontSize: "10px", position: "absolute", right: "0" }}>12:45pm</p>
              </div></div></div>

          <MyChat>
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ width: "50%" }}></div>
              <div style={{ width: "50%", }}>
                <div style={{ width: "fit-content", marginBottom: "24px", marginLeft: "auto" }}>
                  <MyChatdiv>
                    <ChatMessaged>Hai Michael
                    </ChatMessaged>
                  </MyChatdiv>
                  <div style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
                    <div style={{ width: "15px", height: "15px", }}>
                      <Blue src={require("./../Assets/Blue dots.svg").default} />
                    </div>
                    <div>
                      <p style={{ fontSize: "10px" }}>12:45pm</p>
                    </div>
                  </div>
                </div></div></div>
            {renderChats()}

          </MyChat>

        </Chatbox>
      </div>

      <div style={{ height: "15vh", borderRight: "1px solid #383c3f", borderTop: "1px solid #383c3f", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 15px" }} className='messaging'>
        <div className='clip hover'>
          <Clip src={require("./../Assets/attachment 2.svg").default} />
        </div>
        <div className='input_2'>
          <input
            placeholder='Message to....'
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={Submitted}
          />
          <div className='smiley hover'>
            <Emoji src={require("./../Assets/Group 3465380.svg").default} />
          </div>
        </div>
        <div className='mic hover'>
          <Mic src={require("./../Assets/Group 3465393.svg").default} />
        </div>
      </div>
    </>
  )
}

const Clip = styled.img`
`
const Emoji = styled.img`
`
const Mic = styled.img`
`

const Person = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
`
const Person_status = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
  cursor: pointer;
`
const Person_options = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  gap:12px;
`
const ImgDiv = styled.div`
  width: 60px;
  height:60px;
  border-radius: 50%;
  text-align: center;
  background-color: #6d84b6;
`
const Person_info = styled.div`

`
const PersonImg = styled.img`
  width:100%;
`
const PersonName = styled.h2`
  font-size:20px;
  color:#fff;
`
const PersonType = styled.p`
  color:#4397b3;
`
const OptionDiv = styled.div`
  width:50px;
  height:50px;
  border:1px solid #383c3f;
  border-radius:50%;
  text-align:center;
`
const OptionImg = styled.img`
  width:30px;
  height:40px;
  cursor: pointer;
`
const Chatbox = styled.div`
  max-width:100%;
  padding:10px 15px 10px 15px;
`
const ChatDiv = styled.div`
  padding:5px 10px 5px 10px;
  background-color:#242c2e;
  width:fit-content;
  border-radius:8px;
  border-top-left-radius:0;

`
const MyChatdiv = styled.div`
  padding:5px 10px 5px 10px;
  background-color:#48a5c4;
  width:fit-content;
  border-radius:8px;
  border-top-right-radius:0;
  
`
const ChatMessaged = styled.p`
  color:#253033;
  
`
const ChatMessage = styled.p`
  color:#7d8183;
`

const ChatReact = styled.div`

`
const Reaction = styled.img`
  width:10px;
  height:12px;
`

const MyChat = styled.div`
  overflow:auto;
  &::-webkit-scrollbar{
    display:none;
  }
  
`
const SendImg = styled.img`
  width:15px;
  height:15px;
`

const MyChatDiv = styled.div`
  padding:5px 10px 5px 10px;
  background-color:#48a5c4;
  width:fit-content;
  border-radius:8px;
`
const Blue = styled.img`
  width:100%;
  position:relative;
  bottom:7px;
`
const Pdf = styled.div`

`
const Attachment = styled.div`
  background-color:#1e2628;
  border-radius:8px;
  display:flex;
  align-items:center;
  gap:10px;
  padding:0 12px;
  cursor: pointer;
`
const PdfImg = styled.img`
  height:25px;
`
const PdfName = styled.p`
  color:#a3a4a6;
  font-size:16px;
  font-weight:500;
`
const PdfTime = styled.p`
  display:flex;
  justify-content:space-between;
  height:8px;
`
const Doc = styled.p`
  color:#9d9f9f;
  font-size:12px;
`