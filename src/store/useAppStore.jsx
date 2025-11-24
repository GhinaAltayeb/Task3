import { create } from "zustand";

const data = JSON.parse(localStorage.getItem('data')) || {}

const useAppStore = create((set) => ({
    profile: data.profile || { name: "", age: "" },

    todoList: data.todoList || [],

    setProfile: (data) => {
        set((state) => {
            const profile = { ...state.profile, ...data }
            localStorage.setItem('data', JSON.stringify({ ...state, profile }))
            return { profile }
        })
    },

    setTodoList: (data) => {
        set((state) =>{
            const newState = {...state , todoList:[...state.todoList , data]}
            localStorage.setItem('data', JSON.stringify(newState))
            return newState
        })
    }
}))

export default useAppStore


// import { create } from "zustand";

// const useCounterStore = create((set) => ({
//     count: 0,
//     profile: { name: "", age: "" },
//     todo: [],
//     setProfile: (data) => set((state) => ({ profile: { ...state.profile, ...data } })),
//     setTodo: (todo) => set((state) => ({ todo: [...state.todo, todo] })),
//     increase: () => set((state) => ({ count: state.count + 1 })),
//     decrease: () => set((state) => ({ count: state.count - 1 }))
// }))

// export default useCounterStore