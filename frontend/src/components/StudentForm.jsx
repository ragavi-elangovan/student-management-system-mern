// import { useState } from "react";
// import API from "../services/studentService";

// function StudentForm({ fetchStudents }) {
//   const [student, setStudent] = useState({
//     name: "",
//     registerNumber: "",
//     department: "",
//     year: "",
//     email: "",
//     phone: ""
//   });

//   const handleChange = (e) => {
//     setStudent({
//       ...student,
//       [e.target.name]: e.target.value
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       await API.post("/students", student);

//       alert("Student Added Successfully");

//       setStudent({
//         name: "",
//         registerNumber: "",
//         department: "",
//         year: "",
//         email: "",
//         phone: ""
//       });

//       fetchStudents();

//     } catch (error) {
//       console.log(error);
//       alert("Error adding student");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>

//       <input
//         type="text"
//         name="name"
//         placeholder="Name"
//         value={student.name}
//         onChange={handleChange}
//       />

//       <input
//         type="text"
//         name="registerNumber"
//         placeholder="Register Number"
//         value={student.registerNumber}
//         onChange={handleChange}
//       />

//       <input
//         type="text"
//         name="department"
//         placeholder="Department"
//         value={student.department}
//         onChange={handleChange}
//       />

//       <input
//         type="number"
//         name="year"
//         placeholder="Year"
//         value={student.year}
//         onChange={handleChange}
//       />

//       <input
//         type="email"
//         name="email"
//         placeholder="Email"
//         value={student.email}
//         onChange={handleChange}
//       />

//       <input
//         type="text"
//         name="phone"
//         placeholder="Phone"
//         value={student.phone}
//         onChange={handleChange}
//       />

//       <button type="submit">
//         Add Student
//       </button>

//     </form>
//   );
// }

// export default StudentForm;
import { useState, useEffect } from "react";
import { FaUserPlus } from "react-icons/fa";
import { toast } from "react-hot-toast";
import API from "../services/studentService";

function StudentForm({
  fetchStudents,
  editingStudent,
  setEditingStudent,
}) {
  const [student, setStudent] = useState({
    name: "",
    registerNumber: "",
    department: "",
    year: "",
    email: "",
    phone: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setStudent({
        name: editingStudent.name,
        registerNumber: editingStudent.registerNumber,
        department: editingStudent.department,
        year: editingStudent.year,
        email: editingStudent.email,
        phone: editingStudent.phone,
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingStudent) {
        await API.put(
          `/students/${editingStudent._id}`,
          student
        );

        toast.success("Student Updated Successfully");
      } else {
        await API.post("/students", student);

        toast.success("Student Added Successfully");
      }

      setStudent({
        name: "",
        registerNumber: "",
        department: "",
        year: "",
        email: "",
        phone: "",
      });

      setEditingStudent(null);

      fetchStudents();

    } catch (error) {
      console.log(error);
      toast.error("Something went wrong");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">

      <input
        type="text"
        name="name"
        placeholder="Student Name"
        value={student.name}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <input
        type="text"
        name="registerNumber"
        placeholder="Register Number"
        value={student.registerNumber}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <input
        type="text"
        name="department"
        placeholder="Department"
        value={student.department}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <input
        type="number"
        name="year"
        placeholder="Year"
        value={student.year}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <input
        type="text"
        name="phone"
        placeholder="Phone Number"
        value={student.phone}
        onChange={handleChange}
        className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />

      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex justify-center items-center gap-2 transition"
      >
        <FaUserPlus />
        {editingStudent ? "Update Student" : "Add Student"}
      </button>

    </form>
  );
}

export default StudentForm;