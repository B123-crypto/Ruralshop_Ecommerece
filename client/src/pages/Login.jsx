import React, { useState } from 'react';
import { FaRegEyeSlash, FaRegEye } from 'react-icons/fa6';
import toast from 'react-hot-toast';
import Axios from '../utils/Axios';
import SummaryApi from '../Common/SummaryApi';
import AxiosToastError from '../utils/AxiosToastError';
import { Link, useNavigate } from 'react-router-dom';
import fetchUserDetails from '../utils/fetchUserDetails';
import { useDispatch } from 'react-redux';
import { setUserDetails } from '../store/userSlice';

const Login = () => {
  const [data, setData] = useState({
    email: '',
    password: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validValue = Object.values(data).every((el) => el);

  const handleSubmit = async (e) => {
    e.preventDefault()

    // 👉 Show loading toast
    const toastId = toast.loading("Logging in...")

    try {
        const response = await Axios({
            ...SummaryApi.login,
            data: data
        })

        if (response.data.error) {
            toast.error(response.data.message, { id: toastId })
        }

        if (response.data.success) {
    toast.success("Login Successful 🎉", { id: toastId })

    const { accesstoken, refreshToken } = response.data.data

    localStorage.setItem('accesstoken', accesstoken)
    localStorage.setItem('refreshToken', refreshToken)

    const userDetails = await fetchUserDetails()

    dispatch(setUserDetails(userDetails.data))

    // ✅ store userId
    localStorage.setItem('userId', userDetails.data._id)

    setData({
        email: "",
        password: "",
    })

    navigate("/")
}

    } catch (error) {
        toast.error("Invalid credentials ❌", { id: toastId })
        AxiosToastError(error)
    }
}

  return (
    <section className='w-full container mx-auto px-2'>
      <div className='bg-white my-4 w-full max-w-lg mx-auto rounded p-7'>
        <form className='grid gap-4 py-4' onSubmit={handleSubmit}>
          {/* Email */}
          <div className='grid gap-1'>
            <label htmlFor='email'>Email :</label>
            <input
              type='email'
              id='email'
              className='bg-blue-50 p-2 border rounded outline-none focus:border-primary-200'
              name='email'
              value={data.email}
              onChange={handleChange}
              placeholder='Enter your email'
            />
          </div>

          {/* Password */}
          <div className='grid gap-1'>
            <label htmlFor='password'>Password :</label>
            <div className='bg-blue-50 p-2 border rounded flex items-center focus-within:border-primary-200'>
              <input
                type={showPassword ? 'text' : 'password'}
                id='password'
                className='w-full outline-none'
                name='password'
                value={data.password}
                onChange={handleChange}
                placeholder='Enter your password'
              />
              <div
                onClick={() => setShowPassword((prev) => !prev)}
                className='cursor-pointer'
              >
                {showPassword ? <FaRegEye /> : <FaRegEyeSlash />}
              </div>
            </div>
            <Link to={'/forgot-password'} className='block ml-auto hover:text-primary-200'>
              Forgot password ?
            </Link>
          </div>

          {/* Button */}
          <button
            disabled={!validValue}
            className={`${
              validValue ? 'bg-green-800 hover:bg-green-700' : 'bg-gray-500'
            } text-white py-2 rounded font-semibold my-3 tracking-wide`}
          >
            Login
          </button>
        </form>

        <p>
          Don't have account?{' '}
          <Link to={'/register'} className='font-semibold text-green-700 hover:text-green-800'>
            Register
          </Link>
        </p>
      </div>
    </section>
  );
};

export default Login;