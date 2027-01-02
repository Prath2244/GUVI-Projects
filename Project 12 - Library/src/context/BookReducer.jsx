import { ADD_BOOK, REMOVE_BOOK, EDIT_BOOK, SET_BOOKS } from './BookAction';

export default function BookReducer(state, action) {
  switch (action.type) {
    case SET_BOOKS:
      return action.payload;
    case ADD_BOOK:
      return [...state, action.payload];
    case REMOVE_BOOK:
      return state.filter(book => book.id !== action.payload);
    case EDIT_BOOK:
      return state.map(book => (book.id === action.payload.id ? action.payload : book));
    default:
      return state;
  }
}