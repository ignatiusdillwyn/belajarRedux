import { INCREMENT, DECREMENT, ADD_NAME } from "./actionType";

const initialState = {
    count: 0,
    names: ['Alice', 'Bob', 'Charlie'],
};

const counterReducer = (state = initialState, action) => {
    switch (action.type) {
        case INCREMENT:
            console.log('state ', state)
            // console.log('state... ', ...state)
            console.log('Initial state', initialState)
            console.log('action ', action)
            // state.names.push('Andy');
            return { ...state, count: state.count + 1, names: [...state.names, 'Andy'] };
        case DECREMENT:
            return { ...state, count: state.count - 1 };
        default:
            return state;
    }
};

export default counterReducer;