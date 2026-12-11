function App() {
  return (
    <div>
      <Header />
      <Navbar />
      <About />
      <Education />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
