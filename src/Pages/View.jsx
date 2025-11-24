import useAppStore from '@/store/useAppStore'
import React from 'react'
import { Link } from 'react-router-dom';

function View() {
    const { profile, todoList } = useAppStore()
    return (
        <div className='p-9 flex flex-col gap-4'>
            <h1 className='text-3xl'>My Profile</h1>
            <div>
                <h5>Name: {profile.name}</h5>
                <h5>Age: {profile.age}</h5>

            </div>


            <h2 className='text-2xl'>To do list</h2>
            <div className='flex flex-col gap-2'>
                {todoList.map((item, i) => (
                    <span key={i}>   {`${i + 1}- ` + item}</span>
                ))}
            </div>
            <Link to='/edit' className='rounded-2xl bg-blue-50 p-2 self-start'> Edit profile Link</Link>

        </div>
    )
}

export default View