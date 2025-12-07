import ChargerIcon from "./ChargeIcon";

export default function ChargerNode ({data, style, onClick})
{
    const label = data?.chargerId || data?.name ||"Charger";
    return(
        <div className="charger-node has-tooltip"
            style={{position:"absolute",transform:style?.transform}}
            data-tip={label}
            onClick={()=> onclick?.(data)}>
                <ChargerIcon size={28}/>
            </div>
    )
}