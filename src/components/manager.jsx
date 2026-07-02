import React, { useRef, useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid';


const manager = () => {
    const [form, setform] = useState({ site: "", username: "", password: "" })
    const [passwords, setPasswords] = useState([])
    const ref = useRef()
    const passwordRef = useRef()

    useEffect(() => {
        const stored = JSON.parse(localStorage.getItem('passwords') || '[]')
        setPasswords(stored)
    }, [])

    const showpassword = () => {
        if (!passwordRef.current || !ref.current) return
        const isHidden = passwordRef.current.type === "password"
        // Toggle input type
        passwordRef.current.type = isHidden ? "text" : "password"
        // Toggle icon (use root-relative paths so bundler serves them correctly)
        ref.current.src = isHidden ? "/cross.svg" : "/eye.svg"
    }

    const savePassword = () => {
        if (!form.site || !form.username || !form.password) {
            alert('Please fill all fields before saving.')
            return
        }
        const newList = [...passwords, { ...form, id: uuidv4() }]
        setPasswords(newList)
        localStorage.setItem('passwords', JSON.stringify(newList))
        setform({ site: "", username: "", password: "" })
    }

    const deletePassword = (id) => {
        const newList = passwords.filter(p => p.id !== id)
        setPasswords(newList)
        localStorage.setItem('passwords', JSON.stringify(newList))
        setform({ site: "", username: "", password: "" })
    }

    const editPassword = (id) => {
        // Editing functionality can be implemented here
        const passwordToEdit = passwords.find(p => p.id === id)
        setform({ site: passwordToEdit.site, username: passwordToEdit.username, password: passwordToEdit.password })
    }

    const handleChange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }

    return (
        <>
            <div>
                <div className="absolute top-0 z-[-2] h-screen w-screen bg-green-50 bg-[radial-gradient(100%_50%_at_50%_0%,rgba(0,163,255,0.13)_0,rgba(0,163,255,0)_50%,rgba(0,163,255,0)_100%)]"></div>
            </div>

            <div className=" mycontainer p-4 pt-12 md:pt-20 lg:pt-28">
                <h1 className="text-4xl font-bold text-center">
                    <span className='text-green-500'> &lt;</span>
                    Pass
                    <span className='text-green-500'>OP/&gt;</span>
                </h1>
                <p className='text-green-700 text-lg text-center'>your password manager</p>

                <div className="text-black flex items-center flex-col p-4 gap-6">
                    <input value={form.site} onChange={handleChange} className='rounded-full border border-green-500 w-full p-4 py-1' type="text" placeholder='Enter website URL' name='site' id='site' />

                    <div className="flex flex-col md:flex-row w-full gap-6">
                        <div className="relative w-full">
                            <input value={form.username} onChange={handleChange} className='rounded-full border border-green-500 w-full p-4 py-1' type="text" placeholder='Enter username' name='username' id='username' />
                            <span className='absolute right-2 top-1 cursor-pointer'>
                                <img src="public/user.svg" alt="user" />
                            </span>
                        </div>
                        <div className="relative w-full">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} className='rounded-full border border-green-500 w-full p-4 py-1' type="password" placeholder='Enter password' name='password' id='password' />
                            <span className='absolute right-3 top-1 cursor-pointer' onClick={showpassword} role="button" aria-label="Toggle password visibility" title="Show / Hide password">
                                <img ref={ref} width={28} src="/eye.svg" alt="eye" />
                            </span>
                        </div>

                    </div>
                    <button onClick={savePassword} className='flex justify-center items-center bg-green-600 hover:bg-green-500 rounded-full p-2 w-fit gap-2 px-4 border border-green-900 text-white font-semibold cursor-pointer'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover"
                        >
                        </lord-icon>
                        Add Password</button>
                </div>
            </div>

            <div className="passwords">
                <h2 className="text-2xl font-bold text-center my-4">Saved Passwords</h2>
                {passwords.length === 0 ? (
                    <p className='text-center'>No passwords saved yet.</p>
                ) : (
                    <table className="mycontainer table-auto w-full rounded-md overflow-hidden mb-20">
                        <thead className="bg-green-900 text-white">
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwords.map((p) => (
                                <tr key={p.id}>
                                    <td className='text-center w-32 py-2 border border-white'><a href={p.site}>{p.site}</a></td>
                                    <td className='text-center w-32 py-2 border border-white'>{p.username}</td>
                                    <td className='text-center w-32 py-2 border border-white'>{p.password}</td>
                                    <td className='text-center w-32 py-2 border border-white'>
                                        <div className="flex justify-center items-center gap-1">
                                            <span className="cursor-pointer" onClick={() => editPassword(p.id)}>
                                                <img width={25} src="public/edit.svg" alt="edit" />
                                            </span>
                                            <span className="cursor-pointer" onClick={() => deletePassword(p.id)}>
                                                <img width={25} src="public/delete.svg" alt="delete" />
                                            </span>

                                        </div>

                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </>
    )
}

export default manager
