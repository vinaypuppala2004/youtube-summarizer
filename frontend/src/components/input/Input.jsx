import React, { useRef } from 'react'
import './input.css'
import axios from 'axios';

const Input = ({setSummaryText, setSummaryType}) => {
    const urlRef = useRef();

    async function handleClick(type) {
        const youtubeUrl = urlRef.current.value;
        if(!youtubeUrl) return alert("please enter youtube URL");
        setSummaryType(type);
        setSummaryText("Loading...");

        try {
            const res = await axios.post(`http://localhost:3000/video/${type}`, { youtubeUrl });

            const summary = res.data.response || "no summary available";
            
            setSummaryText(summary);
        } catch (err) {
            console.error(err);
            const errorMsg = err.response?.data?.message || "An error occurred while fetching summary.";
            setSummaryText(errorMsg);
        }

    }
  return (
    <div className='input-container'>
        <input type="text" placeholder='paste youtube video link here' ref = {urlRef} />
        <div className='buttons'>
            <button className='btn' onClick={() => handleClick('long-summary')}>long-summary</button>
            <button className='btn' onClick={() => handleClick('short-summary')}>short-summary</button>
            <button className='btn' onClick={() => handleClick('bulletpoints')}>bullet-points</button>
        </div>
    </div>
  )
}

export default Input