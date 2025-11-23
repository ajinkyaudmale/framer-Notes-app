import React, { useState } from 'react'
import { IoClose } from 'react-icons/io5'

function AddNoteModal({ isOpen, onClose, onSubmit }) {
	const [formData, setFormData] = useState({
		content: '',
		size: '0KB',
		tag: 'general',
		tagColor: 'blue',
		taskdone: false,
		ischar: true
	})

	const tagColorOptions = [
		{ label: 'Blue', value: 'blue' },
		{ label: 'Red', value: 'red' },
		{ label: 'Green', value: 'green' },
		{ label: 'Pink', value: 'pink' },
		{ label: 'Purple', value: 'purple' },
		{ label: 'Orange', value: 'orange' }
	]

	const handleInputChange = (e) => {
		const { name, value, type, checked } = e.target
		setFormData(prev => ({
			...prev,
			[name]: type === 'checkbox' ? checked : value
		}))
	}

	const handleSubmit = (e) => {
		e.preventDefault()
		if (formData.content.trim() === '') {
			alert('Please enter note content')
			return
		}
		onSubmit(formData)
		setFormData({
			content: '',
			size: '0KB',
			tag: 'general',
			tagColor: 'blue',
			taskdone: false,
			ischar: true
		})
	}

	if (!isOpen) return null

	return (
		<div className='fixed inset-0 bg-black/50 flex items-center justify-center z-50'>
			<div className='bg-zinc-900 rounded-lg p-6 w-96 shadow-2xl border border-zinc-700'>
				{/* Header */}
				<div className='flex justify-between items-center mb-4'>
					<h2 className='text-white text-xl font-bold'>Create New Note</h2>
					<button
						onClick={onClose}
						className='text-gray-400 hover:text-white transition-colors'
					>
						<IoClose className='text-2xl' />
					</button>
				</div>

				{/* Form */}
				<form onSubmit={handleSubmit} className='space-y-4 overflow-y-auto max-h-80'>
					{/* Content */}
					<div>
						<label className='block text-white text-sm font-semibold mb-2'>
							Note Content
						</label>
						<textarea
							name='content'
							value={formData.content}
							onChange={handleInputChange}
							placeholder='Enter your note here...'
							className='w-full bg-zinc-800 text-white border border-zinc-600 rounded px-3 py-2 focus:outline-none focus:border-blue-500 resize-none h-20'
						/>
					</div>

					{/* Size */}
					<div>
						<label className='block text-white text-sm font-semibold mb-2'>
							Size
						</label>
						<input
							type='text'
							name='size'
							value={formData.size}
							onChange={handleInputChange}
							placeholder='e.g., 300KB'
							className='w-full bg-zinc-800 text-white border border-zinc-600 rounded px-3 py-2 focus:outline-none focus:border-blue-500'
						/>
					</div>

					{/* Tag */}
					<div>
						<label className='block text-white text-sm font-semibold mb-2'>
							Tag
						</label>
						<input
							type='text'
							name='tag'
							value={formData.tag}
							onChange={handleInputChange}
							placeholder='e.g., important, urgent'
							className='w-full bg-zinc-800 text-white border border-zinc-600 rounded px-3 py-2 focus:outline-none focus:border-blue-500'
						/>
					</div>

					{/* Tag Color */}
					<div>
						<label className='block text-white text-sm font-semibold mb-2'>
							Tag Color
						</label>
						<select
							name='tagColor'
							value={formData.tagColor}
							onChange={handleInputChange}
							className='w-full bg-zinc-800 text-white border border-zinc-600 rounded px-3 py-2 focus:outline-none focus:border-blue-500'
						>
							{tagColorOptions.map(option => (
								<option key={option.value} value={option.value}>
									{option.label}
								</option>
							))}
						</select>
					</div>

					{/* Task Done Checkbox */}
					<div className='flex items-center'>
						<input
							type='checkbox'
							name='taskdone'
							checked={formData.taskdone}
							onChange={handleInputChange}
							className='w-4 h-4 text-blue-600 rounded cursor-pointer'
						/>
						<label className='ml-2 text-white text-sm font-semibold cursor-pointer'>
							Mark as completed
						</label>
					</div>

					{/* Is Character Checkbox */}
					<div className='flex items-center'>
						<input
							type='checkbox'
							name='ischar'
							checked={formData.ischar}
							onChange={handleInputChange}
							className='w-4 h-4 text-blue-600 rounded cursor-pointer'
						/>
						<label className='ml-2 text-white text-sm font-semibold cursor-pointer'>
							Show as tag (uncheck for progress bar)
						</label>
					</div>

					{/* Buttons */}
					<div className='flex gap-3 pt-4'>
						<button
							type='button'
							onClick={onClose}
							className='flex-1 bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 rounded transition-colors'
						>
							Cancel
						</button>
						<button
							type='submit'
							className='flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded transition-colors'
						>
							Create Note
						</button>
					</div>
				</form>
			</div>
		</div>
	)
}

export default AddNoteModal
