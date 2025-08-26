import React from 'react';

function App() {
  const handleNavigation = (page) => {
    console.log(`Navigation vers: ${page}`);
    // TODO: Implémenter la navigation avec React Router plus tard
  };

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#3caf5dff' }}>
      {/* Contenu principal */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-8 -mt-16">
        {/* Container des boutons moderne */}
        <div className="flex items-center justify-center space-x-60 ">
          {/* Bouton 1 - PARIER */}
          <button 
            onClick={() => handleNavigation('parier')}
            className="group relative w-48 h-48 bg-white hover:bg-gray-50 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl overflow-hidden"
          >
            {/* Effet de brillance au hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            
            <span className="relative z-10 text-2xl font-bold text-black tracking-wide">
              PARIER
            </span>
          </button>

          {/* Bouton 2 - ESPIONNER */}
          <button 
            onClick={() => handleNavigation('espionner')}
            className="group relative w-48 h-48 bg-white hover:bg-gray-50 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl overflow-hidden"
          >
            {/* Effet de brillance au hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            
            <span className="relative z-10 text-2xl font-bold text-black tracking-wide">
              ESPIONNER
            </span>
          </button>

          {/* Bouton 3 - DATA */}
          <button 
            onClick={() => handleNavigation('data')}
            className="group relative w-48 h-48 bg-white hover:bg-gray-50 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-xl overflow-hidden"
          >
            {/* Effet de brillance au hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gray-100/50 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
            
            <span className="relative z-10 text-2xl font-bold text-black tracking-wide">
              DATA
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;