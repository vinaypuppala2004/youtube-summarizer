import React, { useState } from 'react'
import './home.css'
import Input from '../input/Input'
import Summarydisplay from '../summarydisplay/summarydisplay';

const Home = () => {
  const [ summaryText, setSummaryText ] = useState('');
  const [ summaryType, setSummaryType ] = useState('');

  return (
    <div className='home'>
        <div className='headings'>
          <h3>From Hours to Highlights, Instantly</h3>
          <h2>Youtube Video Summarizer</h2>
          <Input setSummaryText = {setSummaryText} setSummaryType = {setSummaryType} />
          <Summarydisplay summaryType={summaryType} summaryText={summaryText} />
        </div>
    </div>
  )
}

export default Home