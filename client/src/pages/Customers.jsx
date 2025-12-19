import { useState, useEffect } from 'react';
import { customersAPI, ordersAPI } from '../api/api';
import Modal from '../components/Modal';
import './CRUD.css';

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('customers');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    customerID: '',
    name: '',
    contactInfo: ''
  });

  const [orderFormData, setOrderFormData] = useState({
    orderID: '',
    customerID: '',
    menuItemIDs: [''],
    quantity: [1]
  });

  useEffect(() => {
    fetchCustomers();
    fetchOrders();
  }, []);

  const fetchCustomers = async () => {
    try {
      const response = await customersAPI.getAll();
      setCustomers(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch customers. ' + (err.response?.data?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await ordersAPI.getAll();
      setOrders(response.data);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    }
  };

  const handleOpenModal = (customer = null) => {
    if (customer) {
      setEditingCustomer(customer);
      setFormData({
        customerID: customer.customerID,
        name: customer.name,
        contactInfo: customer.contactInfo
      });
    } else {
      setEditingCustomer(null);
      setFormData({
        customerID: '',
        name: '',
        contactInfo: ''
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCustomer(null);
    setFormData({
      customerID: '',
      name: '',
      contactInfo: ''
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingCustomer) {
        await customersAPI.update(editingCustomer._id, formData);
      } else {
        await customersAPI.create(formData);
      }
      await fetchCustomers();
      handleCloseModal();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save customer');
    }
  };

  const handleDelete = async (id) => {
    try {
      await customersAPI.delete(id);
      await fetchCustomers();
      setDeleteConfirm(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete customer');
    }
  };

  if (loading) {
    return <div className="loading">Loading... 🦀</div>;
  }

  return (
    <div className="crud-container">
      <div className="crud-header">
        <h1>🧑 Customers & Orders</h1>
        <div className="tab-buttons">
          <button
            className={activeTab === 'customers' ? 'tab-active' : 'tab-inactive'}
            onClick={() => setActiveTab('customers')}
          >
            Customers
          </button>
          <button
            className={activeTab === 'orders' ? 'tab-active' : 'tab-inactive'}
            onClick={() => setActiveTab('orders')}
          >
            Orders
          </button>
        </div>
        {activeTab === 'customers' && (
          <button className="btn-add" onClick={() => handleOpenModal()}>
            + Add Customer
          </button>
        )}
      </div>

      {error && <div className="error-banner">{error}</div>}

      {activeTab === 'customers' ? (
        <div className="table-container">
          <table className="crud-table">
            <thead>
              <tr>
                <th>Customer ID</th>
                <th>Name</th>
                <th>Contact Info</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.length === 0 ? (
                <tr>
                  <td colSpan="4" className="empty-state">
                    No customers found. Add your first customer! 🦀
                  </td>
                </tr>
              ) : (
                customers.map((customer) => (
                  <tr key={customer._id}>
                    <td>{customer.customerID}</td>
                    <td>{customer.name}</td>
                    <td>{customer.contactInfo}</td>
                    <td>
                      <button
                        className="btn-edit"
                        onClick={() => handleOpenModal(customer)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn-delete"
                        onClick={() => setDeleteConfirm(customer)}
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
      ) : (
        <div className="table-container">
          <table className="crud-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer ID</th>
                <th>Menu Items</th>
                <th>Quantities</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No orders found. 🦀
                  </td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.orderID}</td>
                    <td>{order.customerID}</td>
                    <td>{order.menuItemIDs.join(', ')}</td>
                    <td>{order.quantity.join(', ')}</td>
                    <td>{new Date(order.date).toLocaleDateString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          <h2>{editingCustomer ? 'Edit Customer' : 'Add New Customer'}</h2>
          <form onSubmit={handleSubmit} className="crud-form">
            <div className="form-group">
              <label>Customer ID *</label>
              <input
                type="number"
                value={formData.customerID}
                onChange={(e) => setFormData({ ...formData, customerID: e.target.value })}
                required
                disabled={!!editingCustomer}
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
              <label>Contact Info *</label>
              <input
                type="text"
                value={formData.contactInfo}
                onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                required
                placeholder="Email or Phone"
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={handleCloseModal}>
                Cancel
              </button>
              <button type="submit" className="btn-save">
                {editingCustomer ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleteConfirm && (
        <Modal onClose={() => setDeleteConfirm(null)}>
          <h2>Confirm Delete</h2>
          <p>Are you sure you want to delete customer <strong>{deleteConfirm.name}</strong>?</p>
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

export default Customers;

