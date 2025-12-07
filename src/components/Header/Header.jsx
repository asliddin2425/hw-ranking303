import { Data } from './data'
import './HeaderList.css'
import { HeaderList } from './HeaderList'

export function Header(){
    return (
        <>
            {Data.map(item => (<HeaderList key={item.id}  {...item}/>))}
        </>
    )
}
