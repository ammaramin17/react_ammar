/* eslint-disable react/no-unescaped-entities */
import { useState } from 'react';
import './FeedbackForm.css'; // Import CSS for styling

const FeedbackForm = () => {
  const [formData,setFormData]=useState({name:'',email:'',feedback:'',rating:''})
  
  const handeChange=(event)=>{
    const {name,value}=event.target;
    setFormData({
      ...formData,[name]:value
    })
  }
  const handeSubmit=(event)=>{
    event.preventDefault();
    const confirmationMessage = `
      Name: ${formData.name}
      Email: ${formData.email}
      Feedback: ${formData.feedback}
      Rating: ${formData.rating}
    `;
    const isConfirmed = window.confirm(`Please confirm your details:\n\n${confirmationMessage}`);
    if (isConfirmed){
      console.log('Submiting feedback: ',formData);
      setFormData({name:'',email:'',feedback:'',rating:''})
      alert("Thanks for the feedback :)")
    }

  }

  return (
    <>
    <nav>
    Tell Us What You Think
    </nav>
      <form className="feedback-form" onSubmit={(e)=>handeSubmit(e)}>
        <h2>We'd Love to Hear From You!</h2>
        <p>Please share your feedback with us.</p>
        <input type="text" name="name" placeholder='Your Name' value={formData.name} onChange={(e)=>handeChange(e)}/>
        <input type="email" name="email" placeholder='Your Email' value={formData.email} onChange={(e)=>handeChange(e)}/>
        <textarea name="feedback" placeholder="Your Feedback" value={formData.feedback} onChange={(e)=>handeChange(e)}></textarea>
        <p>Rate Us:</p>
        <input type="radio" name="rating" value="1" onChange={(e)=>handeChange(e)}/> 1 <br/>
        <input type="radio" name="rating" value="2" onChange={(e)=>handeChange(e)}/> 2<br/>
        <input type="radio" name="rating" value="3" onChange={(e)=>handeChange(e)}/> 3<br/>
        <input type="radio" name="rating" value="4" onChange={(e)=>handeChange(e)}/> 4<br/>
        <input type="radio" name="rating" value="5" onChange={(e)=>handeChange(e)}/> 5<br/>
        <button type='submit'>Submit Feedback</button>
        
      </form>
    </>
  );
};

export default FeedbackForm;
