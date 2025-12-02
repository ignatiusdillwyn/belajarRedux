import { createStore } from 'redux';
import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './reducer';

const store = createStore(counterReducer);
console.log('store ', store);
// const store = configureStore({counterReducer});


export default store;