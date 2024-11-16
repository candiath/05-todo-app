import todoStore, { Filters } from '../store/todo.store';
import html from './app.html?raw';
import { renderPending, renderTodos } from './use-cases';

const ElementIds = {
  TodoList: '.todo-list',
  newTodoInput: '#new-todo-input',
  ClearCompleted: '.clear-completed',
  TodoFilters: '.filtro',
  PendingCountLabel: '#pending-count'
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
    updatePendingCount();
    
  }

  const updatePendingCount = () => {
    renderPending(ElementIds.PendingCountLabel);
  }

  
  // Cuando la función Ap() se llama
  (()=>{
    const app = document.createElement('div');
    app.innerHTML = html;
    document.querySelector(elementId).append( app );
    displayTodos();
  })();

  // Referencias HTML
  const newDescriptionInput = document.querySelector( ElementIds.newTodoInput );
  const todoListUL = document.querySelector( ElementIds.TodoList );
  const clearCompletedBtn = document.querySelector( ElementIds.ClearCompleted );
  const filtersLIs = document.querySelectorAll( ElementIds.TodoFilters );

  // Listeners
  newDescriptionInput.addEventListener('keyup', (event) => {

    if (event.keyCode !== 13) return; 
    if (event.target.value.trim().length === 0) return;
    
    todoStore.addTodo( event.target.value );
    displayTodos();

    event.target.value = '';
  });

  todoListUL.addEventListener('click', (event) => {

    const element = event.target.closest('[data-id]');
    console.log(element.getAttribute('data-id'));
    todoStore.toggleTodo( element.getAttribute('data-id') );
    displayTodos();
    
  });

  todoListUL.addEventListener('click', (event) => {

    // const element = event.target;
    // console.log(element.getAttribute('data-id'));
    // ####todoStore.deleteTodo( element.getAttribute('data-id') );
    // displayTodos();
    const isDestroyer = event.target.className === 'destroy';
    const element = event.target.closest('[data-id]');
    if ( !element || !isDestroyer ) return;

    todoStore.deleteTodo(element.getAttribute('data-id'));
    displayTodos();
  });

  clearCompletedBtn.addEventListener('click', () => {
    const btn = event.target.className === 'clear-completed';
    if ( !btn ) return;
    todoStore.deleteCompleted();
    displayTodos();
  });

  filtersLIs.forEach( element => {

    element.addEventListener('click', (element) => {
      filtersLIs.forEach( el => el.classList.remove('selected'));
      element.target.classList.add('selected');

      switch (element.target.text){
        case 'Todos':
          todoStore.setFilter( Filters.All )
          break;
        case 'Pendientes':
          todoStore.setFilter( Filters.Pending )
          break;
        case 'Completados':
          todoStore.setFilter( Filters.Completed )
          break;
        }

        displayTodos();
    })
  })
}