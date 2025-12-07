import { MainData } from './Data/MainData'
import { MainCard } from './MainCard'
export function Main() { 
    return (
        <>
            {/* {MainData.map(it => (<MainCard key={it.id}  {...it} />))} */}
            <MainCard data={ MainData} />
        </>
    )
}