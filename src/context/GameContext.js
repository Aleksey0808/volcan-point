import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [books, setBooks] = useState([]); 

  const [goals, setGoals] = useState({
    dailyPages: 20,   
    dailyTime: 30,   
  });

  useEffect(() => {
    const loadData = async () => {
      try {
        const savedBooks = await AsyncStorage.getItem('books');
        const savedGoals = await AsyncStorage.getItem('goals');

        if (savedBooks) setBooks(JSON.parse(savedBooks));
        if (savedGoals) setGoals(JSON.parse(savedGoals));
      } catch (e) {
        console.log('Error loading books/goals:', e);
      }
    };
    loadData();
  }, []);

  useEffect(() => {
    const saveData = async () => {
      try {
        await AsyncStorage.setItem('books', JSON.stringify(books));
        await AsyncStorage.setItem('goals', JSON.stringify(goals));
      } catch (e) {
        console.log('Error saving books/goals:', e);
      }
    };
    saveData();
  }, [books, goals]);

  const addBook = (item) => {
    const newBook = {
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      title: '',
      author: '',
      totalPages: 0,
      currentPage: 0,
      image: null,
      notes: '',
      status: false, 
      toRead: new Date().toISOString(),
      time: null,
      ...item,
    };
    setBooks(prev => [...prev, newBook]);
  };



  const updateBook = (id, updatedFields) => {
    setBooks(prev =>
      prev.map(book => (book.id === id ? { ...book, ...updatedFields } : book))
    );
  };

  const deleteBook = (id) => {
    setBooks(prev => prev.filter(book => book.id !== id));
  };

  const updateGoals = (newValues) => {
    setGoals(prev => ({ ...prev, ...newValues }));
  };

  const getAllBooks = () => books;
  const getGoals = () => goals;

  return (
    <GameContext.Provider
      value={{
        books,
        addBook,
        updateBook,
        deleteBook,
        getAllBooks,

        goals,
        updateGoals,
        getGoals,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);