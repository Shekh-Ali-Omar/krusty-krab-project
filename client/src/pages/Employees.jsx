import { useState, useEffect } from 'react';
import { employeesAPI } from '../api/api';
import Modal from '../components/Modal';
import './CRUD.css';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    employeeID: '',
    name: '',
    position: '',
    salary: ''
  });

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await employeesAPI.getAll();
      setEmployees(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch employees. ' + (err.response?.data?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (employee = null) => {
    if (employee) {
      setEditingEmployee(employee);
      setFormData({
        employeeID: employee.employeeID,
        name: employee.name,
        position: employee.position,
        salary: employee.salary
      });
    } else {
      setEditingEmployee(null);
      setFormData({
        employeeID: '',
        name: '',
        position: '',
        salary: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingEmployee(null);
    setFormData({
      employeeID: '',
      name: '',
      position: '',
      salary: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingEmployee) {
        await employeesAPI.update(editingEmployee._id, formData);
      } else {
        await employeesAPI.create(formData);
      }
      await fetchEmployees();
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save employee');
    }
  };

  const handleDelete = async (id) => {
    try {
      await employeesAPI.delete(id);
      await fetchEmployees();
      setDeleteConfirm(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete employee');
    }
  };

  if (loading) {
    return <div className="loading">Loading employees... 🦀</div>;
  }

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h1>👨‍🍳 Employee Management</h1>
        <button className="btn-add" onClick={() => handleOpenModal()}>
          + Add Employee
        </button>
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="table-container">
        <table className="crud-table">
          <thead>
            <tr>
              <th>Employee ID</th>
              <th>Name</th>
              <th>Position</th>
              <th>Salary</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" className="empty-state">
                  No employees found. Add your first employee! 🦀
                </td>
              </tr>
            ) : (
              employees.map((employee) => (
                <tr key={employee._id}>
                  <td>{employee.employeeID}</td>
                  <td>{employee.name}</td>
                  <td>{employee.position}</td>
                  <td>${employee.salary.toLocaleString()}</td>
                  <td>
                    <button
                      className="btn-edit"
                      onClick={() => handleOpenModal(employee)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => setDeleteConfirm(employee)}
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

      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          <h2>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>
          <form onSubmit={handleSubmit} className="crud-form">
            <div className="form-group">
              <label>Employee ID *</label>
              <input
                type="number"
                value={formData.employeeID}
                onChange={(e) => setFormData({ ...formData, employeeID: e.target.value })}
                required
                disabled={!!editingEmployee}
              />
            </div>
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Position *</label>
              <input
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Salary *</label>
              <input
                type="number"
                step="0.01"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                required
                min="0"
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={handleCloseModal}>
                Cancel
              </button>
              <button type="submit" className="btn-save">
                {editingEmployee ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleteConfirm && (
        <Modal onClose={() => setDeleteConfirm(null)}>
          <h2>Confirm Delete</h2>
          <p>Are you sure you want to delete employee <strong>{deleteConfirm.name}</strong>?</p>
          <div className="form-actions">
            <button className="btn-cancel" onClick={() => setDeleteConfirm(null)}>
              Cancel
            </button>
            <button
              className="btn-delete"
              onClick={() => handleDelete(deleteConfirm._id)}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
};

export default Employees;

