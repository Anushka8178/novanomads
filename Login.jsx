import React from 'react';
import { useAppContext } from '../context/AppContext';
import Cookies from 'js-cookie';


const Login = () => {

  const {setShowUserLogin,setUser} = useAppContext();

  const [state, setState] = React.useState('login');
  const [data, setData] = React.useState({
    name: '',
    email: '',
    password: '',
  });

  const onChangeHandler = (e) => {
    setData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    const userData = ({
        email:"test@haritha.dev",
        name:"haritha",
    })
    setUser(userData);
    Cookies.set('user', JSON.stringify(userData), { expires: 7 });
    setShowUserLogin(false)

  };

  return (
    <div onClick={()=>setShowUserLogin(false)}className='fixed inset-0 z-30 flex items-start justify-center pt-30 text-sm text-gray-600 bg-black/50'>
    <form
    onClick={(e)=>e.stopPropagation()}
      onSubmit={onSubmitHandler}
      className="w-full sm:w-[350px] text-center border border-zinc-300 rounded-2xl px-8 bg-white shadow-md"
    >
      <h1 className="text-zinc-900 text-3xl mt-10 font-medium">
        {state === 'login' ? 'Login' : 'Register'}
      </h1>
      <p className="text-zinc-500 text-sm mt-2 pb-6">
        Please {state === 'login' ? 'sign in' : 'sign up'} to continue
      </p>

      {state !== 'login' && (
        <div className="flex items-center w-full mt-4 bg-white border border-zinc-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-zinc-500"
            viewBox="0 0 24 24"
          >
            <path d="M20 21a8 8 0 0 0-16 0" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <input
            type="text"
            placeholder="Name"
            className="bg-transparent text-zinc-700 placeholder-zinc-500 outline-none text-sm w-full h-full"
            name="name"
            value={data.name}
            onChange={onChangeHandler}
            required
          />
        </div>
      )}

      <div className="flex items-center w-full mt-4 bg-white border border-zinc-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-zinc-500"
          viewBox="0 0 24 24"
        >
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
        <input
          type="email"
          placeholder="Email id"
          className="bg-transparent text-zinc-700 placeholder-zinc-500 outline-none text-sm w-full h-full"
          name="email"
          value={data.email}
          onChange={onChangeHandler}
          required
        />
      </div>

      <div className="flex items-center mt-4 w-full bg-white border border-zinc-300 h-12 rounded-full overflow-hidden pl-6 gap-2">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-zinc-500"
          viewBox="0 0 24 24"
        >
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>
        <input
          type="password"
          placeholder="Password"
          className="bg-transparent text-zinc-700 placeholder-zinc-500 outline-none text-sm w-full h-full"
          name="password"
          value={data.password}
          onChange={onChangeHandler}
          required
        />
      </div>

      <div className="mt-5 text-left">
        <a className="text-sm text-indigo-500 hover:underline" href="#">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        className="mt-2 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
      >
        {state === 'login' ? 'Login' : 'Create Account'}
      </button>

      <p className="text-zinc-500 text-sm mt-3 mb-11">
        {state === 'login'
          ? "Don't have an account? "
          : 'Already have an account? '}
        <button
          type="button"
          className="text-indigo-500 hover:underline"
          onClick={() =>
            setState((prev) => (prev === 'login' ? 'register' : 'login'))
          }
        >
          {state === 'login' ? 'Register' : 'Login'}
        </button>
      </p>
    </form>
    </div>
  );
};

export default Login;
