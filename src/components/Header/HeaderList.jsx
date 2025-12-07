
export function HeaderList(props){
    return(
        <>
            <header className="header">
                <div className="img-select">
                    <img src={props.uzChessIcon} alt="chess" />
                    <select name="lang" id="language">
                        <option>{props.lang1}</option>
                        <option>{props.lang2}</option>
                        <option>{props.lang3}</option>
                    </select>
                </div>




                
                <ol id="list">
                    <li>{props.homePage}</li>
                    <li>{props.newsPage}</li>
                    <li>{props.coursesPage}</li>
                    <li>{props.libraryPage}</li>
                    <li>{props.contactPage}</li>
                </ol>

                <div className="header-icons">
                    <div className="icons">
                        <img src={props.searchIcon} alt="serach" />
                        <img src={props.savatIcon} alt="savat" />
                        <img src={props.notificationsIcon} alt="icon" />
                    </div>
                    <button>
                        {props.enterBtn}
                        <img src={props.enterIcon} alt="icon" />
                    </button>
                </div>
            </header>
            <div className="breadcrumb">
                <div id="navigation">
                    <img src={props.homeIcon1} alt="home" />
                    <p>{props.homeName}</p>
                    <img src={props.homeIcon2} alt="icon" />
                    <h6>{props.rating}</h6>
                </div>
            </div>
            
        </>
    )
}