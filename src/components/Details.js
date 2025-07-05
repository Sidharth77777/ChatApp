import React from 'react'
import styled from 'styled-components'
import "./../App.css"

export default function Details({ setVisibleDetails }) {

  const removeDetails = () => {
    setVisibleDetails(false);
  }

  return (
    <div className='contact_page'>
      <div style={{ borderBottom: "1px solid #383c3f", borderRight: "1px solid #383c3f",borderLeft: "1px solid #383c3f", borderTop: "1px solid #383c3f", height: "15vh", width: "100%" }} className='contact'>
        <h2>Contact details</h2>
        <div className='remove hover' onClick={removeDetails}>
          <DeleteImg src={require("./../Assets/Vector.svg").default} />
        </div>
      </div>
      <div style={{ height: "85vh", width: "100%" }} className="contact_details">

        <div className='h28_33 center'>
          <BigProfile>
            <BigProfileImg src={require("./../Assets/Property 1=Image 19.png")} />
          </BigProfile>
          <ProfileName>Michael</ProfileName>
          <Online>Online</Online>
        </div>

        <div className='h28_33'>
          <MediaHead>
            <Media>
              <MediaMain>Media</MediaMain>
              <MediaCount>14 pictures</MediaCount>
            </Media>
            <MediaLink><a href=''>View All</a></MediaLink>
          </MediaHead>

          <Medias>
            <MediasDiv>
              <Picture src={require("./../Assets/image_processing20220305-7813-19y4c1j.jpg")} />
            </MediasDiv>
            <MediasDiv>
              <Picture src={require("./../Assets/image_processing20220225-29217-hv4dvv.jpg")} />
            </MediasDiv>
            <MediasDiv>
              <Picture src={require("./../Assets/image_processing20220305-7813-19y4c1j.jpg")} />
            </MediasDiv>
            <MediasDivMore>
              <Count>+11</Count>
            </MediasDivMore>
          </Medias>
        </div>

        <div className='h28_33'>
          <Files>
            <div style={{ display: "flex", gap: "14px" }}>
              <FileHead>Files</FileHead>
              <FileCount>12 files</FileCount>
            </div>
            <MediaLink><a href=''>View All</a></MediaLink>
          </Files>

          <div className='attachments'>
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
          </div>
        </div>
      </div>

    </div>
  )
}

const DeleteImg = styled.img`
  height:30px;
`
const BigProfile = styled.div`
  width:100px;
  height:100px;
  background-color:#6d84b6;
  border-radius:100%;
`
const BigProfileImg = styled.img`
  width:100%;
`
const ProfileName = styled.h3`
  color:#fafafa;
  padding-top:20px;
`
const Online = styled.p`
  color: #469fbd;
`
const MediaHead = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
  margin-bottom:5px;
`
const Media = styled.div`
  display:flex;
  gap:12px;
`
const MediaMain = styled.h3`
  color:#fafafa;
`
const MediaCount = styled.p`
  color:#363a3b;
`
const MediaLink = styled.p`
  text-decoration:underline;
  color:#4192ac;
`

const Medias = styled.div`
  display:flex;
  align-items:center;
  flex-wrap:wrap;
  justify-content: space-between;
  gap:12px;
`
const MediasDiv = styled.div`
  width:48%;
  cursor: pointer;
  height:80px;

`
const MediasDivMore = styled.div`
  background-color:#242c2e;
  width:48%;
  height:80px;
  border-radius:10px;
  display:flex;
  justify-content:center;
  align-items:center;
  cursor: pointer;

`
const Picture = styled.img`
  width:100%;
  border-radius:10px;
  height:80px;
`
const Count = styled.h4`
  color:#fff;
`
const Files = styled.div`
  display:flex;
  justify-content:space-between;
  align-items:center;
`
const FileHead = styled.h3`
  color:#fff;
`
const FileCount = styled.p`
  color:#363a3b;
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
const ChatDiv = styled.div`
  padding:5px 10px 5px 10px;
  background-color:#242c2e;
  width:fit-content;
  border-radius:8px;
  border-top-left-radius:0;

`