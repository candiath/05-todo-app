
/**
 * 
 * @param {String} elementId 
 */
export const App = ( elementId ) => {

  // Cuando la función Ap() se llama
  (()=>{
    const app = document.createElement('div');
    app.innerHTML = '<h1>Hola mundo</h1>';
    document.querySelector(elementId).append( app );
  })();


}