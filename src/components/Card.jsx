import React, { useState } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaRegFileAlt } from "react-icons/fa";
import { IoCheckboxSharp } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import { MdDeleteOutline } from "react-icons/md";

function Card({ data, reference, onDelete }) {
	// Generate progress value once on component mount
	const [progress] = useState(() => Math.floor(Math.random() * 100));

	const handleDelete = (e) => {
		e.stopPropagation();
		onDelete(data.id);
	};

	return (
		<motion.div
			drag
			dragConstraints={reference}
			whileDrag={{ scale: 1.19 }}
			className="relative w-60 h-72 px-3 py-7 text-white rounded-[20px] bg-zinc-900/70 overflow-hidden shadow-lg hover:shadow-xl transition-shadow group"
		>
			{/* Delete Button */}
			<button
				onClick={handleDelete}
				className="absolute top-3 right-3 bg-red-600 hover:bg-red-700 text-white p-1.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-20"
				title="Delete note"
			>
				<MdDeleteOutline className="text-lg" />
			</button>

			{/* File Icon */}
			<FaRegFileAlt className="text-lg" />

			{/* Content */}
			<p className="text-sm mt-5 font-semibold leading-tight line-clamp-4">
				{data.content}
			</p>

			{/* Footer */}
			<div className="absolute bottom-0 w-full left-0">
				{/* Size & Status */}
				<div className="flex justify-between items-center text-black mb-3 py-3 px-5">
					<p className="text-white text-xs">{data.size}</p>
					{data.taskdone ? (
						<IoCheckboxSharp className="text-green-500 text-2xl" />
					) : (
						<IoClose className="text-red-500 text-2xl" />
					)}
				</div>

				{/* Tag/Progress Section */}
				<div
					className="w-full py-4 px-4 transition-colors"
					style={{ backgroundColor: data.footer.tagColor }}
				>
					{data.footer.ischar ? (
						<div className="flex justify-center items-center">
							<p className="text-white font-semibold text-sm">{data.footer.tag}</p>
						</div>
					) : (
						<div className="w-full flex gap-3 items-center">
							<p className="text-xs text-white font-semibold">{progress}%</p>
							<div className="w-3/4 bg-gray-700 h-5 rounded-4xl overflow-hidden">
								<div
									className="bg-white h-5 rounded-4xl transition-all duration-300"
									style={{ width: `${progress}%` }}
								/>
							</div>
						</div>
					)}
				</div>
			</div>
		</motion.div>
	);
}

export default Card;
