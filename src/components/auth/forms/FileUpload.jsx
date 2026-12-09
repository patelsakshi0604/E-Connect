import { useId, useState } from 'react';
import PropTypes from 'prop-types';
import { Upload, FileCheck } from 'lucide-react';

export function FileUpload({ label, accept, onChange, error, hint }) {
  const id = useId();
  const [fileName, setFileName] = useState('');

  return (
    <div>
      <label htmlFor={id} className="block text-[#1a1a1a] font-medium mb-2">{label}</label>
      <input
        type="file"
        accept={accept}
        id={id}
        className="sr-only"
        onChange={(e) => {
          setFileName(e.target.files[0]?.name ?? '');
          onChange(e);
        }}
      />
      <label
        htmlFor={id}
        className={`flex items-center gap-2 p-3 rounded-lg bg-[#F8F9FC] border cursor-pointer hover:bg-gray-50 ${
          error ? 'border-red-400' : 'border-gray-200'
        }`}
      >
        {fileName ? <FileCheck className="w-5 h-5 text-emerald-600" /> : <Upload className="w-5 h-5 text-gray-500" />}
        <span className={`truncate ${fileName ? 'text-gray-800' : 'text-gray-500'}`}>{fileName || 'Choose file'}</span>
      </label>
      {(error || hint) && <p className={`text-sm mt-1 ${error ? 'text-red-600' : 'text-gray-500'}`}>{error || hint}</p>}
    </div>
  );
}

FileUpload.propTypes = {
  label: PropTypes.string.isRequired,
  accept: PropTypes.string,
  onChange: PropTypes.func.isRequired,
  error: PropTypes.string,
  hint: PropTypes.string,
};
