
import { useState } from "react";

const useForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`);

    setFormData({
      name: "",
      email: "",
      message: ""
    });
  };

  return {
    formData,
    handleChange,
    handleSubmit
  };
};

export default useForm;
