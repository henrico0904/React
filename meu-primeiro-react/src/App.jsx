import Header from "./components/Header";
import Footer from "./components/Footer";
import BotaoContador from "./components/BotaoContador";
import Prato from "./components/Prato";
import Bebidas from "./components/Bebidas";
function App() {
  return (
    <>
      <Header />

      <div>
        <h1>Hello World</h1>
        <p>Editando o App.js</p>
      </div>

      <div>
        <h2>Testando Novos elementos</h2>
      </div>
      <BotaoContador />
      <Prato />
      <Bebidas />
      <Footer />
    </>
  );
}  

export default App;
