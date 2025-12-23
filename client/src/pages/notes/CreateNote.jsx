import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useNotes } from '../../context/NoteContext';
import Button from '../../components/common/Button/Button';
import Input from '../../components/common/Input/Input';
import './NoteForm.scss';

const CreateNote = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const { createNote } = useNotes();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await createNote({ title, content });
            navigate('/notes');
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.message || 'Failed to create note. Please try again.');
        }
    };

    return (
        <div className="note-form-container">
            <h1>Create New Note</h1>
            {error && <div className="alert alert-error" style={{ marginBottom: '20px' }}>{error}</div>}
            <form onSubmit={handleSubmit}>
                <Input
                    label="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                <div className="editor-container" style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', fontWeight: 'bold' }}>Content</label>
                    <ReactQuill
                        value={content}
                        onChange={setContent}
                        theme="snow"
                        style={{ height: '300px', marginBottom: '50px' }}
                    />
                </div>
                <div className="form-actions" style={{ display: 'flex', gap: '10px' }}>
                    <Button type="submit" variant="primary">Save Note</Button>
                    <Button type="button" variant="secondary" onClick={() => navigate('/notes')}>Cancel</Button>
                </div>
            </form>
        </div>
    );
};

export default CreateNote;
