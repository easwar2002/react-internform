import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import { useState } from 'react';



function App() {

const [formData , setFormData]=useState({

  name: "",
  dob: "",
  gender: "",
  mobile: "",
  email: "",
  nationality: "",
  address: "",
  qualification: "",
  course: "",
  year: "",
  cgpa: "",
  skills: ""
});
   
const [data ,setData ] =useState([]);
const [editIndex, setEditIndex] = useState(null);


const handleChange = (e) =>{
  setFormData ({...formData,[e.target.name]: e.target.value

  });
};

const handleEdit = (index) => {
    setFormData(data[index]);
    setEditIndex(index);
  };

const handleDelete = (index) => {
  const filteredData = data.filter((_, i) => i !== index);
  setData(filteredData);
};

const handleSubmit = (e) => {
  e.preventDefault();

  if (editIndex !== null) {
    const updatedData = [...data];
    updatedData[editIndex] = formData;
    setData(updatedData);
    setEditIndex(null);
    alert(' Application Updated Successfully!');
  } else {
    setData([...data, formData]);
     alert(' Application Submitted Successfully!');
  }

  setFormData({
    name: "",
    dob: "",
    gender: "",
    mobile: "",
    email: "",
    nationality: "",
    address: "",
    qualification: "",
    course: "",
    year: "",
    cgpa: "",
    skills: ""
  });
};


  return (
    <div className="container mt-4 ">  

      <h2 className="text-center mb-4"> 
        Internship Application Form
      </h2>

      <div className="card p-4 shadow"> 
        <form onSubmit={handleSubmit}>
        <div className="row g-3">
          
            <div className="col-md-6">
            <label className="form-label mb-1">Full Name</label> 
            <input type="text" name="name" value={formData.name}  onChange={handleChange}  className="form-control" />
            </div>
           
          

          
          <div className="col-md-6">
            <label className="form-label mb-1">Date of Birth</label> 
            <input type="date"  name="dob" value={formData.dob}  onChange={handleChange}  className="form-control" />
          </div>

         
          <div className="col-md-6">
            <label className="form-label mb-1">Gender</label> 
            <select name="gender" value={formData.gender} onChange={handleChange} className="form-select">
              <option>Select Gender</option>
              <option>Male</option>
              <option>Female</option>
            </select>
          </div>

       
          <div className="col-md-6">
            <label className="form-label mb-1">Mobile</label> 
            <input type="text" name="mobile" value={formData.mobile}  onChange={handleChange}  className="form-control" />
          </div>

         
          <div className="col-md-6">
            <label className="form-label mb-1">Email</label> 
            <input type="email"  name="email" value={formData.email}  onChange={handleChange}  className="form-control" />
          </div>

        
          <div className="col-md-6">
            <label className="form-label mb-1">Nationality</label> 
            <input type="text"  name="nationality" value={formData.nationality}  onChange={handleChange}  className="form-control" />
          </div>

          
          <div className="col-md-6">
            <label className="form-label mb-1">Address</label> 
            <textarea name="address" value={formData.address}  onChange={handleChange}  className="form-control" rows="3"></textarea>
          </div>

       
          <div className="col-md-6">
            <label className="form-label">Qualification</label> 
            <input type="text" name="qualification" value={formData.qualification}  onChange={handleChange}  className="form-control" />
          </div>

          
          <div className="col-md-6">
            <label className="form-label mb-1">Course</label> 
            <input type="text" name="course" value={formData.course}  onChange={handleChange}  className="form-control" />
          </div>

          
          <div className="col-md-6 ">
            <label className="form-label mb-1">Year</label> 
            <input type="text" name="year" value={formData.year}  onChange={handleChange}  className="form-control" />
          </div>

          
          <div className="col-md-6">
            <label className="form-label mb-1">CGPA</label> 
             <input type="text"name="cgpa" value={formData.cgpa}  onChange={handleChange}  className="form-control" />
          </div>

         
          <div className="col-md-6">
            <label className="form-label mb-1">Technical Skills</label> 
            <input type="text" name="skills" value={formData.skills}  onChange={handleChange}  className="form-control" />
          </div>

        </div>
       
        <button  type="submit" className="btn btn-success w-100 mt-4">
          {editIndex !== null ? "Update Application" : "Submit Application"}
        </button>
        </form>
      </div>
      <div className="mt-5">
  <h4 className="text-center mb-3">Submitted Applications</h4>

  <div className="table-responsive">
    <table className="table table-bordered table-striped">
      <thead className="table-dark">
        <tr>
          <th>Name</th>
          <th>DOB</th>
          <th>Gender</th>
          <th>Mobile</th>
          <th>Email</th>
          <th>Actions</th>
        </tr>
      </thead>

      <tbody>
        {data.length === 0 ? (
          <tr>
            <td colSpan="6" className="text-center">
              No Data Found
            </td>
          </tr>
        ) : (
          data.map((item, index) => (
            <tr key={index}>
              <td>{item.name}</td>
              <td>{item.dob}</td>
              <td>{item.gender}</td>
              <td>{item.mobile}</td>
              <td>{item.email}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => handleEdit(index)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  </div>
</div>
    </div>
         
      
  );
}

export  default App;