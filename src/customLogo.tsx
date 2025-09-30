import * as React from 'react'

export const Logo = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="320"
      height="72"
      viewBox="0 0 320 72"
      role="img"
      aria-labelledby="title desc"
    >
      <title id="title">Tam Duc Clinic Wordmark (Monochrome)</title>
      <desc id="desc"></desc>
      <g fill="none" color="#15446A">
        <text
          className="wordmark"
          x="50%"
          y="52%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="currentColor"
          style={{
            fontWeight: 700,
            fontSize: '40px',
            lineHeight: 1.05,
            fontFamily: "'Segoe UI','Inter',system-ui,sans-serif",
            letterSpacing: '.8px',
          }}
        >
          Tam Duc Clinic
        </text>
      </g>
    </svg>
  )
}

export const Icon = () => {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-labelledby="homeIconTitle homeIconDesc"
    >
      <title id="homeIconTitle">Home</title>
      <desc id="homeIconDesc">Outlined home icon with white stroke and transparent interior.</desc>
      <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none">
        <path d="M12 30L32 14l20 16" />
        <path d="M18 28v20c0 2 2 4 4 4h20c2 0 4-2 4-4V28" />
        <path d="M28 52V40h8v12" />
      </g>
    </svg>
  )
}
