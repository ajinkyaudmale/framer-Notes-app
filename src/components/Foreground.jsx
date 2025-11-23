import React, { useRef, useState } from 'react'
import Card from './Card.jsx'
import AddNoteModal from './AddNoteModal.jsx'
import { MdAdd } from 'react-icons/md'

function Foreground() {
  const ref = useRef(null);
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [notes, setNotes] = useState([]);

  const addNote = (formData) => {
    const newNote = {
      id: Math.max(...notes.map(n => n.id), 0) + 1,
      content: formData.content,
      size: formData.size,
      date: new Date().toISOString().split('T')[0],
      taskdone: formData.taskdone,
      footer: {
        ischar: formData.ischar,
        tag: formData.tag,
        tagColor: formData.tagColor
      },
    };
    setNotes([...notes, newNote]);
    setIsModalOpen(false)
  };

  const deleteNote = (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      setNotes(notes.filter(note => note.id !== id));
    }
  };

  return (
    <>
      <div ref={ref} className='fixed top-0 w-full h-full z-10 bg-red-100/10'>
        {/* Add Note Button */}
        <div className='fixed bottom-10 right-10 z-50'>
          <button
            onClick={() => setIsModalOpen(true)}
            className='flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg transition-all duration-200 hover:scale-110 active:scale-95'
            title='Add a new note'
          >
            <MdAdd className='text-3xl' />
          </button>
        </div>

        {/* Notes Container */}
        {notes.map((note) => (
          <div key={note.id} className='p-6 inline-block'>
            <Card data={note} reference={ref} onDelete={deleteNote} />
          </div>
        ))}
      </div>

      {/* Add Note Modal */}
      <AddNoteModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={addNote}
      />
    </>
  )
}

export default Foreground