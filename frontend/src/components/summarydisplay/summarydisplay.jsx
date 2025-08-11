import React from 'react'
import './summarydisplay.css'

const Summarydisplay = ({summaryText, summaryType}) => {
    if(!summaryText) return null;
    console.log(summaryType);
    console.log("hello")

  return (
    <div className='SummaryDisplay'>
      
        <h2>{summaryType} of the video</h2>
        <p>{summaryText}</p>
    </div>
  )
}

export default Summarydisplay;