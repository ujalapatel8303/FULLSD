import React from 'react'

const App = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(formData);
  };

  return (
    <div>
      <form action="" onSubmit={handleSubmit}>
        <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} />
        <br />
        <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} />
        <br />
        <input type="password" name="password" placeholder="Enter your password" value={formData.password} onChange={handleChange} />
        <br />
        <button type="submit">registration</button>
      </form>
    </div>
  )
}

export default App
