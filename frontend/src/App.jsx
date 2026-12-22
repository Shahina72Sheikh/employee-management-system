
import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_URL = 'http://127.0.0.1:8000/api/employees/';

function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [email, setEmail] = useState('');
  const [contact, setContact] = useState('');
  const [department, setDepartment] = useState('');
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');

  async function getEmployees() {
    try {
      const response = await axios.get(API_URL);
      setEmployees(response.data.results || response.data);
    } catch (error) {
      setErrorMessage('Unable to fetch employees.');
      console.log(error);
    }
  }

  useEffect(() => {
    getEmployees();
  }, []);

  function clearForm() {
    setName('');
    setAge('');
    setEmail('');
    setContact('');
    setDepartment('');
    setEditingId(null);
    setErrorMessage('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMessage('');

    const employeeData = {
      name: name.trim(),
      age: Number(age),
      email: email.trim(),
      contact: contact.trim(),
      department: department.trim()
    };

    try {
      if (editingId === null) {
        await axios.post(API_URL, employeeData);
        alert('Employee added successfully!');
      } else {
        await axios.put(`${API_URL}${editingId}/`, employeeData);
        alert('Employee updated successfully!');
      }

      clearForm();
      getEmployees();

    } catch (error) {
      console.log(error.response?.data || error.message);

      const data = error.response?.data;

      if (data) {
        const messages = Object.entries(data)
          .map(([field, errors]) =>
            `${field}: ${Array.isArray(errors) ? errors.join(', ') : errors}`
          )
          .join('\n');

        setErrorMessage(messages || 'Unable to save employee.');
      } else {
        setErrorMessage('Unable to connect to Django server.');
      }
    }
  }

  function editEmployee(employee) {
    setEditingId(employee.id);
    setName(employee.name);
    setAge(String(employee.age));
    setEmail(employee.email);
    setContact(employee.contact);
    setDepartment(employee.department);
    setErrorMessage('');

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function deleteEmployee(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(`${API_URL}${id}/`);
      alert('Employee deleted successfully!');

      if (editingId === id) {
        clearForm();
      }

      getEmployees();

    } catch (error) {
      setErrorMessage('Unable to delete employee.');
      console.log(error);
    }
  }

  const filteredEmployees = employees.filter((employee) =>
    employee.name.toLowerCase().includes(search.toLowerCase())
  );

  const totalDepartments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="container">

      <h1>Employee Management System</h1>

      <nav>
        <button>Dashboard</button>
        <button>Employees</button>
        <button>Departments</button>
      </nav>

      <h2>Dashboard Overview</h2>

      <div className="cards">
        <div className="card">
          <h3>Total Employees</h3>
          <h2>{employees.length}</h2>
        </div>

        <div className="card">
          <h3>Departments</h3>
          <h2>{totalDepartments}</h2>
        </div>

        <div className="card">
          <h3>Employee Entries</h3>
          <h2>{employees.length}</h2>
        </div>
      </div>

      <div className="employee-form">
        <h2>
          {editingId === null ? 'Add New Employee' : 'Update Employee'}
        </h2>

        {errorMessage && (
          <div style={{
            color: 'red',
            backgroundColor: '#fee2e2',
            padding: '12px',
            marginBottom: '15px',
            borderRadius: '5px',
            whiteSpace: 'pre-line'
          }}>
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Employee Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Age"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Contact Number"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            required
          />

          <button type="submit">
            {editingId === null ? 'Add Employee' : 'Update Employee'}
          </button>

          {editingId !== null && (
            <button type="button" onClick={clearForm}>
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="employee-list">
        <h2>Employee List</h2>

        <input
          type="text"
          placeholder="Search employee by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Email</th>
              <th>Contact</th>
              <th>Department</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredEmployees.map((employee) => (
              <tr key={employee.id}>
                <td>{employee.id}</td>
                <td>{employee.name}</td>
                <td>{employee.age}</td>
                <td>{employee.email}</td>
                <td>{employee.contact}</td>
                <td>{employee.department}</td>

                <td>
                  <button
                    type="button"
                    onClick={() => editEmployee(employee)}
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-btn"
                    onClick={() => deleteEmployee(employee.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredEmployees.length === 0 && (
              <tr>
                <td colSpan="7">No employees found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

    </div>
  );
}

export default App;
