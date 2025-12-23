import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactQuill from 'react-quill-new';
import 'react-quill-new/dist/quill.snow.css';
import { useNotes } from '../../context/NoteContext';
import { notesApi } from '../../api/notesApi';
import Button from '../../components/common/Button/Button';
import Input from '../../components/common/Input/Input';
import './NoteForm.scss';

const NoteDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { updateNote } = useNotes();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNote = async () => {
            try {
                const response = await notesApi.getNote(id);
                setTitle(response.data.title);
                setContent(response.data.content);
            } catch (err) {
                console.error('Failed to fetch note', err);
                navigate('/notes');
            } finally {
                setLoading(false);
            }
        };
        fetchNote();
    }, [id, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            await updateNote(id, { title, content });
            navigate('/notes');
        } catch (err) {
            console.error('Failed to update note', err);
            setError(err.response?.data?.message || 'Failed to update note. Please try again.');
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="note-form-container">
            <h1>Edit Note</h1>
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
                    <Button type="submit" variant="primary">Update Note</Button>
                    <Button type="button" variant="secondary" onClick={() => navigate('/notes')}>Cancel</Button>
                </div>
            </form>
        </div>
    );
};

export default NoteDetail;
