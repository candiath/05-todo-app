import { Todo } from "../models/todo.models";


/**
 * 
 * @param {Todo} todo 
 */
export const createTodoHTML = ( todo ) => {
  if ( !todo ) throw new Error('todo is required');

  // <li class="${(todo.done) ? 'completed' : ''}" data-id="${todo.id}">
  const html = `
                <div class="view">
                    <input class="toggle" type="checkbox" ${(todo.done)? 'checked':''}>
                    <label>${todo.description}</label>
                    <button class="destroy"></button>
                </div>
                <input class="edit" value="Create a TodoMVC template">`;

  const liElement = document.createElement('li');
  liElement.innerHTML = html;
  liElement.setAttribute('data-id', todo.id);
  if (todo.done) 
    liElement.classList.add('completed');
  
  
  return liElement;
}