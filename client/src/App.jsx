import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import './app.css'
import toast, { Toaster} from 'react-hot-toast';
import{ useEffect } from 'react';
import fetchUserDetails from './utils/fetchUserDetails';
import { setUserDetails } from './store/userSlice';
import { useDispatch } from 'react-redux'; 
import SummaryApi from "./common/SummaryApi";
import Axios from "./utils/Axios";
import { setAllCategory, setAllSubCategory } from './store/productSlice';

function App() {
  const dispatch = useDispatch()
  
  const fetchUser = async()=>{
    const userData = await fetchUserDetails()
    dispatch(setUserDetails(userData.data))
  }

  const fetchCategory = async()=>{
    try {
      const response = await Axios({
        ...SummaryApi.getCategory
      })

      const { data : responseData } = response

      if(responseData.success){
        console.log("responseData.data",responseData.data)
        dispatch(setAllCategory(responseData.data))
        //setCategoryData(responseData.data)
      }

    } catch (error) {
      
    }finally{

    }
  }
  
  const fetchSubCategory = async () => {
    try {
        const response = await Axios({ ...SummaryApi.getSubCategory })
        const { data: responseData } = response
        if (responseData.success) {
            dispatch(setAllSubCategory(responseData.data))
        }
    } catch (error) {}
}

  useEffect(()=>{
    fetchUser()
    fetchCategory()
    fetchSubCategory()
  },[])
  
  return (
    <>
      <Header />

      <main className="min-h-[78vh]">
        <Outlet />
      </main>

      <Footer />
    </>
  );
}

export default App;