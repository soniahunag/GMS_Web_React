import "@/styles/MapLegend.css"
export default function MapLegend({items, className}){
    return(
    <div className={`map-legend ${className||""}`}>
        {items.map((it)=>(
            <div key={it.key} className="legend-item">
                <span className="legend-color" style={{background: it.color}}></span>
                <span className="legend-label">{it.label}</span>
            </div>
        ))}
    </div>
    );
}