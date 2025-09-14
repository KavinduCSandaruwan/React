import '../index.css';
function Card(props){
    return(
        <div>
            <div className='card'>
            <center><img src='/dog.jpg' weight='100px'></img></center>
            <div><h1 className='head'><center>Hello {props.uni}</center></h1></div>
            
            <h2><center>welcome</center></h2>
            </div>
        </div>
    )
}

export default Card;