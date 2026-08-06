// function StudentTable({ students, search }) {
//   const filteredStudents = students.filter((student) =>
//     student.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="overflow-x-auto">
//       <table className="w-full border-collapse">

//         <thead className="bg-blue-600 text-white">
//           <tr>
//             <th className="p-3">Name</th>
//             <th className="p-3">Register No</th>
//             <th className="p-3">Department</th>
//             <th className="p-3">Year</th>
//             <th className="p-3">Email</th>
//             <th className="p-3">Phone</th>
//           </tr>
//         </thead>

//         <tbody>

//           {filteredStudents.length === 0 ? (

//             <tr>
//               <td
//                 colSpan="6"
//                 className="text-center py-5"
//               >
//                 No Students Found
//               </td>
//             </tr>

//           ) : (

//             filteredStudents.map((student) => (

//               <tr
//                 key={student._id}
//                 className="border-b hover:bg-gray-100"
//               >
//                 <td className="p-3">{student.name}</td>
//                 <td className="p-3">{student.registerNumber}</td>
//                 <td className="p-3">{student.department}</td>
//                 <td className="p-3">{student.year}</td>
//                 <td className="p-3">{student.email}</td>
//                 <td className="p-3">{student.phone}</td>
//               </tr>

//             ))

//           )}

//         </tbody>

//       </table>
//     </div>
//   );
// }

// export default StudentTable;
import { FaEdit, FaTrash } from "react-icons/fa";
import { toast } from "react-hot-toast";
import API from "../services/studentService";

function StudentTable({
  students,
  fetchStudents,
  search,
  setEditingStudent,
}) {

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.registerNumber.toLowerCase().includes(search.toLowerCase()) ||
    student.department.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/students/${id}`);

      toast.success("Student Deleted Successfully");

      fetchStudents();
    } catch (error) {
      console.log(error);
      toast.error("Failed to delete student");
    }
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">

        <thead className="bg-blue-600 text-white">
          <tr>
            <th className="px-4 py-3 text-left">Name</th>
            <th className="px-4 py-3 text-left">Register No</th>
            <th className="px-4 py-3 text-left">Department</th>
            <th className="px-4 py-3 text-left">Year</th>
            <th className="px-4 py-3 text-left">Email</th>
            <th className="px-4 py-3 text-left">Phone</th>
            <th className="px-4 py-3 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length === 0 ? (
            <tr>
              <td
                colSpan="7"
                className="text-center py-6 text-gray-500"
              >
                No Students Found
              </td>
            </tr>
          ) : (
            filteredStudents.map((student) => (
              <tr
                key={student._id}
                className="border-b hover:bg-gray-50"
              >
                <td className="px-4 py-3">{student.name}</td>
                <td className="px-4 py-3">{student.registerNumber}</td>
                <td className="px-4 py-3">{student.department}</td>
                <td className="px-4 py-3">{student.year}</td>
                <td className="px-4 py-3">{student.email}</td>
                <td className="px-4 py-3">{student.phone}</td>

                <td className="px-4 py-3">
                  <div className="flex justify-center gap-2">

                    <button
                      onClick={() => setEditingStudent(student)}
                      className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-2 rounded-lg transition"
                      title="Edit Student"
                    >
                      <FaEdit />
                    </button>

                    <button
                      onClick={() => handleDelete(student._id)}
                      className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-lg transition"
                      title="Delete Student"
                    >
                      <FaTrash />
                    </button>

                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>
  );
}

export default StudentTable;