import React, { createContext, useReducer, useEffect } from 'react';
import BookReducer from './BookReducer';
import { SET_BOOKS } from './BookAction';

export const BookContext = createContext();

export const BookProvider = ({ children }) => {
  const [books, dispatch] = useReducer(BookReducer, []);

  // Data Persistence: Load initial data on mount
  useEffect(() => {
    const localData = localStorage.getItem('books');
    if (localData) {
      dispatch({ type: SET_BOOKS, payload: JSON.parse(localData) });
    }
  }, []);

  // Data Persistence: Save to local storage whenever books array changes
  useEffect(() => {
    localStorage.setItem('books', JSON.stringify(books));
  }, [books]);

  return (
    <BookContext.Provider value={{ books, dispatch }}>
      {children}
    </BookContext.Provider>
  );
};