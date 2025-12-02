import { INCREMENT, DECREMENT, ADD_NAME } from "./actionType";

export const increment = () => ({
    type: INCREMENT,
});

export const decrement = () => ({
    type: DECREMENT,
});

export const addName = (name) => ({
    type: ADD_NAME,
    payload: name,
});