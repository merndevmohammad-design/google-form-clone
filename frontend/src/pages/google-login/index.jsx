import { useState } from 'react';
import GoogleSvg from '../../assets/GoogleSvg';
import InputEmail from '../../components/forms/InputEmail';
import InputPassword from '../../components/forms/InputPassword';
import { validateLoginForm } from '../../validations/loginValidation';
import axios from 'axios';

const GoogleLogin = () => {

  const [loading, setLoading] = useState(false);
const [message, setMessage] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });


  const [errors, setErrors] = useState({});

const handleChange = (field) => (e) => {
  const value = e.target.value; 

  setFormData((prev) => ({
    ...prev,
    [field]: value,
  }));

  if (errors[field]) {
    setErrors((prev) => {
      const updated = { ...prev };
      delete updated[field];
      return updated;
    });
  }
};


const handleSubmit = async (e) => {
  e.preventDefault();

  const validationErrors = validateLoginForm(formData);
  setErrors(validationErrors);

  if (Object.keys(validationErrors).length > 0) return;

  try {
    setLoading(true);
    setMessage('');

   // 1 second ka artificial delay diya gaya hai loading experience show karne ke liye, 
// because API endpoint locally run ho raha hai aur instantly respond karta hai.
    const delay = new Promise((resolve) =>
      setTimeout(resolve, 1000)
    );


    const [response] = await Promise.all([
      axios.post('http://localhost:5000/submit-form', {
        email: formData.email,
        password: formData.password,
      }),
      delay,
    ]);

    setMessage(response.data.message);

    setFormData({
      email: '',
      password: '',
    });

  } catch (error) {
    if (error.response) {
      setMessage(error.response.data.message);
    } else {
      setMessage('Something went wrong.');
    }
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="w-full   bg-secondary  md:bg-transparent    h-full sm:h-screen flex justify-center items-center">
      <div className=" bg-secondary w-full md:w-[80%] lg:w-[70%] h-full  md:h-[400px] rounded-[28px]  px-10">
            <div className={`progress-wrapper ${loading ? 'active' : ''}`}>
  <div className="progress-bar"></div>
</div>
        <div className=' w-full flex flex-col  h-full gap-6 sm:flex-row sm:gap-2 py-10 '>
         {/* Left side */}
        <div className=" w-full sm:w-1/2 flex flex-col gap-5">
          <GoogleSvg />
          <h2 className=" text-[34px] md:text-4xl">Sign in</h2>
          <p className="font-normal tracking-normal leading-[1.5] text-[15px] md:text-base text-[#e3e3e3]">
           {message || 
  "with your Google Account to continue to Gmail. This account will be available to other Google apps in the browser."
}
          </p>
        </div>

        {/* Right side */}
        <div className=" w-full sm:w-1/2 h-full flex flex-col gap-4 justify-center">
          <InputEmail value={formData.email} onChange={handleChange('email')} error={errors.email} />
          <InputPassword value={formData.password} onChange={handleChange('password')} error={errors.password} />

          <div className="w-full flex justify-end   pt-8 ">
            <div
              className="w-fit     cursor-pointer px-3.5 text-sm flex justify-center items-center font-medium text-[#062E6F] rounded-[20px] h-[40px] bg-[#A8C7FA]
                         hover:bg-[#8bb0f0] transition-colors duration-300"
              onClick={handleSubmit}
            >
              Submit
            </div>
          </div>
        </div>

        </div>
       
      </div>
    </div>
  );
};

export default GoogleLogin;
