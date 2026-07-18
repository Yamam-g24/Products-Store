import {useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {signUpUserData} from '../services/api';

const Signup = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setLoading(true);
    setError(null);
    try {
        await signUpUserData({ username, email, password });
      navigate('/login');
    } catch (error) {
      setError('failed to create account, please try again');
    } finally {
      setLoading(false);
    }
    };
    return (
        <>
        <div className='mx-10 sm:mx-auto max-w-md p-4 mt-5 border bg-gray-200 shadow-md rounded-lg '>
          <h2 className='text-2xl font-bold mb-10 mt-0 text-blue-950'>Sign Up</h2>
          <form onSubmit={handleSubmit}>
            <div className='mb-'>
              <label className='block text-gray-700 font-bold mb-2'>
               Username
              </label>
              <input
                type='text'
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                required
              />
            </div>
            <div className='mb-4'>
              <label htmlFor='email' className='block text-gray-700 font-bold mb-2'>
               Email
              </label>
              <input
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                required
              />
            </div>
            <div className='mb-4'>
              <label htmlFor='password' className='block text-gray-700 font-bold mb-2'>
            Password
              </label>
              <input
                type='password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className='shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline'
                required
              />
            </div>
            {error && (
              <div className='bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4'>
                {error}
              </div>
            )}
            <button
              type='submit'
              className='mx-auto flex my-10 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded'
            >
              {loading ? 'Signing up...' : ' Sign Up'}
            </button>
          </form>
          <p className='text-center text-sm text-gray-600'>
             Do you have an account?
            <span className='text-blue-500 hover:underline cursor-pointer ml-1 text-sm'
                onClick={() => navigate('/login')}> Log in
                </span>           
          </p>
        </div>
        </>
    );
};
export default Signup;