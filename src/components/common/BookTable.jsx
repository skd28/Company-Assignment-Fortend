import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import { useApp } from '../../context/AppContext.jsx';

const BookTable = ({ books }) => {
  const navigate = useNavigate();
  const { showDeleteConfirmDialog } = useApp();

  const handleEdit = (book) => {
    navigate(`/edit-book/${book._id || book.id}`);
  };

  const handleDelete = (book) => {
    showDeleteConfirmDialog(book);
  };

  return (
   <motion.div
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  className="bg-white rounded-lg shadow overflow-hidden "
>
  {/* Make table scrollable on mobile */}
  <div className="overflow-x-auto">
    <table className="min-w-full divide-y divide-gray-200 ">
      <thead className="bg-gray-50">
        <tr>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Title
          </th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Author
          </th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
            Genre
          </th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
            Year
          </th>
          <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
            Status
          </th>
          <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
            Actions
          </th>
        </tr>
      </thead>
      <tbody className="bg-white divide-y divide-gray-200">
        {books.map((book, index) => (
          <motion.tr
            key={book.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            className="hover:bg-gray-50"
          >
            <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
              {book.title}
              {/* Show year under title only on mobile */}
              <div className="text-xs text-gray-500 sm:hidden">
                {book.publishedYear} • {book.genre}
              </div>
            </td>
            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
              {book.author}
            </td>
            <td className="px-4 py-4 whitespace-nowrap hidden sm:table-cell">
              <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                {book.genre}
              </span>
            </td>
            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 hidden sm:table-cell">
              {book.publishedYear}
            </td>
            <td className="px-4 py-4 whitespace-nowrap">
              <span
                className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                  book.status === "Available"
                    ? "bg-green-100 text-green-800"
                    : "bg-red-100 text-red-800"
                }`}
              >
                {book.status}
              </span>
            </td>
            <td className="px-4 py-4 whitespace-nowrap text-right text-sm font-medium">
              <div className="flex gap-2 justify-end">
                <button
                  className="px-3 py-1 text-sm font-medium text-white bg-blue-600 rounded hover:bg-blue-700 transition"
                  onClick={() => handleEdit(book)}
                >
                  Edit
                </button>
                <button
                  className="px-3 py-1 text-sm font-medium text-white bg-red-600 rounded hover:bg-red-700 transition"
                  onClick={() => handleDelete(book)}
                >
                  Delete
                </button>
              </div>
            </td>
          </motion.tr>
        ))}
      </tbody>
    </table>
  </div>
</motion.div>

  );
};

export default BookTable;