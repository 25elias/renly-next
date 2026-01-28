import Feature from "./Feature";


const Features = () => {
  return (
    <div className="wrapper min-h-screen py-12 pt-8 space-y-8">
        <p className="uppercase text-xs text-gray-900 text-center">Next-level vacation properties awaits you</p>
        <p className="uppercase text-2xl text-gray-900 tracking-wide text-center mb-8">What to expect from our properties</p>      <div className="pb-16">
        <Feature />
      </div>
    </div>
  );
};

export default Features;
