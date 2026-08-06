import { FaUserGraduate } from "react-icons/fa";

function Navbar() {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center gap-3">
        <FaUserGraduate className="text-3xl" />
        <div>
          <h1 className="text-3xl font-bold">
            Student Management Dashboard
          </h1>
          <p className="text-blue-100">
            MERN Stack CRUD Application
          </p>
        </div>
      </div>
    </header>
  );
}

export default Navbar;