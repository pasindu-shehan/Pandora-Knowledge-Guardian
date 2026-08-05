import React, { useState } from 'react';
import './UploadDocument.css';


function UploadDocument() {

  const [file, setFile] = useState(null);


  const handleFileChange = (event) => {

    const selectedFile = event.target.files[0];

    setFile(selectedFile);

  };


  return (

    <div className="upload-page">

      <h1>
        Pandora Knowledge Guardian
      </h1>


      <div className="upload-card">

        <div className="upload-icon">
          📄
        </div>


        <h2>
          Upload Knowledge Documents
        </h2>


        <p>
          Upload environmental reports,
          marine records and conservation documents.
        </p>


        <label className="browse-button">

          Browse Documents

          <input
            type="file"
            accept=".pdf,.docx,.txt,.csv"
            onChange={handleFileChange}
          />

        </label>


        {
          file && (

            <div className="file-display">

              {file.name}

            </div>

          )
        }




      </div>

    </div>

  );
}


export default UploadDocument;