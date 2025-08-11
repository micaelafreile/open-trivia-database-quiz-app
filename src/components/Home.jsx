















import { useState } from 'react';
import Question from './question';

function Home() {

    const [formData, setFormData] = useState(
      {
        userName: '',
        difficulty: '',
        category: '',
    }
  );

    const handleChange = (event) => {
      const { name, value } = event.target;

      // Step 3: Update the corresponding key in the state object
      setFormData((prevState) => ({
        ...prevState, // Keep the existing form data
        [name]: value, // Update the key corresponding to the input's name attribute
      }));
    };

  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();

    // Form validation
    const validateForm = async (event) => {
        //event.preventDefault(); // Prevent default form submission

        if (formData.userName?.trim() === '' || formData.category?.trim() === '' || formData.difficulty?.trim() === '') {
            setSuccess('');
            setError('Category, name, and difficulty are required');
            return false;
        }
        setSuccess('Great! Loading questions..');
        setError('');
              
        //return true;
    };

    if (!validateForm()) {
      return; // If validation fails, exit
    }
  };

  return (
    <div>
      <h1>Open trivia options</h1>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="userName">First name:</label><br />
          <input
            type="text"
            id="userName"
            name="userName"
            value={formData.userName}
            onChange={handleChange}
            placeholder="Enter your first name"
          />
        </div>

        <div>
          <label>Category:</label><br />
          <select name="category" value={formData.category} onChange={handleChange}>
            <option value="">--Select a Category--</option>
            <option value="9">General Knowledge</option>
            <option value="21">Sports</option>
            <option value="22">Geography</option>
            <option value="23">History</option>
          </select>
        </div>

        <div>
          <label>Difficulty:</label><br />
          <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
            <option value="">--Select Difficulty--</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
        </div><br />

        <button type="submit">Start!</button>
      
      </form>
            {/* Display validation error or success message */}
            {error && <div style={{ color: 'red' }}>{error}</div>}
            {success && <div style={{ color: 'green', paddingTop:'20px'}}>{success}<Question choices={formData}/></div>}
    </div>
  );
}

export default Home;

















// import { useState } from 'react';
// import Question from './question';

// function Home() {

//     const [formData, setFormData] = useState(
//       {
//         userName: '',
//         difficulty: '',
//         category: '',
//     }
//   );

//     const handleChange = (event) => {
//       const { name, value } = event.target;

//       // Step 3: Update the corresponding key in the state object
//       setFormData((prevState) => ({
//         ...prevState, // Keep the existing form data
//         [name]: value, // Update the key corresponding to the input's name attribute
//       }));
//     };

//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     // Form validation
//     const validateForm = async (event) => {
//         //event.preventDefault(); // Prevent default form submission

//         if (formData.userName?.trim() === '' || formData.category?.trim() === '' || formData.difficulty?.trim() === '') {
//             setSuccess('');
//             setError('Category, name, and difficulty are required');
//             return false;
//         }
//         setSuccess('Great! Loading questions..');
//         setError('');
              
//         //return true;
//     };

//     if (!validateForm()) {
//       return; // If validation fails, exit
//     }
//   };

//   return (
//     <div>
//       <h1>Open trivia options</h1>
//       <form onSubmit={handleSubmit}>
//         <div>
//           <label htmlFor="userName">First name:</label><br />
//           <input
//             type="text"
//             id="userName"
//             name="userName"
//             value={formData.userName}
//             onChange={handleChange}
//             placeholder="Enter your first name"
//           />
//         </div>

//         <div>
//           <label>Category:</label><br />
//           <select name="category" value={formData.category} onChange={handleChange}>
//             <option value="">--Select a Category--</option>
//             <option value="9">General Knowledge</option>
//             <option value="21">Sports</option>
//             <option value="22">Geography</option>
//             <option value="23">History</option>
//           </select>
//         </div>

//         <div>
//           <label>Difficulty:</label><br />
//           <select name="difficulty" value={formData.difficulty} onChange={handleChange}>
//             <option value="">--Select Difficulty--</option>
//             <option value="easy">Easy</option>
//             <option value="medium">Medium</option>
//             <option value="hard">Hard</option>
//           </select>
//         </div><br />

//         <button type="submit">Start!</button>
      
//       </form>
//             {/* Display validation error or success message */}
//             {error && <div style={{ color: 'red' }}>{error}</div>}
//             {success && <div style={{ color: 'green', paddingTop:'20px'}}>{success}<Question choices={formData}/></div>}
//     </div>
//   );
// }

// export default Home;

