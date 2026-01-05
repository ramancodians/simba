function About() {
  return (
    <div className="space-y-12">
      {/* About Hero */}
      <div className="bg-gradient-simba rounded-lg p-12 text-center text-white">
        <h1 className="text-5xl md:text-7xl font-druk uppercase mb-6 text-shadow-simba">
          About Simba Beer
        </h1>
        <p className="text-2xl font-stolzl max-w-3xl mx-auto">
          Made by beer lovers who truly value the craft
        </p>
      </div>

      {/* Story Section */}
      <div className="card-simba">
        <div className="card-body">
          <h2 className="card-title text-3xl font-druk text-simba-red uppercase mb-4">
            Our Story
          </h2>
          <div className="space-y-4 font-stolzl text-lg">
            <p>
              We believe brewing great beer is an art, not a formula. We've spent months getting the finest ingredients and perfecting the flavor.
            </p>
            <p>
              Authentic, flavorful beer brewed with the finest ingredients in the world, by people who love beer.
            </p>
            <p>
              Every bottle of Simba Beer represents our commitment to quality, craft, and the pursuit of perfection. We don't just make beer—we create experiences that bring people together.
            </p>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div>
        <h2 className="text-4xl font-druk text-center mb-8 text-simba-red uppercase">
          Our Values
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="card bg-black text-white shadow-xl border-2 border-simba-red">
            <div className="card-body">
              <h3 className="card-title font-druk text-simba-yellow uppercase">Quality First</h3>
              <p className="font-stolzl">
                We never compromise on quality. From sourcing the finest ingredients to perfecting our brewing process, excellence is our standard.
              </p>
            </div>
          </div>
          
          <div className="card bg-black text-white shadow-xl border-2 border-simba-yellow">
            <div className="card-body">
              <h3 className="card-title font-druk text-simba-yellow uppercase">Craft & Passion</h3>
              <p className="font-stolzl">
                Brewing is our art form. Every batch is crafted with passion, precision, and a dedication to the craft that sets us apart.
              </p>
            </div>
          </div>
          
          <div className="card bg-black text-white shadow-xl border-2 border-simba-teal">
            <div className="card-body">
              <h3 className="card-title font-druk text-simba-yellow uppercase">Community</h3>
              <p className="font-stolzl">
                We're more than a beer brand—we're a community of beer lovers who believe in celebrating life's moments together.
              </p>
            </div>
          </div>
          
          <div className="card bg-black text-white shadow-xl border-2 border-simba-light-blue">
            <div className="card-body">
              <h3 className="card-title font-druk text-simba-yellow uppercase">Innovation</h3>
              <p className="font-stolzl">
                While we respect tradition, we're not afraid to innovate and push boundaries to create unique flavor experiences.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Technology Stack */}
      <div className="card bg-base-200 shadow-xl">
        <div className="card-body">
          <h2 className="card-title text-3xl font-druk text-simba-red uppercase mb-4">
            This Website
          </h2>
          <p className="font-stolzl mb-4">Built with modern web technologies:</p>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3">
              <span className="badge-simba">Vite</span>
              <span className="font-stolzl">Fast build tool</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge-simba">React 18</span>
              <span className="font-stolzl">UI library</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge-simba">TypeScript</span>
              <span className="font-stolzl">Type safety</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge-simba">Tailwind CSS</span>
              <span className="font-stolzl">Utility-first CSS</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge-simba">DaisyUI</span>
              <span className="font-stolzl">Component library</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="badge-simba">React Router</span>
              <span className="font-stolzl">Client-side routing</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contact CTA */}
      <div className="bg-simba-beige rounded-lg p-12 text-center">
        <h2 className="text-4xl font-druk uppercase mb-6 text-simba-red">
          Get In Touch
        </h2>
        <p className="text-xl font-stolzl mb-8 max-w-2xl mx-auto text-black">
          Want to learn more about Simba Beer? Follow us on social media or visit our merch store.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a href="https://merch.simbabeer.com/" target="_blank" rel="noopener noreferrer" className="btn-simba">
            Visit Merch Store
          </a>
          <a href="https://instagram.com/roarwithsimba" target="_blank" rel="noopener noreferrer" className="btn-simba-secondary">
            Follow on Instagram
          </a>
        </div>
      </div>
    </div>
  );
}

export default About;
