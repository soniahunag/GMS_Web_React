export default function ChargerIcon ({size = 28, bg="#D3DCD6", border = "#1F2937",bolt ="#FACC15",radius=10, className, style})
{
    return(
        <svg 
            viewBox="0 0 40 40"
            width={size}
            height={size}
            className={className}
            style={{display:"block", ...style}}
            aria-hidden="true">
                {/* 灰底圓角方塊 */}
            <rect x="1" y="1" width="38" height="38" rx={radius} fill={bg} stroke={border} />

                {/* 正常閃電：乾淨、可縮放 */}
                <path
                    d="M22 6 L10 20 h8 l-2 14 L28 20 h-8 l2-14 z"
                    fill={bolt}
                />
            </svg>
    )
}