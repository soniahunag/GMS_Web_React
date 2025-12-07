import { useState } from "react";
import '@/styles/AmrIcon.css'
/**
 * AMR 圖釘會有四種狀態，並根據狀態換色
 * Hover 顯示AMR ID
 */
export default function AMRIcon({
    id,state="idle",size=28,style,onClick
}){
    const[hovered, setHovered] =useState(false);
    return(
        <div className={`amr-icon${state}`}
             style={{width:size, height:size,...style}}
             onMouseEnter={()=>setHovered(true)}
             onMouseLeave={()=>setHovered(false)} 
             onClick={onClick}
             role="button"
             aria-label={id?`AMR ${id}`: "AMR"} 
             title={id}>
                 {/* SVG：使用你確認的 r=4 版本 */}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2c-3.87 0-7 3.13-7 7 0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
          fill="currentColor"
        />
        <circle cx="12" cy="9" r="4" fill="#000" opacity="0.18" />
        <circle cx="12" cy="9" r="3.3" fill="#fff" opacity="0.85" />
      </svg>
      {/*Hover display*/}
      {hovered && id && <div className="amr-tooptip">{id}</div>}

        </div>
    )
}