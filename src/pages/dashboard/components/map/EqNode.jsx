import "@/styles/MapNodes.css"
import { WiDayThunderstorm } from "react-icons/wi"

export default function EqNode({id, x=0,y=0, width=120, height=60, onClick}){
    return(
        <div className="eq-node"
             style={{transform:`translate(${x}px,${y}px)`, width,height}}
             onClick={()=> onClick?.({id,x,y,width,height})}
             role="button"
             title={id}   >
            <div className="eq-body">{id}</div>
        </div>
    )
}