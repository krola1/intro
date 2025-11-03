export default function Greeting(prop) {
  console.log(prop);

  return (
    <>
      <h1 className="red">Hei!</h1>
      <h2>Hyggelig å møte deg {prop.navn} </h2>
      <h2>du er {prop.age} år gammel</h2>
    </>
  );
}
