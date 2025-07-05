import React, { useState } from 'react'
import Nav from './components/Nav'
import Account from './components/Account'
import Chatting from './components/Chatting'
import Details from './components/Details'
import "./App.css"
//imported bootstrap


export default function App() {

  const [visibleChatting, setVisibleChatting] = useState(false);
  const [visibleDetails, setVisibleDetails] = useState(false);

  const renderChatting = () => {
    setVisibleChatting(!visibleChatting)
  }

  const renderDetails = () => {
    setVisibleDetails(!visibleDetails)
  }

  return (
    <>
      <div className='mainbox row'>

        <div className='mainbox_1 col-xxl-1 col-xl-1 col-lg-2 col-md-2 col-sm-2 col-xs-12'>
          <Nav />
        </div>

        <div className='mainbox_2 col-xxl-3 col-xl-4 col-lg-10 col-md-10 col-sm-10 col-xs-12'>
          <Account buttonClick={renderChatting} />
        </div>

        <div className='mainbox_3 col-xxl-5 col-xl-7 col-lg-7 col-md-6 col-sm-12 col-xs-12'>
          {visibleChatting && <Chatting renderDetails={renderDetails} />}
        </div>

        <div className='mainbox_4 col-xxl-3 col-xl-4 col-lg-5 col-md-6 col-sm-12 col-xs-12'>
          {visibleDetails && <Details setVisibleDetails={setVisibleDetails} />}
        </div>

      </div>
    </>
  )
}