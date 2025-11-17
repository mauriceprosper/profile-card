import Profilepics from './assets/image.png'
import BlueTick from './assets/blue-tick.jpeg'

function Card() {
    return(
        <div className="card">
            <img className='card-image' src={Profilepics} alt="maurice.base.eth" height={200}/>
            <div className='identity'>
                <h2 className='username'>Maurice Prosper</h2>
                <img src={BlueTick} alt="" height={30}/>
            </div>
            <p className='bio'>Full Stack Web3 Dev, in view!</p>
            <button className='follow-button'> Follow </button>
        </div>
    )
}

export default Card