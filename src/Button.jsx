// const Button = (type, text) => {
//   console.log(type, text);
// //   const {text, type} = props;


//   return (
//     <div>
//       <button type={type}>{text} <span style={{color: "red", fontSize: "23px"}}>Salom</span></button>
//     </div>
//   );
// };

// If else operatori bilan
// export const Button = ({ isLoggedIn }) => {
//   if (isLoggedIn) {
//     return <button>Xush kelibsiz</button>;
//   } else {
//     return <h2>Iltimos login qiling</h2>;
//   }
// };

//  Ternary peratori bilan
// export const Welcome = ({ isLoggedIn }) => {
//   return <h2>{isLoggedIn ? "Xush kelibsiz!" : "Iltimos login qiling"}</h2>;
// };


export const Button = ({ children }) => {
    return <button className="btn">
        {children}
    </button>
}