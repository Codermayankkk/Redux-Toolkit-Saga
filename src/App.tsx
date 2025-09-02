import { useDispatch } from 'react-redux';
import './App.css';
import type { AppDispatch } from './store/configStore';
import { getPostsRequest } from './store/slices/getPostsSlice';

function App() {
  const dispatch = useDispatch<AppDispatch>();

  const handleGetData = () => {
    dispatch(getPostsRequest({payload: null, callback: (status: number, response: any) => {
      if (status === 200) {
        console.log("response --", response);
      } else {
        console.log("error message");
      }
    }}));
  }
  return(
    <>
      <button onClick={handleGetData} className='px-[25px] bg-[#ACACAC] rounded-[4px]'>Click here to call API</button>
    </>
  )
}

export default App
