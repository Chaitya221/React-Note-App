import React, { useEffect, useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/notes';

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);

  // Category States
  const [category, setCategory] = useState('General');
  const [categories, setCategories] = useState(['General', 'Work', 'Personal']);
  const [filterCategory, setFilterCategory] = useState('All');
  const [newCategory, setNewCategory] = useState('');
  const [showCatInput, setShowCatInput] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = () => {
    axios.get(API).then(res => setNotes(res.data));
  };

  const handleSubmit = () => {
    if (!title || !note) return alert('Please fill both fields!');

    if (editId) {
      axios.put(`${API}/${editId}`, { title, note, category }).then(() => {
        fetchNotes();
        clearForm();
      });
    } else {
      axios.post(API, { title, note, category }).then(() => {
        fetchNotes();
        clearForm();
      });
    }
  };

  const handleEdit = (n) => {
    setTitle(n.title);
    setNote(n.note);
    setCategory(n.category || 'General');
    setEditId(n._id);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    axios.delete(`${API}/${id}`).then(() => fetchNotes());
  };

  const clearForm = () => {
    setTitle('');
    setNote('');
    setCategory('General');
    setEditId(null);
    setShowModal(false);
  };

  // Add new category
  const handleAddCategory = () => {
    const trimmed = newCategory.trim();
    if (!trimmed) return alert('Please enter a category name!');
    if (categories.includes(trimmed)) return alert('Category already exists!');
    setCategories([...categories, trimmed]);
    setNewCategory('');
    setShowCatInput(false);
  };

  // Filter + Search notes
  const filteredNotes = notes.filter(n => {
    const matchSearch =
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.note.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      filterCategory === 'All' || n.category === filterCategory;
    return matchSearch && matchCategory;
  });

  return (
    <div style={styles.container}>

      <h1 style={styles.heading}>📝 My Notes App</h1>

      {/* Search Bar */}
      <div style={styles.searchContainer}>
        <input
          style={styles.searchInput}
          placeholder="🔍 Search notes by title or content..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Category Filter Buttons */}
      <div style={styles.categoryRow}>
        <button
          style={filterCategory === 'All' ? styles.catBtnActive : styles.catBtn}
          onClick={() => setFilterCategory('All')}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat}
            style={filterCategory === cat ? styles.catBtnActive : styles.catBtn}
            onClick={() => setFilterCategory(cat)}
          >
            {cat}
          </button>
        ))}

        {/* Add New Category Button */}
        {showCatInput ? (
          <div style={styles.catInputRow}>
            <input
              style={styles.catInput}
              placeholder="Category name..."
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
            />
            <button style={styles.catSaveBtn} onClick={handleAddCategory}>✅</button>
            <button style={styles.catCancelBtn} onClick={() => setShowCatInput(false)}>❌</button>
          </div>
        ) : (
          <button style={styles.addCatBtn} onClick={() => setShowCatInput(true)}>
            ＋ New Category
          </button>
        )}
      </div>

      {/* Notes Grid */}
      <div style={styles.notesGrid}>
        {filteredNotes.length === 0 ? (
          <p style={styles.noNotes}>No notes found! 📭</p>
        ) : (
          filteredNotes.map((n) => (
            <div key={n._id} style={styles.card}>
              <span style={styles.categoryBadge}>{n.category || 'General'}</span>
              <h3 style={styles.cardTitle}>{n.title}</h3>
              <p style={styles.cardNote}>{n.note}</p>
              <div style={styles.btnRow}>
                <button style={styles.btnEdit} onClick={() => handleEdit(n)}>✏️ Edit</button>
                <button style={styles.btnDelete} onClick={() => handleDelete(n._id)}>🗑️ Delete</button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Floating ➕ Button */}
      <button style={styles.floatBtn} onClick={() => setShowModal(true)}>＋</button>

      {/* Modal */}
      {showModal && (
        <div style={styles.modalOverlay}>
          <div style={styles.modal}>
            <h2 style={styles.modalHeading}>
              {editId ? '✏️ Edit Note' : '➕ Add New Note'}
            </h2>

            <input
              style={styles.input}
              placeholder="Enter Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
              style={styles.textarea}
              placeholder="Enter Note..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={5}
            />

            {/* Category Dropdown inside Modal */}
            <select
              style={styles.select}
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            <div style={styles.modalBtnRow}>
              <button style={styles.btnAdd} onClick={handleSubmit}>
                {editId ? '✏️ Update Note' : '➕ Add Note'}
              </button>
              <button style={styles.btnCancel} onClick={clearForm}>❌ Cancel</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#87CEEB',
    padding: '30px',
    fontFamily: "'Josefin Sans', sans-serif"
  },
  heading: {
    textAlign: 'center',
    color: '#0A1931',
    fontSize: '36px',
    marginBottom: '20px'
  },
  searchContainer: {
    maxWidth: '500px',
    margin: '0 auto 20px auto'
  },
  searchInput: {
    width: '100%',
    padding: '12px',
    borderRadius: '8px',
    border: '2px solid #0A1931',
    fontSize: '16px',
    boxSizing: 'border-box',
    backgroundColor: '#ffffff',
    color: '#0A1931'
  },
  categoryRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    justifyContent: 'center',
    marginBottom: '30px'
  },
  catBtn: {
    backgroundColor: '#ffffff',
    color: '#0A1931',
    padding: '8px 16px',
    border: '2px solid #0A1931',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  catBtnActive: {
    backgroundColor: '#0A1931',
    color: '#87CEEB',
    padding: '8px 16px',
    border: '2px solid #0A1931',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  addCatBtn: {
    backgroundColor: '#87CEEB',
    color: '#0A1931',
    padding: '8px 16px',
    border: '2px dashed #0A1931',
    borderRadius: '20px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold'
  },
  catInputRow: {
    display: 'flex',
    gap: '6px',
    alignItems: 'center'
  },
  catInput: {
    padding: '7px 12px',
    borderRadius: '8px',
    border: '2px solid #0A1931',
    fontSize: '14px'
  },
  catSaveBtn: {
    backgroundColor: '#2ecc71',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  catCancelBtn: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    padding: '7px 10px',
    cursor: 'pointer',
    fontSize: '16px'
  },
  notesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
    gap: '20px',
    maxWidth: '1100px',
    margin: '0 auto'
  },
  noNotes: {
    color: '#0A1931',
    fontSize: '20px',
    textAlign: 'center',
    gridColumn: '1/-1'
  },
  card: {
    backgroundColor: '#0A1931',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
  },
  categoryBadge: {
    backgroundColor: '#87CEEB',
    color: '#0A1931',
    padding: '3px 10px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: 'bold',
    display: 'inline-block',
    marginBottom: '10px'
  },
  cardTitle: {
    color: '#87CEEB',
    fontSize: '20px',
    marginBottom: '10px'
  },
  cardNote: {
    color: '#ffffff',
    fontSize: '15px',
    marginBottom: '15px'
  },
  btnRow: {
    display: 'flex',
    gap: '10px'
  },
  btnEdit: {
    backgroundColor: '#87CEEB',
    color: '#0A1931',
    padding: '8px 14px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  btnDelete: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    padding: '8px 14px',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: 'bold'
  },
  floatBtn: {
    position: 'fixed',
    bottom: '40px',
    right: '40px',
    backgroundColor: '#0A1931',
    color: '#87CEEB',
    width: '65px',
    height: '65px',
    borderRadius: '50%',
    fontSize: '36px',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 6px 16px rgba(0,0,0,0.3)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 999
  },
  modalOverlay: {
    position: 'fixed',
    top: 0, left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000
  },
  modal: {
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    padding: '30px',
    width: '90%',
    maxWidth: '480px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.3)'
  },
  modalHeading: {
    color: '#0A1931',
    marginBottom: '20px',
    fontSize: '22px'
  },
  input: {
    width: '100%',
    padding: '10px',
    marginBottom: '12px',
    borderRadius: '8px',
    border: '2px solid #87CEEB',
    fontSize: '16px',
    boxSizing: 'border-box'
  },
  textarea: {
    width: '100%',
    padding: '10px',
    marginBottom: '12px',
    borderRadius: '8px',
    border: '2px solid #87CEEB',
    fontSize: '16px',
    boxSizing: 'border-box',
    resize: 'none'
  },
  select: {
    width: '100%',
    padding: '10px',
    marginBottom: '16px',
    borderRadius: '8px',
    border: '2px solid #87CEEB',
    fontSize: '16px',
    boxSizing: 'border-box',
    backgroundColor: '#fff',
    color: '#0A1931',
    cursor: 'pointer'
  },
  modalBtnRow: {
    display: 'flex',
    gap: '10px',
    justifyContent: 'flex-end'
  },
  btnAdd: {
    backgroundColor: '#0A1931',
    color: '#fff',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer'
  },
  btnCancel: {
    backgroundColor: '#e74c3c',
    color: '#fff',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};

export default App;
