import "./RatingPage.css"
import RatingIcon from '../../assets/ratingIcon.svg'
export function RatingPage() { 
    return (
        <div className="rating">
            <div>
                <img src={RatingIcon} alt="icon" />
                <p>Reyting</p>
            </div>
        </div>
    )
}