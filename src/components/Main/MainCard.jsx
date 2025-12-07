import './MainCard.css'
import Vector from '../../assets/vector.svg'
export function MainCard(props) {
    return (
        <div className="main-card">
            <div className='card-head'>
                <p className='tr'>№</p>
                <p className='name'>ISM FAMILIYA</p>
                <p className='type-of-game'>KLASSIKA
                    <img src={ Vector} alt="icon" />
                </p>
                <p className='rapid-head'>RAPID
                    <img src={ Vector} alt="icon" />
                </p>
                <p className='blitz-head'>BLITZ
                    <img src={ Vector} alt="icon" />
                </p>
            </div>

            <div className='card-body'>
                <div className='body-section'>
                    <p>{props.serialNumber }</p>
                    <div className='person-name'>
                        <img src={props.personImg} alt="img" />
                        <h5>{ props.personName}</h5>
                        <img src={props.flagIcon} alt="icon" />
                    </div>
                    <div className='score'>
                        <h6>{ props.classicPoints}</h6>
                        <p>{ props.pointsAdd}</p>
                    </div>
                    <h6 className='rapid-body'>{ props.rapidPoints}</h6>
                    <h6 className='blitz-body'>{ props.blitzPoints}</h6>
                </div>
            </div>
        </div>
    )
}