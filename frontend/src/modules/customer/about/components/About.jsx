import React from 'react'
import { aboutData } from '../constants/about.constant'

const About = () => {
  const { aboutText } = aboutData
  return (
    <div>
      <h3>{aboutText.header}</h3>
      <div className='text-emerald-800 text-2xl py-5 flex justify-around gap-5'>
        <div>{aboutText.natural}</div>
        <div>{aboutText.choice}</div>
        <div>{aboutText.trust}</div>
      </div>
    </div>
  )
}

export default About