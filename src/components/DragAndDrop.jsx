import React, { useRef } from "react";

const DragAndDrop = () => {
  const [files, setFiles] = React.useState([]);
  const [isDragging, setIsDragging] = React.useState(false);
  const ref = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setFiles((prev) => [...prev, ...Array.from(e.dataTransfer.files)]);
    setIsDragging(false);
  };

  return (
    <div className="min-w-screen">
      <h1 className="mt-10 text-4xl font-medium text-center text-gray-700/80">
        Drag And Drop Feature
      </h1>
      <section className="min-w-50">
        <div className="mt-20 flex items-center justify-center">
          <div
            className={`min-h-50 border border-dashed px-3 py-2 text-lg rounded-xl flex items-center justify-center cursor-pointer ${isDragging ? " scale-110 bg-amber-300" : ""}`}
            onClick={() => ref.current.click()}
            onDragOver={(e) => handleDragOver(e)}
            onDragLeave={() => handleDragLeave()}
            onDrop={(e) => handleDrop(e)}
          >
            <span className="text-wrap">Drag and Drop your File here</span>
          </div>
          <input
            ref={ref}
            type="file"
            hidden
            multiple
            onChange={(e) => {
              setFiles(Array.from(e.target.files));
            }}
          />
        </div>

        <div className="mt-10 flex items-center justify-center">
          {files.length === 0 ? (
            <p className="text-xl">No Files added</p>
          ) : (
            <div className="flex flex-col items-center justify-center">
              {files.map((file, index) => (
                <div key={index}>{file.name}</div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default DragAndDrop;
