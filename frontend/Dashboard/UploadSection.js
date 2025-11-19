import { useState } from 'react';
import api from '../../utils/api';

export default function UploadSection({ onUploadSuccess }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await api.post('/student/upload', formData);
    onUploadSuccess(res.data);
  };

  return (
    <div className="glass p-8 rounded-xl">
      <input type="file" onChange={e => setFile(e.target.files[0])} accept=".pdf,image/*" className="mb-4" />
      <button onClick={handleUpload} className="bg-purple-600 hover:bg-purple-700 text-white py-3 px-8 rounded-lg">
        Upload Notes
      </button>
    </div>
  );
}