import todoStore from '../store/todo.store';
import html from './app.html?raw';
import { renderTodos } from './use-cases';

const ElementIds = {
  TodoList: '.todo-list',
}



/**
 * 
 * @param {String} elementId 
 */
export const App = ( elementId ) => {


  const displayTodos = () => {
    const todos = todoStore.getTodos( todoStore.getCurrentFilter() );
    console.log(todos);

    renderTodos( ElementIds.TodoList, todos );
    
  }

  
  // Cuando la función Ap() se llama
  (()=>{
    const app = document.createElement('div');
    app.innerHTML = html;
    document.querySelector(elementId).append( app );
    displayTodos();
  })();


}