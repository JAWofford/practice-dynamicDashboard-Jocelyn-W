
const Greeting = ({name, premStatus}) => {
    {/* ternary opeartor dynamically changing the greeting based on status as a premium member*/}
    const premiumMessage = premStatus 
    ? "Thank you for being a premium member!"
    : "Upgrade to premium to enjoy exclusive features!"

  return (
  <>
  <h1 className="greeting">Hello, {name}! </h1>
  <h2>{premiumMessage}</h2>
  </>
  );
}

export default Greeting;