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
            return { ...state, count: state.count + 1 };
        case DECREMENT:
            return { ...state, count: state.count - 1 };
        case ADD_NAME:
            console.log('action ', action)
            return { ...state, names: [...state.names, action.payload] };
        default:
            return state;
    }
};

export default counterReducer;