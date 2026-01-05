function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <div className="hero min-h-[70vh] bg-gradient-simba-dark rounded-lg relative overflow-hidden">
        <div className="hero-content text-center text-white z-10">
          <div className="max-w-3xl">
            <h1 className="text-6xl md:text-8xl font-druk uppercase mb-6 text-simba-yellow text-shadow-simba">
              Finely Crafted Beer
            </h1>
            <p className="text-xl md:text-2xl font-stolzl mb-8 text-white">
              Made by beer lovers who truly value the craft
            </p>
            <p className="text-lg font-stolzl mb-8 max-w-2xl mx-auto">
              We believe brewing great beer is an art, not a formula. We've spent months getting the finest ingredients and perfecting the flavor.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <button className="btn-simba">Our Beers</button>
              <button className="btn-simba-secondary">Read About Us</button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-12">
        <h2 className="text-4xl md:text-5xl font-druk text-center mb-12 text-simba-red uppercase">
          Authentic, Flavorful Beer
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="card-simba">
            <div className="card-body items-center text-center">
              <div className="text-6xl mb-4">🍺</div>
              <h3 className="card-title font-druk text-simba-red uppercase">Finest Ingredients</h3>
              <p className="font-stolzl">We use only the finest ingredients from around the world to craft our exceptional beers.</p>
            </div>
          </div>
          
          <div className="card-simba">
            <div className="card-body items-center text-center">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="card-title font-druk text-simba-red uppercase">Craft First</h3>
              <p className="font-stolzl">Brewing great beer is an art, not a formula. Every batch is carefully crafted.</p>
            </div>
          </div>
          
          <div className="card-simba">
            <div className="card-body items-center text-center">
              <div className="text-6xl mb-4">🦁</div>
              <h3 className="card-title font-druk text-simba-red uppercase">Born to Roar</h3>
              <p className="font-stolzl">Bold flavors for those who dare to roar. Experience the Simba difference.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Call to Action */}
      <div className="bg-black text-white rounded-lg p-12 text-center border-4 border-simba-red">
        <h2 className="text-4xl font-druk uppercase mb-6 text-simba-yellow">
          Roar For More
        </h2>
        <p className="text-xl font-stolzl mb-8 max-w-2xl mx-auto">
          Follow us on Instagram for the latest updates, events, and behind-the-scenes looks at our brewing process.
        </p>
        <a 
          href="https://instagram.com/roarwithsimba" 
          target="_blank" 
          rel="noopener noreferrer" 
          className="btn-simba inline-flex items-center gap-2"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          Follow @roarwithsimba
        </a>
      </div>
    </div>
  );
}

export default Home;
