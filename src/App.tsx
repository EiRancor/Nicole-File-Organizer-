import "./App.css";

function App() {
  return (
    <div className="h-screen bg-slate-900 flex items-center justify-center">
      <div className="bg-slate-800 p-8 rounded-xl shadow-2xl border border-slate-700">
        <h1 className="text-3xl font-bold text-blue-400">
          Manager Iniciado! 🚀
        </h1>
        <p className="text-slate-400 mt-2">
          Se você está vendo isso com as cores certas, o Tailwind está funcionando.
        </p>
        <button className="mt-6 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors">
          Começar Projeto
        </button>
      </div>
    </div>
  );
}

export default App;