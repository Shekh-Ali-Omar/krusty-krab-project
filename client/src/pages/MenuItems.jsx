import { useState, useEffect } from 'react';
import { menuItemsAPI } from '../api/api';
import Modal from '../components/Modal';
import './MenuItems.css';

const MenuItems = ({ isAuthenticated }) => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    ingredients: ['']
  });

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      setLoading(true);
      const response = await menuItemsAPI.getAll();
      setMenuItems(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch menu items. ' + (err.response?.data?.message || ''));
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({
        name: item.name,
        description: item.description,
        price: item.price,
        ingredients: item.ingredients
      });
    } else {
      setEditingItem(null);
      setFormData({
        name: '',
        description: '',
        price: '',
        ingredients: ['']
      });
    }
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    setFormData({
      name: '',
      description: '',
      price: '',
      ingredients: ['']
    });
  };

  const handleIngredientChange = (index, value) => {
    const newIngredients = [...formData.ingredients];
    newIngredients[index] = value;
    setFormData({ ...formData, ingredients: newIngredients });
  };

  const addIngredientField = () => {
    setFormData({
      ...formData,
      ingredients: [...formData.ingredients, '']
    });
  };

  const removeIngredientField = (index) => {
    const newIngredients = formData.ingredients.filter((_, i) => i !== index);
    setFormData({ ...formData, ingredients: newIngredients.length > 0 ? newIngredients : [''] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const filteredIngredients = formData.ingredients.filter(ing => ing.trim() !== '');
    
    if (filteredIngredients.length === 0) {
      setError('At least one ingredient is required');
      return;
    }

    try {
      const submitData = {
        ...formData,
        ingredients: filteredIngredients,
        price: parseFloat(formData.price)
      };
      
      if (editingItem) {
        await menuItemsAPI.update(editingItem._id, submitData);
      } else {
        await menuItemsAPI.create(submitData);
      }
      await fetchMenuItems();
      handleCloseModal();
      setError('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save menu item');
    }
  };

  const handleDelete = async (id) => {
    try {
      await menuItemsAPI.delete(id);
      await fetchMenuItems();
      setDeleteConfirm(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete menu item');
    }
  };

  if (loading) {
    return <div className="loading">Loading menu... 🦀</div>;
  }

  return (
    <div className="menu-container">
      <div className="menu-header">
        <h1>🍔 Krusty Krab Menu</h1>
        {isAuthenticated && (
          <button className="btn-add" onClick={() => handleOpenModal()}>
            + Add Menu Item
          </button>
        )}
      </div>

      {error && <div className="error-banner">{error}</div>}

      <div className="menu-grid">
        {menuItems.length === 0 ? (
          <div className="empty-state-card">
            <span className="empty-icon">🦀</span>
            <p>No menu items yet. {isAuthenticated && 'Add your first item!'}</p>
          </div>
        ) : (
          menuItems.map((item) => (
            <div key={item._id} className="menu-card">
              <div className="menu-card-header">
                <h3>{item.name}</h3>
                <span className="menu-price">${item.price.toFixed(2)}</span>
              </div>
              <p className="menu-description">{item.description}</p>
              <div className="menu-ingredients">
                <strong>Ingredients:</strong>
                <ul>
                  {item.ingredients.map((ingredient, idx) => (
                    <li key={idx}>{ingredient}</li>
                  ))}
                </ul>
              </div>
              {isAuthenticated && (
                <div className="menu-actions">
                  <button
                    className="btn-edit"
                    onClick={() => handleOpenModal(item)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn-delete"
                    onClick={() => setDeleteConfirm(item)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {isModalOpen && (
        <Modal onClose={handleCloseModal}>
          <h2>{editingItem ? 'Edit Menu Item' : 'Add New Menu Item'}</h2>
          <form onSubmit={handleSubmit} className="crud-form">
            <div className="form-group">
              <label>Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                placeholder="Krabby Patty"
              />
            </div>
            <div className="form-group">
              <label>Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                rows="3"
                placeholder="A delicious burger..."
              />
            </div>
            <div className="form-group">
              <label>Price *</label>
              <input
                type="number"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                required
                min="0"
                placeholder="5.99"
              />
            </div>
            <div className="form-group">
              <label>Ingredients *</label>
              {formData.ingredients.map((ingredient, index) => (
                <div key={index} className="ingredient-input-group">
                  <input
                    type="text"
                    value={ingredient}
                    onChange={(e) => handleIngredientChange(index, e.target.value)}
                    placeholder="Ingredient name"
                    required={index === 0}
                  />
                  {formData.ingredients.length > 1 && (
                    <button
                      type="button"
                      className="btn-remove"
                      onClick={() => removeIngredientField(index)}
                    >
                      ×
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                className="btn-add-ingredient"
                onClick={addIngredientField}
              >
                + Add Ingredient
              </button>
            </div>
            <div className="form-actions">
              <button type="button" className="btn-cancel" onClick={handleCloseModal}>
                Cancel
              </button>
              <button type="submit" className="btn-save">
                {editingItem ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleteConfirm && (
        <Modal onClose={() => setDeleteConfirm(null)}>
          <h2>Confirm Delete</h2>
          <p>Are you sure you want to delete <strong>{deleteConfirm.name}</strong>?</p>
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

export default MenuItems;

