'use client'
import React from 'react'

const HomePage = () => {
  return (
    <div className="text-center">
      <img
        src="/Bluetooth.jpg"
        alt="Business Banner"
        className="w-90 h-90 object-cover rounded-lg shadow mb-6"
      />
      <h1 className="text-4xl font-bold mb-4">Welcome to MyBusiness</h1>
      <p className="text-lg text-gray-700 max-w-xl mx-auto">
        We provide top-notch business solutions tailored for your needs. Explore our services and let us help your business grow.
      </p>
    </div>
  )
}

export default HomePage
