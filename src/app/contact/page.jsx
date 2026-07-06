import ContactHeroSection from '@/components/ContactHeroSection'
import GlobalPresence from '@/components/GlobalPresence'
import React from 'react'

export const metadata = {
  title:
    "Contact Our Expert Team | Get a Free Project Consultation – Oktopus",
  description:
    "Ready to scale your digital infrastructure? Contact our UK and global specialists today for custom web solutions, cloud hosting setup, or enterprise AI automation. Let's build together!",
};

const page = () => {
  return (
    <>
    <ContactHeroSection/>
    <GlobalPresence/>
    </>
  )
}

export default page
