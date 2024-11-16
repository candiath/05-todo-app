import {Todo} from '../todos/models/todo.models'

export const Filters = {
  All: 'all', 
  Completed: 'completed',
  Pending: 'pending'
}


const state = {
  todos: [
    new Todo('Piedra del alma'),
    new Todo('Piedra del infinito'),
    // new Todo('Piedra del tiempo'),
    // new Todo('Piedra del poder'),
    // new Todo('Piedra del campo'),
  ],
  filter: Filters.All,
}

const initStore = () => {
  // console.log(state);
  loadStore();
  console.log('InistStore 🥑');
  
}

const loadStore = () => {
  if( !localStorage.getItem('state') ) return;

    const { todos = [], filter = Filters.All } = JSON.parse( localStorage.getItem('state') );
    state.todos = todos;
    state.filter = filter;
  
  
}

const saveStateToLocalStorage = () =>{
  localStorage.setItem('state', JSON.stringify(state) );
}

const getTodos = ( filter = Filters.All ) => {
    
  switch( filter ) {
      case Filters.All:
          return [...state.todos];
      
      case Filters.Completed:
          return state.todos.filter( todo => todo.done );

      case Filters.Pending:
          return state.todos.filter( todo => !todo.done );

      default:
          throw new Error(`Option ${ filter } is not valid.`);
  }
}


const addTodo = ( description ) => {
  if ( !description ) throw new Error('Description is required');
  state.todos.push( new Todo(description) );

  saveStateToLocalStorage();
}

/**
 * 
 * @param {String} todoId todo identifier
 */
const toggleTodo = ( todoId ) => {
    
    state.todos = state.todos.map( todo => {
        if( todo.id === todoId ) {
            todo.done = !todo.done;
        }
        return todo;
    });

    saveStateToLocalStorage();
}

const deleteTodo = ( todoId ) => {
  state.todos = state.todos.filter( todo => todo.id !== todoId  );
  saveStateToLocalStorage();
}

const deleteCompleted = () => {
  state.todos = state.todos.filter( todo => !todo.done );
  saveStateToLocalStorage();
}


/**
 * 
 * @param {Filters} newFilter 
 */
//! objects.keys ver como validar el filtro con el enum
const setFilter = ( newFilter = Filters.All ) => {
  state.filter = newFilter;
  saveStateToLocalStorage();
}


const getCurrentFilter = () => {
  return state.filter;
}


export default {
  addTodo,
  getTodos,
  deleteCompleted,
  deleteTodo,
  getCurrentFilter,
  initStore,
  loadStore,
  setFilter,
  toggleTodo,
}