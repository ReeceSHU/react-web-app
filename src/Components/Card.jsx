const Card = (props) => {
   return (
      <div className='cardContainer'>
         <h2>{props.cardName}</h2>
         <p>{props.cardDescription}</p>
      </div>
   );
};

export default Card;