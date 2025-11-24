import useAppStore from '@/store/useAppStore'
import React, { useState } from 'react'
import { Link } from 'react-router-dom';

function Edit() {
    const { profile, todoList, setProfile, setTodoList } = useAppStore()
    const [todoInput, setTodoInput] = useState("");
    return (
        <div className='p-9 flex flex-col gap-4'>
            <h1 className='text-3xl'>Edit Profile</h1>
            <div>
                <input
                    type='text'
                    placeholder='name'
                    value={profile.name}
                    onChange={(e) => setProfile({ name: e.target.value })}
                />

                <input
                    type="number"
                    placeholder="age"
                    value={profile.age}
                    onChange={(e) => setProfile({ age: e.target.value })}
                />
            </div>

            <div>
                <input
                    placeholder="todo item"
                    value={todoInput}
                    onChange={(e) => setTodoInput(e.target.value)}
                />
                <button
                    onClick={() => {
                        if (todoInput !== "") {
                            setTodoList(todoInput)
                            setTodoInput("")
                        }
                    }}
                >
                    Add
                </button>
            </div>
            
            <h2 className='text-2xl'>To do list</h2>
            <div className='flex flex-col gap-2'>
                {todoList.map((item, i) => (
                    <span key={i}>   {`${i + 1}- ` + item}</span>
                ))}
            </div>
            <Link to='/profile' className='rounded-2xl bg-blue-50 p-2 self-start'> My profile Link</Link>
        </div>
    )
}

export default Edit